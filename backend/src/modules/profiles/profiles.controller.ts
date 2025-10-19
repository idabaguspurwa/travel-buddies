import { Controller, Get, Put, Query, UseGuards, Req, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { Request } from 'express';

import { ProfilesService } from './profiles.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { Profile } from '../../interfaces';
import { ApiResponse } from '../../common/decorators/api-response.decorator';

interface UpdateProfileDto {
  username?: string;
  full_name?: string;
  bio?: string;
  phone?: string;
  date_of_birth?: string;
}

interface UpdateAvatarDto {
  avatar_url: string;
}

@ApiTags('Profiles')
@Controller('profiles')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse.Ok('Profile')
  @ApiResponse.Unauthorized()
  async getMyProfile(@Req() req: Request): Promise<Profile> {
    const userId = (req as any).user?.user?.id;
    return this.profilesService.getProfile(userId);
  }

  @Put('me')
  @ApiOperation({ summary: 'Update current user profile' })
  @ApiResponse.Ok('Profile')
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async updateMyProfile(
    @Req() req: Request,
    @Body() updateProfileDto: UpdateProfileDto
  ): Promise<Profile> {
    const userId = (req as any).user?.user?.id;
    return this.profilesService.updateProfile(userId, updateProfileDto);
  }

  @Put('me/avatar')
  @ApiOperation({ summary: 'Update user avatar' })
  @ApiResponse.Ok('Profile')
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async updateAvatar(
    @Req() req: Request,
    @Body() updateAvatarDto: UpdateAvatarDto
  ): Promise<Profile> {
    const userId = (req as any).user?.user?.id;
    return this.profilesService.updateAvatar(userId, updateAvatarDto.avatar_url);
  }

  @Get('me/avatar')
  @ApiOperation({ summary: 'Delete user avatar' })
  @ApiResponse.Ok('Profile')
  @ApiResponse.Unauthorized()
  async deleteAvatar(@Req() req: Request): Promise<Profile> {
    const userId = (req as any).user?.user?.id;
    return this.profilesService.deleteAvatar(userId);
  }

  @Get('me/stats')
  @ApiOperation({ summary: 'Get current user statistics' })
  @ApiResponse.Ok('object')
  @ApiResponse.Unauthorized()
  async getMyStats(@Req() req: Request): Promise<{
    totalTrips: number;
    totalExpenses: number;
    upcomingTrips: number;
    pastTrips: number;
  }> {
    const userId = (req as any).user?.user?.id;
    return this.profilesService.getProfileStats(userId);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search profiles by username or full name' })
  @ApiQuery({ name: 'q', description: 'Search query', required: true })
  @ApiQuery({ name: 'limit', description: 'Maximum number of results', required: false })
  @ApiResponse.Ok('Profile[]')
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async searchProfiles(
    @Query('q') query: string,
    @Query('limit') limit?: number
  ): Promise<Profile[]> {
    return this.profilesService.searchProfiles(query, limit);
  }

  @Get(':username')
  @ApiOperation({ summary: 'Get public profile by username' })
  @ApiResponse.Ok('Profile')
  @ApiResponse.NotFound()
  async getProfileByUsername(@Query('username') username: string): Promise<Profile | null> {
    return this.profilesService.getProfileByUsername(username);
  }
}