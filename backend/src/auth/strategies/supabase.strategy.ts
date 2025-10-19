import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-custom';
import { Request } from 'express';
import { AuthService } from '../auth.service';
import { User, Profile } from '../../interfaces';

@Injectable()
export class SupabaseStrategy extends PassportStrategy(Strategy, 'supabase') {
  constructor(private readonly authService: AuthService) {
    super();
  }

  async validate(req: Request): Promise<{ user: User; profile: Profile; token: string }> {
    // Try to get token from Authorization header first
    let token = this.extractTokenFromHeader(req);

    // If not in header, try to get from query parameters (for WebSocket connections)
    if (!token) {
      token = req.query.token as string;
    }

    if (!token) {
      // Try to get from apikey header (Supabase client)
      const apiKey = req.headers['apikey'] as string;
      const authHeader = req.headers['authorization'] as string;

      if (apiKey && authHeader?.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) {
      throw new Error('No authentication token provided');
    }

    try {
      const { user, profile } = await this.authService.getCurrentUser(token);
      return { user, profile, token };
    } catch (error) {
      throw new Error('Invalid authentication token');
    }
  }

  private extractTokenFromHeader(req: Request): string | null {
    const authHeader = req.headers['authorization'] as string;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      return authHeader.substring(7);
    }
    return null;
  }
}