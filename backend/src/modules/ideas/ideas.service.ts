import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { DatabaseService } from '../../config/database.service';
import { Idea, Vote } from '../../interfaces';

@Injectable()
export class IdeasService {
  constructor(private readonly databaseService: DatabaseService) {}

  async getTripIdeas(tripId: string, userId: string): Promise<Idea[]> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    const ideas = await this.databaseService.getTripIdeas(tripId);

    // Calculate vote counts for each idea
    const ideasWithVotes = await Promise.all(
      ideas.map(async (idea) => {
        const votes = await this.databaseService.getVotesForIdea(idea.id);
        const upvotes = votes.filter(v => v.vote_type === 'up').length;
        const downvotes = votes.filter(v => v.vote_type === 'down').length;
        const userVote = votes.find(v => v.user_id === userId);

        return {
          ...idea,
          upvotes,
          downvotes,
          score: upvotes - downvotes,
          userVote: userVote?.vote_type || null,
        };
      })
    );

    return ideasWithVotes;
  }

  async getIdeaById(ideaId: string, userId: string): Promise<Idea> {
    const idea = await this.databaseService.getClient()
      .from('ideas')
      .select(`
        *,
        profiles:created_by (
          id,
          username,
          full_name,
          avatar_url
        )
      `)
      .eq('id', ideaId)
      .single();

    if (!idea.data) {
      throw new NotFoundException('Idea not found');
    }

    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(idea.data.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Get votes for this idea
    const votes = await this.databaseService.getVotesForIdea(ideaId);
    const upvotes = votes.filter(v => v.vote_type === 'up').length;
    const downvotes = votes.filter(v => v.vote_type === 'down').length;
    const userVote = votes.find(v => v.user_id === userId);

    return {
      ...idea.data,
      upvotes,
      downvotes,
      score: upvotes - downvotes,
      userVote: userVote?.vote_type || null,
    } as Idea;
  }

  async createIdea(ideaData: Omit<Idea, 'id' | 'created_at' | 'updated_at'>, userId: string): Promise<Idea> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(ideaData.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    const idea = await this.databaseService.createIdea({
      ...ideaData,
      created_by: userId,
    });

    if (!idea) {
      throw new BadRequestException('Failed to create idea');
    }

    // Get the full idea with profile information
    const fullIdea = await this.databaseService.getClient()
      .from('ideas')
      .select(`
        *,
        profiles:created_by (
          id,
          username,
          full_name,
          avatar_url
        )
      `)
      .eq('id', idea.id)
      .single();

    return {
      ...fullIdea.data,
      upvotes: 0,
      downvotes: 0,
      score: 0,
      userVote: null,
    } as Idea;
  }

  async updateIdea(ideaId: string, updates: Partial<Idea>, userId: string): Promise<Idea> {
    // First, get the idea to check ownership
    const idea = await this.databaseService.getClient()
      .from('ideas')
      .select('created_by, trip_id')
      .eq('id', ideaId)
      .single();

    if (!idea.data) {
      throw new NotFoundException('Idea not found');
    }

    // Check if user is the creator of the idea
    if (idea.data.created_by !== userId) {
      throw new ForbiddenException('Access denied: You can only edit your own ideas');
    }

    const updatedIdea = await this.databaseService.updateIdea(ideaId, updates);

    if (!updatedIdea) {
      throw new BadRequestException('Failed to update idea');
    }

    // Get the full idea with profile information and votes
    const fullIdea = await this.databaseService.getClient()
      .from('ideas')
      .select(`
        *,
        profiles:created_by (
          id,
          username,
          full_name,
          avatar_url
        )
      `)
      .eq('id', updatedIdea.id)
      .single();

    // Get votes for this idea
    const votes = await this.databaseService.getVotesForIdea(ideaId);
    const upvotes = votes.filter(v => v.vote_type === 'up').length;
    const downvotes = votes.filter(v => v.vote_type === 'down').length;
    const userVote = votes.find(v => v.user_id === userId);

    return {
      ...fullIdea.data,
      upvotes,
      downvotes,
      score: upvotes - downvotes,
      userVote: userVote?.vote_type || null,
    } as Idea;
  }

  async deleteIdea(ideaId: string, userId: string): Promise<void> {
    // First, get the idea to check ownership
    const idea = await this.databaseService.getClient()
      .from('ideas')
      .select('created_by')
      .eq('id', ideaId)
      .single();

    if (!idea.data) {
      throw new NotFoundException('Idea not found');
    }

    // Check if user is the creator of the idea
    if (idea.data.created_by !== userId) {
      throw new ForbiddenException('Access denied: You can only delete your own ideas');
    }

    const success = await this.databaseService.deleteIdea(ideaId);

    if (!success) {
      throw new BadRequestException('Failed to delete idea');
    }
  }

  async voteOnIdea(ideaId: string, voteType: 'up' | 'down', userId: string): Promise<{ idea: Idea; vote: Vote }> {
    // Check if user is a member of the trip
    const idea = await this.databaseService.getClient()
      .from('ideas')
      .select('trip_id')
      .eq('id', ideaId)
      .single();

    if (!idea.data) {
      throw new NotFoundException('Idea not found');
    }

    const isMember = await this.checkTripMembership(idea.data.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Check if user has already voted
    const existingVote = await this.databaseService.getClient()
      .from('votes')
      .select('*')
      .eq('idea_id', ideaId)
      .eq('user_id', userId)
      .single();

    let vote: Vote;

    if (existingVote.data) {
      // Update existing vote
      if (existingVote.data.vote_type === voteType) {
        // Remove vote if same type
        await this.databaseService.removeVote(existingVote.data.id);
        vote = { ...existingVote.data, vote_type: null as any };
      } else {
        // Change vote type
        vote = await this.databaseService.updateVote(existingVote.data.id, voteType);
      }
    } else {
      // Create new vote
      vote = await this.databaseService.createVote({
        idea_id: ideaId,
        user_id: userId,
        vote_type: voteType,
      });
    }

    // Get updated idea with vote counts
    const updatedIdea = await this.getIdeaById(ideaId, userId);

    return { idea: updatedIdea, vote };
  }

  async getIdeaVotes(ideaId: string, userId: string): Promise<Vote[]> {
    // Check if user is a member of the trip
    const idea = await this.databaseService.getClient()
      .from('ideas')
      .select('trip_id')
      .eq('id', ideaId)
      .single();

    if (!idea.data) {
      throw new NotFoundException('Idea not found');
    }

    const isMember = await this.checkTripMembership(idea.data.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    const votes = await this.databaseService.getVotesForIdea(ideaId);

    // Get user profiles for each vote
    const votesWithProfiles = await Promise.all(
      votes.map(async (vote) => {
        const profile = await this.databaseService.getProfile(vote.user_id);
        return {
          ...vote,
          profiles: profile,
        };
      })
    );

    return votesWithProfiles;
  }

  async getTopIdeas(tripId: string, userId: string, limit = 10): Promise<Idea[]> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    const ideas = await this.databaseService.getTripIdeas(tripId);

    // Calculate vote counts and sort by score
    const ideasWithVotes = await Promise.all(
      ideas.map(async (idea) => {
        const votes = await this.databaseService.getVotesForIdea(idea.id);
        const upvotes = votes.filter(v => v.vote_type === 'up').length;
        const downvotes = votes.filter(v => v.vote_type === 'down').length;
        const userVote = votes.find(v => v.user_id === userId);

        return {
          ...idea,
          upvotes,
          downvotes,
          score: upvotes - downvotes,
          userVote: userVote?.vote_type || null,
        };
      })
    );

    // Sort by score (highest first) and limit
    return ideasWithVotes
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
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
}