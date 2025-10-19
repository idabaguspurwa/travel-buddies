import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger, UseGuards } from '@nestjs/common';
import { SupabaseAuthGuard } from '../auth/guards/supabase-auth.guard';
import { AuthService } from '../auth/auth.service';
import { DatabaseService } from '../config/database.service';
import {
  WebSocketMessage,
  TripUpdatePayload,
  IdeaUpdatePayload,
  ExpenseUpdatePayload,
  ItineraryUpdatePayload,
} from '../interfaces';

interface AuthenticatedSocket extends Socket {
  userId?: string;
  profile?: any;
  user?: any;
}

@WebSocketGateway({
  cors: {
    origin: [
      'http://localhost:3000',
      'http://localhost:3001',
      'https://travelbuddies.vercel.app',
    ],
    credentials: true,
  },
  namespace: '/trips',
})
export class TripGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(TripGateway.name);
  private readonly tripRooms = new Map<string, Set<string>>(); // tripId -> Set of socketIds
  private readonly userSockets = new Map<string, Set<string>>(); // userId -> Set of socketIds

  constructor(
    private readonly authService: AuthService,
    private readonly databaseService: DatabaseService,
  ) {}

  async handleConnection(client: AuthenticatedSocket): Promise<void> {
    try {
      // Extract token from query or auth headers
      const token = client.handshake.query.token as string ||
                   client.handshake.headers.authorization?.replace('Bearer ', '');

      if (!token) {
        this.logger.warn(`Connection rejected: No token provided for socket ${client.id}`);
        client.disconnect();
        return;
      }

      // Verify token and get user
      const { user, profile } = await this.authService.getCurrentUser(token);

      client.userId = user.id;
      client.profile = profile;
      client.user = user;

      // Track user socket
      if (!this.userSockets.has(user.id)) {
        this.userSockets.set(user.id, new Set());
      }
      this.userSockets.get(user.id)!.add(client.id);

      this.logger.log(`User ${user.id} connected with socket ${client.id}`);

      // Join user to their personal room for notifications
      await client.join(`user:${user.id}`);

      // Send welcome message
      client.emit('authenticated', {
        success: true,
        userId: user.id,
        socketId: client.id,
        timestamp: new Date().toISOString(),
      });

    } catch (error) {
      this.logger.error(`Authentication failed for socket ${client.id}:`, error);
      client.emit('authentication_error', {
        success: false,
        message: 'Authentication failed',
        timestamp: new Date().toISOString(),
      });
      client.disconnect();
    }
  }

  async handleDisconnect(client: AuthenticatedSocket): Promise<void> {
    if (client.userId) {
      // Remove socket from user tracking
      const userSockets = this.userSockets.get(client.userId);
      if (userSockets) {
        userSockets.delete(client.id);
        if (userSockets.size === 0) {
          this.userSockets.delete(client.userId);
        }
      }

      // Remove socket from all trip rooms
      for (const [tripId, sockets] of this.tripRooms.entries()) {
        if (sockets.has(client.id)) {
          sockets.delete(client.id);
          await client.leave(`trip:${tripId}`);

          if (sockets.size === 0) {
            this.tripRooms.delete(tripId);
          }
        }
      }

      this.logger.log(`User ${client.userId} disconnected (socket ${client.id})`);
    }
  }

  @SubscribeMessage('join_trip')
  async handleJoinTrip(
    @MessageBody() data: { tripId: string },
    @ConnectedSocket() client: AuthenticatedSocket,
  ): Promise<void> {
    try {
      const { tripId } = data;

      if (!client.userId) {
        client.emit('error', { message: 'Not authenticated' });
        return;
      }

      // Check if user is a member of the trip
      const isMember = await this.checkTripMembership(tripId, client.userId);
      if (!isMember) {
        client.emit('error', { message: 'Access denied: Not a member of this trip' });
        return;
      }

      // Join trip room
      await client.join(`trip:${tripId}`);

      // Track socket in trip room
      if (!this.tripRooms.has(tripId)) {
        this.tripRooms.set(tripId, new Set());
      }
      this.tripRooms.get(tripId)!.add(client.id);

      this.logger.log(`User ${client.userId} joined trip ${tripId}`);

      // Send confirmation
      client.emit('joined_trip', {
        tripId,
        timestamp: new Date().toISOString(),
      });

      // Notify other members
      client.to(`trip:${tripId}`).emit('user_joined_trip', {
        tripId,
        userId: client.userId,
        profile: client.profile,
        timestamp: new Date().toISOString(),
      });

    } catch (error) {
      this.logger.error(`Error joining trip:`, error);
      client.emit('error', { message: 'Failed to join trip' });
    }
  }

  @SubscribeMessage('leave_trip')
  async handleLeaveTrip(
    @MessageBody() data: { tripId: string },
    @ConnectedSocket() client: AuthenticatedSocket,
  ): Promise<void> {
    try {
      const { tripId } = data;

      // Leave trip room
      await client.leave(`trip:${tripId}`);

      // Remove socket from trip tracking
      const tripSockets = this.tripRooms.get(tripId);
      if (tripSockets) {
        tripSockets.delete(client.id);
        if (tripSockets.size === 0) {
          this.tripRooms.delete(tripId);
        }
      }

      this.logger.log(`User ${client.userId} left trip ${tripId}`);

      // Send confirmation
      client.emit('left_trip', {
        tripId,
        timestamp: new Date().toISOString(),
      });

      // Notify other members
      client.to(`trip:${tripId}`).emit('user_left_trip', {
        tripId,
        userId: client.userId,
        timestamp: new Date().toISOString(),
      });

    } catch (error) {
      this.logger.error(`Error leaving trip:`, error);
      client.emit('error', { message: 'Failed to leave trip' });
    }
  }

  @SubscribeMessage('typing')
  async handleTyping(
    @MessageBody() data: { tripId: string; isTyping: boolean },
    @ConnectedSocket() client: AuthenticatedSocket,
  ): Promise<void> {
    try {
      const { tripId, isTyping } = data;

      if (!client.userId) return;

      // Broadcast typing status to trip room (excluding sender)
      client.to(`trip:${tripId}`).emit('user_typing', {
        tripId,
        userId: client.userId,
        profile: client.profile,
        isTyping,
        timestamp: new Date().toISOString(),
      });

    } catch (error) {
      this.logger.error(`Error handling typing event:`, error);
    }
  }

  // Methods for broadcasting updates from the application

  async broadcastTripUpdate(tripId: string, payload: TripUpdatePayload): Promise<void> {
    this.server.to(`trip:${tripId}`).emit('trip_update', {
      ...payload,
      tripId,
      timestamp: new Date().toISOString(),
    });
  }

  async broadcastIdeaUpdate(tripId: string, payload: IdeaUpdatePayload): Promise<void> {
    this.server.to(`trip:${tripId}`).emit('idea_update', {
      ...payload,
      tripId,
      timestamp: new Date().toISOString(),
    });
  }

  async broadcastExpenseUpdate(tripId: string, payload: ExpenseUpdatePayload): Promise<void> {
    this.server.to(`trip:${tripId}`).emit('expense_update', {
      ...payload,
      tripId,
      timestamp: new Date().toISOString(),
    });
  }

  async broadcastItineraryUpdate(tripId: string, payload: ItineraryUpdatePayload): Promise<void> {
    this.server.to(`trip:${tripId}`).emit('itinerary_update', {
      ...payload,
      tripId,
      timestamp: new Date().toISOString(),
    });
  }

  async sendNotificationToUser(userId: string, notification: any): Promise<void> {
    this.server.to(`user:${userId}`).emit('notification', {
      ...notification,
      timestamp: new Date().toISOString(),
    });
  }

  async getConnectedUsersInTrip(tripId: string): Promise<string[]> {
    const sockets = this.tripRooms.get(tripId);
    if (!sockets) return [];

    const userIds = new Set<string>();
    for (const socketId of sockets) {
      const socket = this.server.sockets.sockets.get(socketId) as AuthenticatedSocket;
      if (socket?.userId) {
        userIds.add(socket.userId);
      }
    }

    return Array.from(userIds);
  }

  async getUserSockets(userId: string): Promise<string[]> {
    const sockets = this.userSockets.get(userId);
    return sockets ? Array.from(sockets) : [];
  }

  private async checkTripMembership(tripId: string, userId: string): Promise<boolean> {
    try {
      const { data } = await this.databaseService.getClient()
        .from('trip_members')
        .select('id')
        .eq('trip_id', tripId)
        .eq('user_id', userId)
        .single();

      return !!data;
    } catch (error) {
      return false;
    }
  }
}