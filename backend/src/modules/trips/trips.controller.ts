import { Controller, Get, Post, Put, Delete, Query, Param, Body, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { Request } from 'express';

import { TripsService } from './trips.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { Trip, TripMember, TripStatistics } from '../../interfaces';
import { ApiResponse } from '../../common/decorators/api-response.decorator';

interface CreateTripDto {
  name: string;
  description?: string;
  destination: string;
  start_date: string;
  end_date: string;
  budget: number;
  currency?: string;
  cover_image?: string;
  is_public?: boolean;
}

interface UpdateTripDto {
  name?: string;
  description?: string;
  destination?: string;
  start_date?: string;
  end_date?: string;
  budget?: number;
  currency?: string;
  cover_image?: string;
  is_public?: boolean;
}

interface AddMemberDto {
  user_id: string;
  role?: 'organizer' | 'member' | 'viewer';
}

interface UpdateMemberRoleDto {
  role: 'organizer' | 'member' | 'viewer';
}

@ApiTags('Trips')
@Controller('trips')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TripsController {
  constructor(private readonly tripsService: TripsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all trips for current user' })
  @ApiResponse.Ok('Trip[]')
  @ApiResponse.Unauthorized()
  async getMyTrips(@Req() req: Request): Promise<Trip[]> {
    const userId = (req as any).user?.user?.id;
    return this.tripsService.getTripsForUser(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get trip by ID' })
  @ApiParam({ name: 'id', description: 'Trip ID' })
  @ApiResponse.Ok('Trip')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getTrip(@Param('id') tripId: string, @Req() req: Request): Promise<Trip> {
    const userId = (req as any).user?.user?.id;
    return this.tripsService.getTripById(tripId, userId);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new trip' })
  @ApiResponse.Created('Trip')
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async createTrip(@Body() createTripDto: CreateTripDto, @Req() req: Request): Promise<Trip> {
    const userId = (req as any).user?.user?.id;
    return this.tripsService.createTrip(
      {
        ...createTripDto,
        created_by: userId,
        currency: createTripDto.currency || 'USD',
        is_public: createTripDto.is_public ?? false,
      },
      userId
    );
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update trip details' })
  @ApiParam({ name: 'id', description: 'Trip ID' })
  @ApiResponse.Ok('Trip')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async updateTrip(
    @Param('id') tripId: string,
    @Body() updateTripDto: UpdateTripDto,
    @Req() req: Request
  ): Promise<Trip> {
    const userId = (req as any).user?.user?.id;
    return this.tripsService.updateTrip(tripId, updateTripDto, userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a trip' })
  @ApiParam({ name: 'id', description: 'Trip ID' })
  @ApiResponse.Ok({ description: 'Trip deleted successfully' })
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async deleteTrip(@Param('id') tripId: string, @Req() req: Request): Promise<void> {
    const userId = (req as any).user?.user?.id;
    return this.tripsService.deleteTrip(tripId, userId);
  }

  @Get(':id/members')
  @ApiOperation({ summary: 'Get all members of a trip' })
  @ApiParam({ name: 'id', description: 'Trip ID' })
  @ApiResponse.Ok('TripMember[]')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getTripMembers(@Param('id') tripId: string, @Req() req: Request): Promise<TripMember[]> {
    const userId = (req as any).user?.user?.id;
    return this.tripsService.getTripMembers(tripId, userId);
  }

  @Post(':id/members')
  @ApiOperation({ summary: 'Add a member to a trip' })
  @ApiParam({ name: 'id', description: 'Trip ID' })
  @ApiResponse.Created('TripMember')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async addTripMember(
    @Param('id') tripId: string,
    @Body() addMemberDto: AddMemberDto,
    @Req() req: Request
  ): Promise<TripMember> {
    const userId = (req as any).user?.user?.id;
    return this.tripsService.addTripMember(tripId, addMemberDto, userId);
  }

  @Put(':id/members/:userId')
  @ApiOperation({ summary: 'Update member role in a trip' })
  @ApiParam({ name: 'id', description: 'Trip ID' })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiResponse.Ok('TripMember')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async updateTripMemberRole(
    @Param('id') tripId: string,
    @Param('userId') memberUserId: string,
    @Body() updateMemberRoleDto: UpdateMemberRoleDto,
    @Req() req: Request
  ): Promise<TripMember> {
    const userId = (req as any).user?.user?.id;
    return this.tripsService.updateTripMemberRole(tripId, memberUserId, updateMemberRoleDto.role, userId);
  }

  @Delete(':id/members/:userId')
  @ApiOperation({ summary: 'Remove a member from a trip' })
  @ApiParam({ name: 'id', description: 'Trip ID' })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiResponse.Ok({ description: 'Member removed successfully' })
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async removeTripMember(
    @Param('id') tripId: string,
    @Param('userId') memberUserId: string,
    @Req() req: Request
  ): Promise<void> {
    const userId = (req as any).user?.user?.id;
    return this.tripsService.removeTripMember(tripId, memberUserId, userId);
  }

  @Get(':id/statistics')
  @ApiOperation({ summary: 'Get trip statistics' })
  @ApiParam({ name: 'id', description: 'Trip ID' })
  @ApiResponse.Ok('TripStatistics')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getTripStatistics(@Param('id') tripId: string, @Req() req: Request): Promise<TripStatistics> {
    const userId = (req as any).user?.user?.id;
    return this.tripsService.getTripStatistics(tripId, userId);
  }
}