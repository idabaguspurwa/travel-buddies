import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { DatabaseService } from '../../config/database.service';
import { ItineraryItem } from '../../interfaces';

@Injectable()
export class ItineraryService {
  constructor(private readonly databaseService: DatabaseService) {}

  async getTripItinerary(tripId: string, userId: string): Promise<ItineraryItem[]> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    return this.databaseService.getTripItinerary(tripId);
  }

  async getItineraryItem(itemId: string, userId: string): Promise<ItineraryItem> {
    const item = await this.databaseService.getClient()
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
      .eq('id', itemId)
      .single();

    if (!item.data) {
      throw new NotFoundException('Itinerary item not found');
    }

    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(item.data.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    return item.data;
  }

  async createItineraryItem(itemData: Omit<ItineraryItem, 'id' | 'created_at' | 'updated_at'>, userId: string): Promise<ItineraryItem> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(itemData.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Validate time range
    await this.validateItineraryTimeRange(itemData.trip_id, itemData.start_time, itemData.end_time, null);

    const item = await this.databaseService.createItineraryItem({
      ...itemData,
      created_by: userId,
    });

    if (!item) {
      throw new BadRequestException('Failed to create itinerary item');
    }

    // Get the full item with profile information
    const fullItem = await this.databaseService.getClient()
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
      .eq('id', item.id)
      .single();

    return fullItem.data;
  }

  async updateItineraryItem(itemId: string, updates: Partial<ItineraryItem>, userId: string): Promise<ItineraryItem> {
    // First, get the item to check ownership
    const item = await this.databaseService.getClient()
      .from('itinerary_items')
      .select('created_by, trip_id, start_time, end_time')
      .eq('id', itemId)
      .single();

    if (!item.data) {
      throw new NotFoundException('Itinerary item not found');
    }

    // Check if user is the creator or a trip organizer
    const isOrganizer = await this.checkTripRole(item.data.trip_id, userId, 'organizer');
    if (item.data.created_by !== userId && !isOrganizer) {
      throw new ForbiddenException('Access denied: You can only edit your own itinerary items or if you are an organizer');
    }

    // Validate time range if updating times
    if (updates.start_time || updates.end_time) {
      const newStartTime = updates.start_time || item.data.start_time;
      const newEndTime = updates.end_time || item.data.end_time;
      await this.validateItineraryTimeRange(item.data.trip_id, newStartTime, newEndTime, itemId);
    }

    const updatedItem = await this.databaseService.updateItineraryItem(itemId, updates);

    if (!updatedItem) {
      throw new BadRequestException('Failed to update itinerary item');
    }

    // Get the full item with profile information
    const fullItem = await this.databaseService.getClient()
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
      .eq('id', updatedItem.id)
      .single();

    return fullItem.data;
  }

  async deleteItineraryItem(itemId: string, userId: string): Promise<void> {
    // First, get the item to check ownership
    const item = await this.databaseService.getClient()
      .from('itinerary_items')
      .select('created_by, trip_id')
      .eq('id', itemId)
      .single();

    if (!item.data) {
      throw new NotFoundException('Itinerary item not found');
    }

    // Check if user is the creator or a trip organizer
    const isOrganizer = await this.checkTripRole(item.data.trip_id, userId, 'organizer');
    if (item.data.created_by !== userId && !isOrganizer) {
      throw new ForbiddenException('Access denied: You can only delete your own itinerary items or if you are an organizer');
    }

    const success = await this.databaseService.deleteItineraryItem(itemId);

    if (!success) {
      throw new BadRequestException('Failed to delete itinerary item');
    }
  }

  async getItineraryByDate(tripId: string, date: string, userId: string): Promise<ItineraryItem[]> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const { data, error } = await this.databaseService.getClient()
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
      .gte('start_time', startOfDay.toISOString())
      .lte('start_time', endOfDay.toISOString())
      .order('start_time', { ascending: true });

    if (error) {
      throw new BadRequestException('Failed to fetch itinerary items');
    }

    return data || [];
  }

  async getItineraryByCategory(tripId: string, category: string, userId: string): Promise<ItineraryItem[]> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    const { data, error } = await this.databaseService.getClient()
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
      .eq('category', category)
      .order('start_time', { ascending: true });

    if (error) {
      throw new BadRequestException('Failed to fetch itinerary items');
    }

    return data || [];
  }

  async duplicateItineraryItem(itemId: string, newStartTime: string, userId: string): Promise<ItineraryItem> {
    // Get the original item
    const originalItem = await this.getItineraryItem(itemId, userId);

    // Create a new item with the same details but different time
    const newItem = await this.createItineraryItem({
      trip_id: originalItem.trip_id,
      title: `${originalItem.title} (Copy)`,
      description: originalItem.description,
      location: originalItem.location,
      start_time: newStartTime,
      end_time: this.calculateNewEndTime(originalItem.start_time, originalItem.end_time, newStartTime),
      category: originalItem.category,
      cost: originalItem.cost,
      image_url: originalItem.image_url,
    }, userId);

    return newItem;
  }

  async getItineraryStatistics(tripId: string, userId: string): Promise<{
    totalItems: number;
    itemsByCategory: { category: string; count: number }[];
    totalCost: number;
    upcomingItems: ItineraryItem[];
    completedItems: ItineraryItem[];
  }> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    const items = await this.databaseService.getTripItinerary(tripId);
    const now = new Date();

    // Calculate statistics
    const totalItems = items.length;
    const totalCost = items.reduce((sum, item) => sum + (item.cost || 0), 0);

    // Group by category
    const categoryCount: { [key: string]: number } = {};
    items.forEach(item => {
      categoryCount[item.category] = (categoryCount[item.category] || 0) + 1;
    });

    const itemsByCategory = Object.entries(categoryCount).map(([category, count]) => ({
      category,
      count,
    }));

    // Filter upcoming and completed items
    const upcomingItems = items.filter(item => new Date(item.start_time) > now);
    const completedItems = items.filter(item => new Date(item.end_time) < now);

    return {
      totalItems,
      itemsByCategory,
      totalCost,
      upcomingItems: upcomingItems.slice(0, 5), // Return next 5 items
      completedItems: completedItems.slice(-5), // Return last 5 items
    };
  }

  private async validateItineraryTimeRange(tripId: string, startTime: string, endTime: string, excludeId: string | null): Promise<void> {
    // Check if end_time is after start_time
    if (new Date(endTime) <= new Date(startTime)) {
      throw new BadRequestException('End time must be after start time');
    }

    // Check if the time conflicts with existing items
    const query = this.databaseService.getClient()
      .from('itinerary_items')
      .select('id, title, start_time, end_time')
      .eq('trip_id', tripId);

    if (excludeId) {
      query.neq('id', excludeId);
    }

    const { data: existingItems } = await query;

    if (existingItems) {
      const newStart = new Date(startTime);
      const newEnd = new Date(endTime);

      for (const item of existingItems) {
        const existingStart = new Date(item.start_time);
        const existingEnd = new Date(item.end_time);

        // Check for overlap
        if (
          (newStart < existingEnd && newEnd > existingStart) ||
          (newStart <= existingStart && newEnd >= existingEnd) ||
          (newStart >= existingStart && newEnd <= existingEnd)
        ) {
          throw new BadRequestException(
            `Time conflict with existing item "${item.title}" from ${existingStart.toISOString()} to ${existingEnd.toISOString()}`
          );
        }
      }
    }
  }

  private calculateNewEndTime(originalStart: string, originalEnd: string, newStart: string): string {
    const originalDuration = new Date(originalEnd).getTime() - new Date(originalStart).getTime();
    const newEnd = new Date(newStart).getTime() + originalDuration;
    return new Date(newEnd).toISOString();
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