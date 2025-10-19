import { Controller, Post, Body, Get, UseGuards, Req, Headers } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiHeader } from '@nestjs/swagger';
import { Request } from 'express';

import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { SupabaseAuthGuard } from './guards/supabase-auth.guard';
import { AuthTokens, User, Profile } from '../interfaces';
import { ApiResponse } from '../common/decorators/api-response.decorator';

interface SignInDto {
  email: string;
  password: string;
}

interface SignUpDto {
  email: string;
  password: string;
  username?: string;
  full_name?: string;
}

interface ResetPasswordDto {
  email: string;
}

interface UpdatePasswordDto {
  new_password: string;
}

interface UpdateEmailDto {
  new_email: string;
}

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signin')
  @ApiOperation({ summary: 'Sign in with email and password' })
  @ApiResponse({ status: 200, description: 'Authentication successful', type: 'object' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async signIn(@Body() signInDto: SignInDto): Promise<{ user: User; tokens: AuthTokens }> {
    return this.authService.signIn(signInDto.email, signInDto.password);
  }

  @Post('signup')
  @ApiOperation({ summary: 'Sign up with email and password' })
  @ApiResponse({ status: 201, description: 'Registration successful', type: 'object' })
  @ApiResponse({ status: 400, description: 'Registration failed' })
  async signUp(@Body() signUpDto: SignUpDto): Promise<{ user: User; tokens: AuthTokens }> {
    return this.authService.signUp(
      signUpDto.email,
      signUpDto.password,
      {
        username: signUpDto.username,
        full_name: signUpDto.full_name,
      }
    );
  }

  @Post('signout')
  @ApiOperation({ summary: 'Sign out current user' })
  @ApiBearerAuth()
  @ApiResponse({ status: 200, description: 'Sign out successful' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async signOut(@Headers('authorization') authHeader: string): Promise<void> {
    if (!authHeader?.startsWith('Bearer ')) {
      throw new Error('Invalid authorization header');
    }
    const token = authHeader.substring(7);
    await this.authService.signOut(token);
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Refresh access token' })
  @ApiResponse({ status: 200, description: 'Token refreshed successfully', type: 'object' })
  @ApiResponse({ status: 401, description: 'Invalid refresh token' })
  async refreshToken(@Body('refresh_token') refreshToken: string): Promise<AuthTokens> {
    if (!refreshToken) {
      throw new Error('Refresh token is required');
    }
    return this.authService.refreshToken(refreshToken);
  }

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiBearerAuth()
  @ApiResponse({ status: 200, description: 'User profile retrieved successfully', type: 'object' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @UseGuards(JwtAuthGuard)
  async getCurrentUser(@Req() req: Request): Promise<{ user: User; profile: Profile }> {
    const token = (req as any).token;
    return this.authService.getCurrentUser(token);
  }

  @Post('reset-password')
  @ApiOperation({ summary: 'Send password reset email' })
  @ApiResponse({ status: 200, description: 'Password reset email sent' })
  @ApiResponse({ status: 400, description: 'Invalid email address' })
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto): Promise<void> {
    await this.authService.resetPassword(resetPasswordDto.email);
  }

  @Post('update-password')
  @ApiOperation({ summary: 'Update user password' })
  @ApiBearerAuth()
  @ApiResponse({ status: 200, description: 'Password updated successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @UseGuards(JwtAuthGuard)
  async updatePassword(
    @Req() req: Request,
    @Body() updatePasswordDto: UpdatePasswordDto
  ): Promise<void> {
    const token = (req as any).token;
    await this.authService.updatePassword(token, updatePasswordDto.new_password);
  }

  @Post('update-email')
  @ApiOperation({ summary: 'Update user email' })
  @ApiBearerAuth()
  @ApiResponse({ status: 200, description: 'Email updated successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @UseGuards(JwtAuthGuard)
  async updateEmail(
    @Req() req: Request,
    @Body() updateEmailDto: UpdateEmailDto
  ): Promise<void> {
    const token = (req as any).token;
    await this.authService.updateEmail(token, updateEmailDto.new_email);
  }

  @Get('verify')
  @ApiOperation({ summary: 'Verify Supabase token' })
  @ApiHeader({ name: 'apikey', description: 'Supabase API key' })
  @ApiResponse({ status: 200, description: 'Token valid', type: 'object' })
  @ApiResponse({ status: 401, description: 'Invalid token' })
  @UseGuards(SupabaseAuthGuard)
  async verifyToken(@Req() req: Request): Promise<{ user: User; profile: Profile }> {
    const token = (req as any).token;
    return this.authService.getCurrentUser(token);
  }
}