import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { DatabaseService } from '../../config/database.service';
import { Profile } from '../../interfaces';

@Injectable()
export class ProfilesService {
  constructor(private readonly databaseService: DatabaseService) {}

  async getProfile(userId: string): Promise<Profile> {
    const profile = await this.databaseService.getProfile(userId);

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return profile;
  }

  async updateProfile(userId: string, updates: Partial<Profile>): Promise<Profile> {
    // Validate username uniqueness if being updated
    if (updates.username) {
      const existingProfile = await this.databaseService.getClient()
        .from('profiles')
        .select('id')
        .eq('username', updates.username)
        .neq('id', userId)
        .single();

      if (existingProfile.data) {
        throw new BadRequestException('Username already taken');
      }
    }

    const profile = await this.databaseService.updateProfile(userId, updates);

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return profile;
  }

  async searchProfiles(query: string, limit = 10): Promise<Profile[]> {
    const { data, error } = await this.databaseService.getClient()
      .from('profiles')
      .select('id, username, full_name, avatar_url')
      .or(`username.ilike.%${query}%,full_name.ilike.%${query}%`)
      .limit(limit)
      .order('username', { ascending: true });

    if (error) {
      throw new BadRequestException('Search failed');
    }

    return data || [];
  }

  async getProfileByUsername(username: string): Promise<Profile | null> {
    const { data, error } = await this.databaseService.getClient()
      .from('profiles')
      .select('*')
      .eq('username', username)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Profile not found
      }
      throw new BadRequestException('Failed to fetch profile');
    }

    return data;
  }

  async updateAvatar(userId: string, avatarUrl: string): Promise<Profile> {
    const profile = await this.databaseService.updateProfile(userId, { avatar_url: avatarUrl });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return profile;
  }

  async deleteAvatar(userId: string): Promise<Profile> {
    const profile = await this.databaseService.updateProfile(userId, { avatar_url: null });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return profile;
  }

  async getProfileStats(userId: string): Promise<{
    totalTrips: number;
    totalExpenses: number;
    upcomingTrips: number;
    pastTrips: number;
  }> {
    const { data: trips, error: tripsError } = await this.databaseService.getClient()
      .from('trips')
      .select('id, start_date, end_date')
      .eq('created_by', userId);

    if (tripsError) {
      throw new BadRequestException('Failed to fetch trip statistics');
    }

    const now = new Date();
    const totalTrips = trips?.length || 0;
    const upcomingTrips = trips?.filter(trip => new Date(trip.start_date) > now).length || 0;
    const pastTrips = trips?.filter(trip => new Date(trip.end_date) < now).length || 0;

    // Get total expenses for trips the user is a member of
    const { data: tripMembers } = await this.databaseService.getClient()
      .from('trip_members')
      .select('trip_id')
      .eq('user_id', userId);

    if (tripMembers && tripMembers.length > 0) {
      const tripIds = tripMembers.map(tm => tm.trip_id);

      const { data: expenses } = await this.databaseService.getClient()
        .from('expenses')
        .select('amount')
        .in('trip_id', tripIds);

      const totalExpenses = expenses?.reduce((sum, expense) => sum + expense.amount, 0) || 0;

      return {
        totalTrips,
        totalExpenses,
        upcomingTrips,
        pastTrips,
      };
    }

    return {
      totalTrips,
      totalExpenses: 0,
      upcomingTrips,
      pastTrips,
    };
  }
}