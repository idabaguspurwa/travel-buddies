import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { Request } from 'express';

import { IdeasService } from './ideas.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { Idea, Vote } from '../../interfaces';
import { ApiResponse } from '../../common/decorators/api-response.decorator';

interface CreateIdeaDto {
  title: string;
  description?: string;
  category?: string;
  estimated_cost?: number;
  location?: string;
  image_url?: string;
}

interface UpdateIdeaDto {
  title?: string;
  description?: string;
  category?: string;
  estimated_cost?: number;
  location?: string;
  image_url?: string;
}

interface VoteDto {
  vote_type: 'up' | 'down';
}

@ApiTags('Ideas')
@Controller('trips/:tripId/ideas')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class IdeasController {
  constructor(private readonly ideasService: IdeasService) {}

  @Get()
  @ApiOperation({ summary: 'Get all ideas for a trip' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiResponse.Ok('Idea[]')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getTripIdeas(
    @Param('tripId') tripId: string,
    @Req() req: Request
  ): Promise<Idea[]> {
    const userId = (req as any).user?.user?.id;
    return this.ideasService.getTripIdeas(tripId, userId);
  }

  @Get('top')
  @ApiOperation({ summary: 'Get top voted ideas for a trip' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiQuery({ name: 'limit', description: 'Maximum number of ideas to return', required: false })
  @ApiResponse.Ok('Idea[]')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getTopIdeas(
    @Param('tripId') tripId: string,
    @Query('limit') limit?: number,
    @Req() req: Request
  ): Promise<Idea[]> {
    const userId = (req as any).user?.user?.id;
    return this.ideasService.getTopIdeas(tripId, userId, limit);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new idea for a trip' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiResponse.Created('Idea')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async createIdea(
    @Param('tripId') tripId: string,
    @Body() createIdeaDto: CreateIdeaDto,
    @Req() req: Request
  ): Promise<Idea> {
    const userId = (req as any).user?.user?.id;
    return this.ideasService.createIdea(
      {
        ...createIdeaDto,
        trip_id: tripId,
      },
      userId
    );
  }

  @Get(':ideaId')
  @ApiOperation({ summary: 'Get idea by ID' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'ideaId', description: 'Idea ID' })
  @ApiResponse.Ok('Idea')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getIdea(
    @Param('tripId') tripId: string,
    @Param('ideaId') ideaId: string,
    @Req() req: Request
  ): Promise<Idea> {
    const userId = (req as any).user?.user?.id;
    return this.ideasService.getIdeaById(ideaId, userId);
  }

  @Put(':ideaId')
  @ApiOperation({ summary: 'Update an idea' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'ideaId', description: 'Idea ID' })
  @ApiResponse.Ok('Idea')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async updateIdea(
    @Param('tripId') tripId: string,
    @Param('ideaId') ideaId: string,
    @Body() updateIdeaDto: UpdateIdeaDto,
    @Req() req: Request
  ): Promise<Idea> {
    const userId = (req as any).user?.user?.id;
    return this.ideasService.updateIdea(ideaId, updateIdeaDto, userId);
  }

  @Delete(':ideaId')
  @ApiOperation({ summary: 'Delete an idea' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'ideaId', description: 'Idea ID' })
  @ApiResponse.Ok({ description: 'Idea deleted successfully' })
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async deleteIdea(
    @Param('tripId') tripId: string,
    @Param('ideaId') ideaId: string,
    @Req() req: Request
  ): Promise<void> {
    const userId = (req as any).user?.user?.id;
    return this.ideasService.deleteIdea(ideaId, userId);
  }

  @Post(':ideaId/vote')
  @ApiOperation({ summary: 'Vote on an idea' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'ideaId', description: 'Idea ID' })
  @ApiResponse.Ok({ description: 'Vote recorded successfully', schema: { type: 'object', properties: { idea: { $ref: '#/components/schemas/Idea' }, vote: { $ref: '#/components/schemas/Vote' } } } })
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async voteOnIdea(
    @Param('tripId') tripId: string,
    @Param('ideaId') ideaId: string,
    @Body() voteDto: VoteDto,
    @Req() req: Request
  ): Promise<{ idea: Idea; vote: Vote }> {
    const userId = (req as any).user?.user?.id;
    return this.ideasService.voteOnIdea(ideaId, voteDto.vote_type, userId);
  }

  @Get(':ideaId/votes')
  @ApiOperation({ summary: 'Get all votes for an idea' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'ideaId', description: 'Idea ID' })
  @ApiResponse.Ok('Vote[]')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getIdeaVotes(
    @Param('tripId') tripId: string,
    @Param('ideaId') ideaId: string,
    @Req() req: Request
  ): Promise<Vote[]> {
    const userId = (req as any).user?.user?.id;
    return this.ideasService.getIdeaVotes(ideaId, userId);
  }
}