import { Injectable } from '@nestjs/common';
import { SupabaseConfig } from './supabase.config';
import {
  Profile,
  Trip,
  TripMember,
  Idea,
  Vote,
  ItineraryItem,
  Expense,
  ExpenseSplit,
  Settlement
} from '../interfaces';

@Injectable()
export class DatabaseService {
  constructor(private readonly supabaseConfig: SupabaseConfig) {}

  // Get Supabase client with user context
  getClient(accessToken?: string) {
    if (accessToken) {
      return this.supabaseConfig.createClientWithAuth(accessToken);
    }
    return this.supabaseConfig.getClient();
  }

  // Get admin client for privileged operations
  getAdminClient() {
    return this.supabaseConfig.getAdminClient();
  }

  // Profiles
  async getProfile(userId: string): Promise<Profile | null> {
    const { data, error } = await this.getClient()
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Error fetching profile:', error);
      return null;
    }

    return data;
  }

  async updateProfile(userId: string, updates: Partial<Profile>): Promise<Profile | null> {
    const { data, error } = await this.getClient()
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('Error updating profile:', error);
      return null;
    }

    return data;
  }

  // Trips
  async getTripsForUser(userId: string): Promise<Trip[]> {
    const { data, error } = await this.getClient()
      .from('trips')
      .select(`
        *,
        trip_members!inner(
          user_id,
          role,
          joined_at
        )
      `)
      .eq('trip_members.user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching trips:', error);
      return [];
    }

    return data;
  }

  async getTripById(tripId: string): Promise<Trip | null> {
    const { data, error } = await this.getClient()
      .from('trips')
      .select('*')
      .eq('id', tripId)
      .single();

    if (error) {
      console.error('Error fetching trip:', error);
      return null;
    }

    return data;
  }

  async createTrip(trip: Omit<Trip, 'id' | 'created_at' | 'updated_at'>): Promise<Trip | null> {
    const { data, error } = await this.getClient()
      .from('trips')
      .insert(trip)
      .select()
      .single();

    if (error) {
      console.error('Error creating trip:', error);
      return null;
    }

    return data;
  }

  async updateTrip(tripId: string, updates: Partial<Trip>): Promise<Trip | null> {
    const { data, error } = await this.getClient()
      .from('trips')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', tripId)
      .select()
      .single();

    if (error) {
      console.error('Error updating trip:', error);
      return null;
    }

    return data;
  }

  async deleteTrip(tripId: string): Promise<boolean> {
    const { error } = await this.getClient()
      .from('trips')
      .delete()
      .eq('id', tripId);

    if (error) {
      console.error('Error deleting trip:', error);
      return false;
    }

    return true;
  }

  // Trip Members
  async getTripMembers(tripId: string): Promise<TripMember[]> {
    const { data, error } = await this.getClient()
      .from('trip_members')
      .select(`
        *,
        profiles:user_id (
          id,
          username,
          full_name,
          avatar_url
        )
      `)
      .eq('trip_id', tripId)
      .order('joined_at', { ascending: true });

    if (error) {
      console.error('Error fetching trip members:', error);
      return [];
    }

    return data;
  }

  async addTripMember(member: Omit<TripMember, 'id' | 'joined_at'>): Promise<TripMember | null> {
    const { data, error } = await this.getClient()
      .from('trip_members')
      .insert(member)
      .select()
      .single();

    if (error) {
      console.error('Error adding trip member:', error);
      return null;
    }

    return data;
  }

  async updateTripRole(tripId: string, userId: string, role: string): Promise<TripMember | null> {
    const { data, error } = await this.getClient()
      .from('trip_members')
      .update({ role })
      .eq('trip_id', tripId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      console.error('Error updating trip role:', error);
      return null;
    }

    return data;
  }

  async removeTripMember(tripId: string, userId: string): Promise<boolean> {
    const { error } = await this.getClient()
      .from('trip_members')
      .delete()
      .eq('trip_id', tripId)
      .eq('user_id', userId);

    if (error) {
      console.error('Error removing trip member:', error);
      return false;
    }

    return true;
  }

  // Ideas
  async getTripIdeas(tripId: string): Promise<Idea[]> {
    const { data, error } = await this.getClient()
      .from('ideas')
      .select(`
        *,
        profiles:created_by (
          id,
          username,
          full_name,
          avatar_url
        ),
        votes (
          id,
          user_id,
          vote_type
        )
      `)
      .eq('trip_id', tripId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching trip ideas:', error);
      return [];
    }

    return data;
  }

  async createIdea(idea: Omit<Idea, 'id' | 'created_at' | 'updated_at'>): Promise<Idea | null> {
    const { data, error } = await this.getClient()
      .from('ideas')
      .insert(idea)
      .select()
      .single();

    if (error) {
      console.error('Error creating idea:', error);
      return null;
    }

    return data;
  }

  async updateIdea(ideaId: string, updates: Partial<Idea>): Promise<Idea | null> {
    const { data, error } = await this.getClient()
      .from('ideas')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', ideaId)
      .select()
      .single();

    if (error) {
      console.error('Error updating idea:', error);
      return null;
    }

    return data;
  }

  async deleteIdea(ideaId: string): Promise<boolean> {
    const { error } = await this.getClient()
      .from('ideas')
      .delete()
      .eq('id', ideaId);

    if (error) {
      console.error('Error deleting idea:', error);
      return false;
    }

    return true;
  }

  // Votes
  async getVotesForIdea(ideaId: string): Promise<Vote[]> {
    const { data, error } = await this.getClient()
      .from('votes')
      .select('*')
      .eq('idea_id', ideaId);

    if (error) {
      console.error('Error fetching votes:', error);
      return [];
    }

    return data;
  }

  async createVote(vote: Omit<Vote, 'id' | 'created_at'>): Promise<Vote | null> {
    const { data, error } = await this.getClient()
      .from('votes')
      .insert(vote)
      .select()
      .single();

    if (error) {
      console.error('Error creating vote:', error);
      return null;
    }

    return data;
  }

  async updateVote(voteId: string, voteType: string): Promise<Vote | null> {
    const { data, error } = await this.getClient()
      .from('votes')
      .update({ vote_type: voteType })
      .eq('id', voteId)
      .select()
      .single();

    if (error) {
      console.error('Error updating vote:', error);
      return null;
    }

    return data;
  }

  async removeVote(voteId: string): Promise<boolean> {
    const { error } = await this.getClient()
      .from('votes')
      .delete()
      .eq('id', voteId);

    if (error) {
      console.error('Error removing vote:', error);
      return false;
    }

    return true;
  }

  // Expenses
  async getTripExpenses(tripId: string): Promise<Expense[]> {
    const { data, error } = await this.getClient()
      .from('expenses')
      .select(`
        *,
        profiles:paid_by (
          id,
          username,
          full_name,
          avatar_url
        ),
        expense_splits (
          id,
          user_id,
          amount,
          percentage,
          profiles:user_id (
            id,
            username,
            full_name,
            avatar_url
          )
        )
      `)
      .eq('trip_id', tripId)
      .order('date', { ascending: false });

    if (error) {
      console.error('Error fetching trip expenses:', error);
      return [];
    }

    return data;
  }

  async createExpense(expense: Omit<Expense, 'id' | 'created_at' | 'updated_at'>): Promise<Expense | null> {
    const { data, error } = await this.getClient()
      .from('expenses')
      .insert(expense)
      .select()
      .single();

    if (error) {
      console.error('Error creating expense:', error);
      return null;
    }

    return data;
  }

  async updateExpense(expenseId: string, updates: Partial<Expense>): Promise<Expense | null> {
    const { data, error } = await this.getClient()
      .from('expenses')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', expenseId)
      .select()
      .single();

    if (error) {
      console.error('Error updating expense:', error);
      return null;
    }

    return data;
  }

  async deleteExpense(expenseId: string): Promise<boolean> {
    const { error } = await this.getClient()
      .from('expenses')
      .delete()
      .eq('id', expenseId);

    if (error) {
      console.error('Error deleting expense:', error);
      return false;
    }

    return true;
  }

  // Expense Splits
  async createExpenseSplit(split: Omit<ExpenseSplit, 'id'>): Promise<ExpenseSplit | null> {
    const { data, error } = await this.getClient()
      .from('expense_splits')
      .insert(split)
      .select()
      .single();

    if (error) {
      console.error('Error creating expense split:', error);
      return null;
    }

    return data;
  }

  async updateExpenseSplit(splitId: string, updates: Partial<ExpenseSplit>): Promise<ExpenseSplit | null> {
    const { data, error } = await this.getClient()
      .from('expense_splits')
      .update(updates)
      .eq('id', splitId)
      .select()
      .single();

    if (error) {
      console.error('Error updating expense split:', error);
      return null;
    }

    return data;
  }

  async deleteExpenseSplit(splitId: string): Promise<boolean> {
    const { error } = await this.getClient()
      .from('expense_splits')
      .delete()
      .eq('id', splitId);

    if (error) {
      console.error('Error deleting expense split:', error);
      return false;
    }

    return true;
  }

  // Settlements
  async getTripSettlements(tripId: string): Promise<Settlement[]> {
    const { data, error } = await this.getClient()
      .from('settlements')
      .select(`
        *,
        profiles:payer_id (
          id,
          username,
          full_name,
          avatar_url
        ),
        profiles:payee_id (
          id,
          username,
          full_name,
          avatar_url
        )
      `)
      .eq('trip_id', tripId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching trip settlements:', error);
      return [];
    }

    return data;
  }

  async createSettlement(settlement: Omit<Settlement, 'id' | 'created_at'>): Promise<Settlement | null> {
    const { data, error } = await this.getClient()
      .from('settlements')
      .insert(settlement)
      .select()
      .single();

    if (error) {
      console.error('Error creating settlement:', error);
      return null;
    }

    return data;
  }

  async updateSettlement(settlementId: string, updates: Partial<Settlement>): Promise<Settlement | null> {
    const { data, error } = await this.getClient()
      .from('settlements')
      .update(updates)
      .eq('id', settlementId)
      .select()
      .single();

    if (error) {
      console.error('Error updating settlement:', error);
      return null;
    }

    return data;
  }

  async deleteSettlement(settlementId: string): Promise<boolean> {
    const { error } = await this.getClient()
      .from('settlements')
      .delete()
      .eq('id', settlementId);

    if (error) {
      console.error('Error deleting settlement:', error);
      return false;
    }

    return true;
  }

  // Itinerary
  async getTripItinerary(tripId: string): Promise<ItineraryItem[]> {
    const { data, error } = await this.getClient()
      .from('itinerary_items')
      .select(`
        *,
        profiles:created_by (
          id,
          username,
          full_name,
          avatar_url
        )
      `)
      .eq('trip_id', tripId)
      .order('start_time', { ascending: true });

    if (error) {
      console.error('Error fetching trip itinerary:', error);
      return [];
    }

    return data;
  }

  async createItineraryItem(item: Omit<ItineraryItem, 'id' | 'created_at' | 'updated_at'>): Promise<ItineraryItem | null> {
    const { data, error } = await this.getClient()
      .from('itinerary_items')
      .insert(item)
      .select()
      .single();

    if (error) {
      console.error('Error creating itinerary item:', error);
      return null;
    }

    return data;
  }

  async updateItineraryItem(itemId: string, updates: Partial<ItineraryItem>): Promise<ItineraryItem | null> {
    const { data, error } = await this.getClient()
      .from('itinerary_items')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', itemId)
      .select()
      .single();

    if (error) {
      console.error('Error updating itinerary item:', error);
      return null;
    }

    return data;
  }

  async deleteItineraryItem(itemId: string): Promise<boolean> {
    const { error } = await this.getClient()
      .from('itinerary_items')
      .delete()
      .eq('id', itemId);

    if (error) {
      console.error('Error deleting itinerary item:', error);
      return false;
    }

    return true;
  }
}