import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { Request } from 'express';

import { ExpensesService } from './expenses.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { Expense, Settlement, BudgetSummary, DebtCalculation } from '../../interfaces';
import { ApiResponse } from '../../common/decorators/api-response.decorator';

interface CreateExpenseDto {
  title: string;
  description?: string;
  amount: number;
  currency?: string;
  category?: string;
  date: string;
  paid_by: string;
  receipt_url?: string;
  split_type?: 'equal' | 'unequal' | 'percentage';
}

interface UpdateExpenseDto {
  title?: string;
  description?: string;
  amount?: number;
  currency?: string;
  category?: string;
  date?: string;
  receipt_url?: string;
  split_type?: 'equal' | 'unequal' | 'percentage';
}

interface CreateSettlementDto {
  payer_id: string;
  payee_id: string;
  amount: number;
  currency?: string;
  method?: string;
  notes?: string;
}

interface UpdateSettlementDto {
  status?: 'pending' | 'completed' | 'cancelled';
  method?: string;
  notes?: string;
}

@ApiTags('Expenses')
@Controller('trips/:tripId/expenses')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all expenses for a trip' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiResponse.Ok('Expense[]')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getTripExpenses(
    @Param('tripId') tripId: string,
    @Req() req: Request
  ): Promise<Expense[]> {
    const userId = (req as any).user?.user?.id;
    return this.expensesService.getTripExpenses(tripId, userId);
  }

  @Get('budget')
  @ApiOperation({ summary: 'Get budget summary for a trip' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiResponse.Ok('BudgetSummary')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getBudgetSummary(
    @Param('tripId') tripId: string,
    @Req() req: Request
  ): Promise<BudgetSummary> {
    const userId = (req as any).user?.user?.id;
    return this.expensesService.getBudgetSummary(tripId, userId);
  }

  @Get('debts')
  @ApiOperation({ summary: 'Get debt calculations for a trip' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiResponse.Ok('DebtCalculation[]')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getDebtCalculations(
    @Param('tripId') tripId: string,
    @Req() req: Request
  ): Promise<DebtCalculation[]> {
    const userId = (req as any).user?.user?.id;
    return this.expensesService.getDebtCalculations(tripId, userId);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new expense' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiResponse.Created('Expense')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async createExpense(
    @Param('tripId') tripId: string,
    @Body() createExpenseDto: CreateExpenseDto,
    @Req() req: Request
  ): Promise<Expense> {
    const userId = (req as any).user?.user?.id;
    return this.expensesService.createExpense(
      {
        ...createExpenseDto,
        trip_id: tripId,
        currency: createExpenseDto.currency || 'USD',
        split_type: createExpenseDto.split_type || 'equal',
      },
      userId
    );
  }

  @Get(':expenseId')
  @ApiOperation({ summary: 'Get expense by ID' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'expenseId', description: 'Expense ID' })
  @ApiResponse.Ok('Expense')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.Unauthorized()
  async getExpense(
    @Param('tripId') tripId: string,
    @Param('expenseId') expenseId: string,
    @Req() req: Request
  ): Promise<Expense> {
    const userId = (req as any).user?.user?.id;
    return this.expensesService.getExpenseById(expenseId, userId);
  }

  @Put(':expenseId')
  @ApiOperation({ summary: 'Update an expense' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'expenseId', description: 'Expense ID' })
  @ApiResponse.Ok('Expense')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async updateExpense(
    @Param('tripId') tripId: string,
    @Param('expenseId') expenseId: string,
    @Body() updateExpenseDto: UpdateExpenseDto,
    @Req() req: Request
  ): Promise<Expense> {
    const userId = (req as any).user?.user?.id;
    return this.expensesService.updateExpense(expenseId, updateExpenseDto, userId);
  }

  @Delete(':expenseId')
  @ApiOperation({ summary: 'Delete an expense' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'expenseId', description: 'Expense ID' })
  @ApiResponse.Ok({ description: 'Expense deleted successfully' })
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async deleteExpense(
    @Param('tripId') tripId: string,
    @Param('expenseId') expenseId: string,
    @Req() req: Request
  ): Promise<void> {
    const userId = (req as any).user?.user?.id;
    return this.expensesService.deleteExpense(expenseId, userId);
  }
}

@ApiTags('Settlements')
@Controller('trips/:tripId/settlements')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class SettlementsController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new settlement' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiResponse.Created('Settlement')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async createSettlement(
    @Param('tripId') tripId: string,
    @Body() createSettlementDto: CreateSettlementDto,
    @Req() req: Request
  ): Promise<Settlement> {
    const userId = (req as any).user?.user?.id;
    return this.expensesService.createSettlement(
      {
        ...createSettlementDto,
        trip_id: tripId,
        currency: createSettlementDto.currency || 'USD',
        status: 'pending',
      },
      userId
    );
  }

  @Put(':settlementId')
  @ApiOperation({ summary: 'Update a settlement' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'settlementId', description: 'Settlement ID' })
  @ApiResponse.Ok('Settlement')
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async updateSettlement(
    @Param('tripId') tripId: string,
    @Param('settlementId') settlementId: string,
    @Body() updateSettlementDto: UpdateSettlementDto,
    @Req() req: Request
  ): Promise<Settlement> {
    const userId = (req as any).user?.user?.id;
    return this.expensesService.updateSettlement(settlementId, updateSettlementDto, userId);
  }

  @Delete(':settlementId')
  @ApiOperation({ summary: 'Delete a settlement' })
  @ApiParam({ name: 'tripId', description: 'Trip ID' })
  @ApiParam({ name: 'settlementId', description: 'Settlement ID' })
  @ApiResponse.Ok({ description: 'Settlement deleted successfully' })
  @ApiResponse.NotFound()
  @ApiResponse.Forbidden()
  @ApiResponse.BadRequest()
  @ApiResponse.Unauthorized()
  async deleteSettlement(
    @Param('tripId') tripId: string,
    @Param('settlementId') settlementId: string,
    @Req() req: Request
  ): Promise<void> {
    const userId = (req as any).user?.user?.id;
    return this.expensesService.deleteSettlement(settlementId, userId);
  }
}