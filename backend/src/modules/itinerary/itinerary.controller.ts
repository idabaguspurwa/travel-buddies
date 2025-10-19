import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { Request } from 'express';

import { ItineraryService } from './itinerary.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { ItineraryItem } from '../../interfaces';
import { ApiResponse } from '../../common/decorators/api-response.decorator';

interface CreateItineraryItemDto {
  title: string;
  description?: string;
  location?: string;
  start_time: string;
  end_time: string;
  category?: string;
  cost?: number;
  image_url?: string;
}

interface UpdateItineraryItemDto {
  title?: string;
  description?: string;
  location?: string;
  start_time?: string;
  end_time?: string;
  category?: string;
  cost?: number;
  image_url?: string;
}

interface DuplicateItemDto {
  new_start_time: string;
}

@ApiTags('Itinerary')
@Controller('trips/:tripId/itinerary')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ItineraryController {
  constructor(private readonly itineraryService: ItineraryService) {}

  @Get()
  @ApiOperation({ summary: 'Get all itinerary items for a trip' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiResponse.Ok('ItineraryItem[]')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getTripItinerary(
    @Param('tripId') tripId: string,
    @Req() req: Request
  ): Promise<ItineraryItem[]> {
    const userId = (req as any).user?.user?.id;
    return this.itineraryService.getTripItinerary(tripId, userId);
  }

  @Get('date/:date')
  @ApiOperation({ summary: 'Get itinerary items for a specific date' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'date', description: 'Date (YYYY-MM-DD)' })
  @ApiResponse.Ok('ItineraryItem[]')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async getItineraryByDate(
    @Param('tripId') tripId: string,
    @Param('date') date: string,
    @Req() req: Request
  ): Promise<ItineraryItem[]> {
    const userId = (req as any).user?.user?.id;
    return this.itineraryService.getItineraryByDate(tripId, date, userId);
  }

  @Get('category/:category')
  @ApiOperation({ summary: 'Get itinerary items by category' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'category', description: 'Category name' })
  @ApiResponse.Ok('ItineraryItem[]')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async getItineraryByCategory(
    @Param('tripId') tripId: string,
    @Param('category') category: string,
    @Req() req: Request
  ): Promise<ItineraryItem[]> {
    const userId = (req as any).user?.user?.id;
    return this.itineraryService.getItineraryByCategory(tripId, category, userId);
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Get itinerary statistics for a trip' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiResponse.Ok({ description: 'Itinerary statistics', schema: { type: 'object' } })
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getItineraryStatistics(
    @Param('tripId') tripId: string,
    @Req() req: Request
  ): Promise<{
    totalItems: number;
    itemsByCategory: { category: string; count: number }[];
    totalCost: number;
    upcomingItems: ItineraryItem[];
    completedItems: ItineraryItem[];
  }> {
    const userId = (req as any).user?.user?.id;
    return this.itineraryService.getItineraryStatistics(tripId, userId);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new itinerary item' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiResponse.Created('ItineraryItem')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async createItineraryItem(
    @Param('tripId') tripId: string,
    @Body() createItemDto: CreateItineraryItemDto,
    @Req() req: Request
  ): Promise<ItineraryItem> {
    const userId = (req as any).user?.user?.id;
    return this.itineraryService.createItineraryItem(
      {
        ...createItemDto,
        trip_id: tripId,
      },
      userId
    );
  }

  @Get(':itemId')
  @ApiOperation({ summary: 'Get itinerary item by ID' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'itemId', description: 'Itinerary item ID' })
  @ApiResponse.Ok('ItineraryItem')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getItineraryItem(
    @Param('tripId') tripId: string,
    @Param('itemId') itemId: string,
    @Req() req: Request
  ): Promise<ItineraryItem> {
    const userId = (req as any).user?.user?.id;
    return this.itineraryService.getItineraryItem(itemId, userId);
  }

  @Put(':itemId')
  @ApiOperation({ summary: 'Update an itinerary item' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'itemId', description: 'Itinerary item ID' })
  @ApiResponse.Ok('ItineraryItem')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async updateItineraryItem(
    @Param('tripId') tripId: string,
    @Param('itemId') itemId: string,
    @Body() updateItemDto: UpdateItineraryItemDto,
    @Req() req: Request
  ): Promise<ItineraryItem> {
    const userId = (req as any).user?.user?.id;
    return this.itineraryService.updateItineraryItem(itemId, updateItemDto, userId);
  }

  @Delete(':itemId')
  @ApiOperation({ summary: 'Delete an itinerary item' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'itemId', description: 'Itinerary item ID' })
  @ApiResponse.Ok({ description: 'Itinerary item deleted successfully' })
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async deleteItineraryItem(
    @Param('tripId') tripId: string,
    @Param('itemId') itemId: string,
    @Req() req: Request
  ): Promise<void> {
    const userId = (req as any).user?.user?.id;
    return this.itineraryService.deleteItineraryItem(itemId, userId);
  }

  @Post(':itemId/duplicate')
  @ApiOperation({ summary: 'Duplicate an itinerary item' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'itemId', description: 'Itinerary item ID' })
  @ApiResponse.Created('ItineraryItem')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async duplicateItineraryItem(
    @Param('tripId') tripId: string,
    @Param('itemId') itemId: string,
    @Body() duplicateItemDto: DuplicateItemDto,
    @Req() req: Request
  ): Promise<ItineraryItem> {
    const userId = (req as any).user?.user?.id;
    return this.itineraryService.duplicateItineraryItem(itemId, duplicateItemDto.new_start_time, userId);
  }
}