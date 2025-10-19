import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { DatabaseService } from '../../config/database.service';
import { Expense, ExpenseSplit, Settlement, BudgetSummary, DebtCalculation } from '../../interfaces';

@Injectable()
export class ExpensesService {
  constructor(private readonly databaseService: DatabaseService) {}

  async getTripExpenses(tripId: string, userId: string): Promise<Expense[]> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    return this.databaseService.getTripExpenses(tripId);
  }

  async getExpenseById(expenseId: string, userId: string): Promise<Expense> {
    const expense = await this.databaseService.getClient()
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
      .eq('id', expenseId)
      .single();

    if (!expense.data) {
      throw new NotFoundException('Expense not found');
    }

    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(expense.data.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    return expense.data;
  }

  async createExpense(expenseData: Omit<Expense, 'id' | 'created_at' | 'updated_at'>, userId: string): Promise<Expense> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(expenseData.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Verify the paid_by user is a member of the trip
    const paidByMember = await this.databaseService.getClient()
      .from('trip_members')
      .select('id')
      .eq('trip_id', expenseData.trip_id)
      .eq('user_id', expenseData.paid_by)
      .single();

    if (!paidByMember.data) {
      throw new BadRequestException('The person who paid must be a member of the trip');
    }

    const expense = await this.databaseService.createExpense(expenseData);

    if (!expense) {
      throw new BadRequestException('Failed to create expense');
    }

    // Create expense splits based on split type
    await this.createExpenseSplits(expense.id, expenseData);

    // Get the full expense with splits and profile information
    return this.getExpenseById(expense.id, userId);
  }

  async updateExpense(expenseId: string, updates: Partial<Expense>, userId: string): Promise<Expense> {
    // First, get the expense to check ownership
    const expense = await this.databaseService.getClient()
      .from('expenses')
      .select('paid_by, trip_id, split_type')
      .eq('id', expenseId)
      .single();

    if (!expense.data) {
      throw new NotFoundException('Expense not found');
    }

    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(expense.data.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Allow update if user paid for the expense or is a trip organizer
    const isOrganizer = await this.checkTripRole(expense.data.trip_id, userId, 'organizer');
    if (expense.data.paid_by !== userId && !isOrganizer) {
      throw new ForbiddenException('Access denied: You can only edit expenses you paid for or if you are an organizer');
    }

    const updatedExpense = await this.databaseService.updateExpense(expenseId, updates);

    if (!updatedExpense) {
      throw new BadRequestException('Failed to update expense');
    }

    // If amount or split_type changed, recalculate splits
    if (updates.amount !== undefined || updates.split_type !== undefined) {
      // Remove existing splits
      await this.databaseService.getClient()
        .from('expense_splits')
        .delete()
        .eq('expense_id', expenseId);

      // Recreate splits with new data
      await this.createExpenseSplits(expenseId, updatedExpense);
    }

    // Get the full expense with splits and profile information
    return this.getExpenseById(expenseId, userId);
  }

  async deleteExpense(expenseId: string, userId: string): Promise<void> {
    // First, get the expense to check ownership
    const expense = await this.databaseService.getClient()
      .from('expenses')
      .select('paid_by, trip_id')
      .eq('id', expenseId)
      .single();

    if (!expense.data) {
      throw new NotFoundException('Expense not found');
    }

    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(expense.data.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Allow delete if user paid for the expense or is a trip organizer
    const isOrganizer = await this.checkTripRole(expense.data.trip_id, userId, 'organizer');
    if (expense.data.paid_by !== userId && !isOrganizer) {
      throw new ForbiddenException('Access denied: You can only delete expenses you paid for or if you are an organizer');
    }

    const success = await this.databaseService.deleteExpense(expenseId);

    if (!success) {
      throw new BadRequestException('Failed to delete expense');
    }
  }

  async getBudgetSummary(tripId: string, userId: string): Promise<BudgetSummary> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Get trip details
    const trip = await this.databaseService.getTripById(tripId);
    if (!trip) {
      throw new NotFoundException('Trip not found');
    }

    // Get all expenses for the trip
    const expenses = await this.databaseService.getTripExpenses(tripId);

    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const remainingBudget = trip.budget - totalExpenses;

    // Calculate expenses by category
    const expensesByCategory: { [key: string]: number } = {};
    expenses.forEach(expense => {
      const category = expense.category || 'Other';
      expensesByCategory[category] = (expensesByCategory[category] || 0) + expense.amount;
    });

    const categoryBreakdown = Object.entries(expensesByCategory).map(([category, amount]) => ({
      category,
      amount,
      percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
    }));

    // Sort by amount descending
    categoryBreakdown.sort((a, b) => b.amount - a.amount);

    // Get recent expenses (last 10)
    const recentExpenses = expenses
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 10);

    return {
      totalBudget: trip.budget,
      totalExpenses,
      remainingBudget,
      expensesByCategory: categoryBreakdown,
      recentExpenses,
    };
  }

  async getDebtCalculations(tripId: string, userId: string): Promise<DebtCalculation[]> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(tripId, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Get all trip members
    const members = await this.databaseService.getTripMembers(tripId);

    // Get all expenses with splits
    const expenses = await this.databaseService.getTripExpenses(tripId);

    // Calculate who owes whom
    const balances: { [userId: string]: number } = {};

    // Initialize balances
    members.forEach(member => {
      balances[member.user_id] = 0;
    });

    // Process each expense
    expenses.forEach(expense => {
      if (!expense.expense_splits) return;

      // Add the amount paid to the payer's balance
      balances[expense.paid_by] += expense.amount;

      // Subtract each person's share from their balance
      expense.expense_splits.forEach(split => {
        if (split.amount) {
          balances[split.user_id] -= split.amount;
        } else if (split.percentage) {
          const shareAmount = (expense.amount * split.percentage) / 100;
          balances[split.user_id] -= shareAmount;
        }
      });
    });

    // Create debt calculations for each member
    const debtCalculations: DebtCalculation[] = members.map(member => {
      const owes: { toUserId: string; amount: number }[] = [];
      const isOwed: { fromUserId: string; amount: number }[] = [];
      let netBalance = balances[member.user_id] || 0;

      // Find who this person owes and who owes them
      members.forEach(otherMember => {
        if (member.user_id !== otherMember.user_id) {
          const otherBalance = balances[otherMember.user_id] || 0;

          if (netBalance < 0 && otherBalance > 0) {
            // This person owes money to the other person
            const amount = Math.min(Math.abs(netBalance), otherBalance);
            owes.push({ toUserId: otherMember.user_id, amount });
            netBalance += amount;
          } else if (netBalance > 0 && otherBalance < 0) {
            // The other person owes money to this person
            const amount = Math.min(netBalance, Math.abs(otherBalance));
            isOwed.push({ fromUserId: otherMember.user_id, amount });
            netBalance -= amount;
          }
        }
      });

      return {
        userId: member.user_id,
        owes,
        isOwed,
        netBalance: balances[member.user_id] || 0,
      };
    });

    return debtCalculations;
  }

  async createSettlement(settlementData: Omit<Settlement, 'id' | 'created_at'>, userId: string): Promise<Settlement> {
    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(settlementData.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Only the payer can create settlements
    if (settlementData.payer_id !== userId) {
      throw new ForbiddenException('Access denied: Only the payer can create settlements');
    }

    // Verify both payer and payee are members of the trip
    const [payerMember, payeeMember] = await Promise.all([
      this.databaseService.getClient()
        .from('trip_members')
        .select('id')
        .eq('trip_id', settlementData.trip_id)
        .eq('user_id', settlementData.payer_id)
        .single(),
      this.databaseService.getClient()
        .from('trip_members')
        .select('id')
        .eq('trip_id', settlementData.trip_id)
        .eq('user_id', settlementData.payee_id)
        .single(),
    ]);

    if (!payerMember.data || !payeeMember.data) {
      throw new BadRequestException('Both payer and payee must be members of the trip');
    }

    const settlement = await this.databaseService.createSettlement(settlementData);

    if (!settlement) {
      throw new BadRequestException('Failed to create settlement');
    }

    return settlement;
  }

  async updateSettlement(settlementId: string, updates: Partial<Settlement>, userId: string): Promise<Settlement> {
    // First, get the settlement to check permissions
    const settlement = await this.databaseService.getClient()
      .from('settlements')
      .select('payer_id, payee_id, trip_id')
      .eq('id', settlementId)
      .single();

    if (!settlement.data) {
      throw new NotFoundException('Settlement not found');
    }

    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(settlement.data.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Allow update if user is payer, payee, or trip organizer
    const isOrganizer = await this.checkTripRole(settlement.data.trip_id, userId, 'organizer');
    if (settlement.data.payer_id !== userId && settlement.data.payee_id !== userId && !isOrganizer) {
      throw new ForbiddenException('Access denied: You can only update settlements you are involved in or if you are an organizer');
    }

    const updatedSettlement = await this.databaseService.updateSettlement(settlementId, updates);

    if (!updatedSettlement) {
      throw new BadRequestException('Failed to update settlement');
    }

    return updatedSettlement;
  }

  async deleteSettlement(settlementId: string, userId: string): Promise<void> {
    // First, get the settlement to check permissions
    const settlement = await this.databaseService.getClient()
      .from('settlements')
      .select('payer_id, payee_id, trip_id')
      .eq('id', settlementId)
      .single();

    if (!settlement.data) {
      throw new NotFoundException('Settlement not found');
    }

    // Check if user is a member of the trip
    const isMember = await this.checkTripMembership(settlement.data.trip_id, userId);
    if (!isMember) {
      throw new ForbiddenException('Access denied: You are not a member of this trip');
    }

    // Allow delete if user is payer or trip organizer
    const isOrganizer = await this.checkTripRole(settlement.data.trip_id, userId, 'organizer');
    if (settlement.data.payer_id !== userId && !isOrganizer) {
      throw new ForbiddenException('Access denied: You can only delete settlements you created or if you are an organizer');
    }

    const success = await this.databaseService.deleteSettlement(settlementId);

    if (!success) {
      throw new BadRequestException('Failed to delete settlement');
    }
  }

  private async createExpenseSplits(expenseId: string, expense: Expense): Promise<void> {
    // Get trip members
    const members = await this.databaseService.getTripMembers(expense.trip_id);

    if (expense.split_type === 'equal') {
      // Split equally among all members
      const amountPerPerson = expense.amount / members.length;

      for (const member of members) {
        await this.databaseService.createExpenseSplit({
          expense_id: expenseId,
          user_id: member.user_id,
          amount: amountPerPerson,
          percentage: null,
        });
      }
    } else if (expense.split_type === 'percentage' || expense.split_type === 'unequal') {
      // For unequal splits, we'll need to handle this differently
      // For now, create a split for the payer only
      await this.databaseService.createExpenseSplit({
        expense_id: expenseId,
        user_id: expense.paid_by,
        amount: expense.amount,
        percentage: null,
      });
    }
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