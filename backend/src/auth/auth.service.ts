import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SupabaseConfig } from '../config/supabase.config';
import { DatabaseService } from '../config/database.service';
import { User, AuthTokens, Profile } from '../interfaces';

@Injectable()
export class AuthService {
  constructor(
    private readonly supabaseConfig: SupabaseConfig,
    private readonly databaseService: DatabaseService,
    private readonly configService: ConfigService,
  ) {}

  async signIn(email: string, password: string): Promise<{ user: User; tokens: AuthTokens }> {
    const { data, error } = await this.supabaseConfig
      .getClient()
      .auth.signInWithPassword({
        email,
        password,
      });

    if (error) {
      throw new UnauthorizedException(error.message);
    }

    if (!data.user || !data.session) {
      throw new UnauthorizedException('Authentication failed');
    }

    // Ensure user profile exists
    await this.ensureProfileExists(data.user);

    return {
      user: data.user,
      tokens: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token!,
        expires_in: data.session.expires_in!,
        token_type: 'bearer',
      },
    };
  }

  async signUp(email: string, password: string, metadata?: { username?: string; full_name?: string }): Promise<{ user: User; tokens: AuthTokens }> {
    const { data, error } = await this.supabaseConfig
      .getClient()
      .auth.signUp({
        email,
        password,
        options: {
          data: metadata,
        },
      });

    if (error) {
      throw new UnauthorizedException(error.message);
    }

    if (!data.user) {
      throw new UnauthorizedException('Registration failed');
    }

    // Create profile if this is a direct signup (not email confirmation)
    if (data.session && data.user) {
      await this.ensureProfileExists(data.user);

      return {
        user: data.user,
        tokens: {
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token!,
          expires_in: data.session.expires_in!,
          token_type: 'bearer',
        },
      };
    }

    return {
      user: data.user,
      tokens: {
        access_token: '',
        refresh_token: '',
        expires_in: 0,
        token_type: 'bearer',
      },
    };
  }

  async signOut(accessToken: string): Promise<void> {
    const { error } = await this.supabaseConfig
      .getClient()
      .auth.signOut();

    if (error) {
      throw new UnauthorizedException(error.message);
    }
  }

  async refreshToken(refreshToken: string): Promise<AuthTokens> {
    const { data, error } = await this.supabaseConfig
      .getClient()
      .auth.refreshSession({
        refresh_token: refreshToken,
      });

    if (error) {
      throw new UnauthorizedException('Token refresh failed');
    }

    if (!data.session) {
      throw new UnauthorizedException('Session refresh failed');
    }

    return {
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token!,
      expires_in: data.session.expires_in!,
      token_type: 'bearer',
    };
  }

  async verifyToken(token: string): Promise<User> {
    try {
      // Verify with Supabase
      const { data, error } = await this.supabaseConfig
        .getClient()
        .auth.getUser(token);

      if (error || !data.user) {
        throw new UnauthorizedException('Invalid token');
      }

      return data.user;
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  async ensureProfileExists(user: User): Promise<Profile> {
    let profile = await this.databaseService.getProfile(user.id);

    if (!profile) {
      // Create profile from user metadata
      const { data, error } = await this.supabaseConfig
        .getAdminClient()
        .from('profiles')
        .insert({
          id: user.id,
          username: user.user_metadata?.username || user.email?.split('@')[0] || `user_${user.id.slice(0, 8)}`,
          full_name: user.user_metadata?.full_name || null,
          avatar_url: user.user_metadata?.avatar_url || null,
        })
        .select()
        .single();

      if (error) {
        console.error('Error creating profile:', error);
        throw new Error('Failed to create user profile');
      }

      profile = data;
    }

    return profile;
  }

  async getCurrentUser(accessToken: string): Promise<{ user: User; profile: Profile }> {
    const user = await this.verifyToken(accessToken);
    const profile = await this.databaseService.getProfile(user.id);

    if (!profile) {
      // Try to create profile if it doesn't exist
      const createdProfile = await this.ensureProfileExists(user);
      return { user, profile: createdProfile };
    }

    return { user, profile };
  }

  async resetPassword(email: string): Promise<void> {
    const { error } = await this.supabaseConfig
      .getClient()
      .auth.resetPasswordForEmail(email, {
        redirectTo: `${this.configService.get<string>('FRONTEND_URL')}/reset-password`,
      });

    if (error) {
      throw new UnauthorizedException(error.message);
    }
  }

  async updatePassword(accessToken: string, newPassword: string): Promise<void> {
    const { error } = await this.supabaseConfig
      .createClientWithAuth(accessToken)
      .auth.updateUser({
        password: newPassword,
      });

    if (error) {
      throw new UnauthorizedException(error.message);
    }
  }

  async updateEmail(accessToken: string, newEmail: string): Promise<void> {
    const { error } = await this.supabaseConfig
      .createClientWithAuth(accessToken)
      .auth.updateUser({
        email: newEmail,
      });

    if (error) {
      throw new UnauthorizedException(error.message);
    }
  }
}