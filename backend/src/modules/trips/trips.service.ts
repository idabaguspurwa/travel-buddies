import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { DatabaseService } from '../../config/database.service';
import { Trip, TripMember, TripStatistics } from '../../interfaces';

@Injectable()
export class TripsService {
  constructor(private readonly databaseService: DatabaseService) {}

  async getTripsForUser(userId: string): Promise<Trip[]> {
    return this.databaseService.getTripsForUser(userId);
  }

  async getTripById(tripId: string, userId: string): Promise<Trip> {
    const trip = await this.databaseService.getTripById(tripId);

    if (!trip) {
      throw new NotFoundException('Trip not found');
    }

    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    return trip;
  }

  async createTrip(tripData: Omit<Trip, 'id' | 'created_at' | 'updated_at'>, userId: string): Promise<Trip> {
    const trip = await this.databaseService.createTrip(tripData);

    if (!trip) {
      throw new BadRequestException('Failed to create trip');
    }

    // Add the creator as an organizer
    await this.databaseService.addTripMember({
      trip_id: trip.id,
      user_id: userId,
      role: 'organizer',
    });

    return trip;
  }

  async updateTrip(tripId: string, updates: Partial<Trip>, userId: string): Promise<Trip> {
    // Check if user is an organizer
    const isOrganizer = await this.checkTripRole(tripId, userId, 'organizer');
    if (!isOrganizer) {
      throw new ForbiddenException('Access denied: Only organizers can update trips');
    }

    const trip = await this.databaseService.updateTrip(tripId, updates);

    if (!trip) {
      throw new NotFoundException('Trip not found');
    }

    return trip;
  }

  async deleteTrip(tripId: string, userId: string): Promise<void> {
    // Check if user is an organizer
    const isOrganizer = await this.checkTripRole(tripId, userId, 'organizer');
    if (!isOrganizer) {
      throw new ForbiddenException('Access denied: Only organizers can delete trips');
    }

    const success = await this.databaseService.deleteTrip(tripId);

    if (!success) {
      throw new BadRequestException('Failed to delete trip');
    }
  }

  async getTripMembers(tripId: string, userId: string): Promise<TripMember[]> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    return this.databaseService.getTripMembers(tripId);
  }

  async addTripMember(tripId: string, memberData: { user_id: string; role?: string }, userId: string): Promise<TripMember> {
    // Check if user is an organizer
    const isOrganizer = await this.checkTripRole(tripId, userId, 'organizer');
    if (!isOrganizer) {
      throw new ForbiddenException('Access denied: Only organizers can add members');
    }

    // Check if user is already a member
    const existingMember = await this.databaseService.getClient()
      .from('trip_members')
      .select('id')
      .eq('trip_id', tripId)
      .eq('user_id', memberData.user_id)
      .single();

    if (existingMember.data) {
      throw new BadRequestException('User is already a member of this trip');
    }

    // Get the user's profile to verify they exist
    const profile = await this.databaseService.getProfile(memberData.user_id);
    if (!profile) {
      throw new NotFoundException('User not found');
    }

    const member = await this.databaseService.addTripMember({
      trip_id: tripId,
      user_id: memberData.user_id,
      role: memberData.role || 'member',
    });

    if (!member) {
      throw new BadRequestException('Failed to add member');
    }

    return member;
  }

  async updateTripMemberRole(tripId: string, memberUserId: string, role: string, userId: string): Promise<TripMember> {
    // Check if user is an organizer
    const isOrganizer = await this.checkTripRole(tripId, userId, 'organizer');
    if (!isOrganizer) {
      throw new ForbiddenException('Access denied: Only organizers can update member roles');
    }

    // Prevent users from changing their own role if they're the only organizer
    if (memberUserId === userId && role !== 'organizer') {
      const organizersCount = await this.databaseService.getClient()
        .from('trip_members')
        .select('id')
        .eq('trip_id', tripId)
        .eq('role', 'organizer');

      if (organizersCount.data?.length <= 1) {
        throw new BadRequestException('Cannot remove organizer role: Trip must have at least one organizer');
      }
    }

    const member = await this.databaseService.updateTripRole(tripId, memberUserId, role);

    if (!member) {
      throw new NotFoundException('Member not found');
    }

    return member;
  }

  async removeTripMember(tripId: string, memberUserId: string, userId: string): Promise<void> {
    // Users can remove themselves, or organizers can remove others
    const isSelf = memberUserId === userId;
    const isOrganizer = await this.checkTripRole(tripId, userId, 'organizer');

    if (!isSelf && !isOrganizer) {
      throw new ForbiddenException('Access denied: You can only remove yourself or be removed by an organizer');
    }

    // Prevent removing the last organizer
    if (isOrganizer) {
      const memberRole = await this.databaseService.getClient()
        .from('trip_members')
        .select('role')
        .eq('trip_id', tripId)
        .eq('user_id', memberUserId)
        .single();

      if (memberRole.data?.role === 'organizer') {
        const organizersCount = await this.databaseService.getClient()
          .from('trip_members')
          .select('id')
          .eq('trip_id', tripId)
          .eq('role', 'organizer');

        if (organizersCount.data?.length <= 1) {
          throw new BadRequestException('Cannot remove the last organizer from the trip');
        }
      }
    }

    const success = await this.databaseService.removeTripMember(tripId, memberUserId);

    if (!success) {
      throw new BadRequestException('Failed to remove member');
    }
  }

  async getTripStatistics(tripId: string, userId: string): Promise<TripStatistics> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    const [members, expenses, ideas, itineraryItems, trip] = await Promise.all([
      this.databaseService.getTripMembers(tripId),
      this.databaseService.getTripExpenses(tripId),
      this.databaseService.getTripIdeas(tripId),
      this.databaseService.getTripItinerary(tripId),
      this.databaseService.getTripById(tripId),
    ]);

    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const averageExpensePerPerson = members.length > 0 ? totalExpenses / members.length : 0;

    const now = new Date();
    const startDate = new Date(trip?.start_date || now);
    const daysUntilTrip = Math.max(0, Math.ceil((startDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));

    const budgetUsagePercentage = trip?.budget ? (totalExpenses / trip.budget) * 100 : 0;

    return {
      totalMembers: members.length,
      totalExpenses,
      totalIdeas: ideas.length,
      itineraryItemsCount: itineraryItems.length,
      averageExpensePerPerson,
      daysUntilTrip,
      budgetUsagePercentage,
    };
  }

  private async checkTripMembership(tripId: string, userId: string): Promise<boolean> {
    const { data } = await this.databaseService.getClient()
      .from('trip_members')
      .select('id')
      .eq('trip_id', tripId)
      .eq('user_id', userId)
      .single();

    return !!data;
  }

  private async checkTripRole(tripId: string, userId: string, requiredRole: string): Promise<boolean> {
    const { data } = await this.databaseService.getClient()
      .from('trip_members')
      .select('role')
      .eq('trip_id', tripId)
      .eq('user_id', userId)
      .single();

    return data?.role === requiredRole;
  }
}