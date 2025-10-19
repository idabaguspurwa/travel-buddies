# Expense Management System

## Overview

The Expense Management system provides transparent tracking of all trip-related costs, making it easy for group members to see who paid for what, how expenses are split, and what the current balance is between members. This eliminates the awkward money conversations that often plague group trips.

## Mobile Layout (375px × 812px baseline)

### Header Section
```
┌─────────────────────────────────┐
│ [← Back] 💸 Expenses   [Summary]│
│ Total: Rp 1,200,000 • 8 items   │
├─────────────────────────────────┤
```

### Quick Stats Bar
```
┌─────────────────────────────────┐
│ 💰 Budget Used: 40% of Rp 3M    │
│ ┌─────────────────────────────┐ │
│ │████████░░░░░░░░░░░░░░░░░░░░│ │
│ └─────────────────────────────┘ │
│                                 │
│ 👥 Your Balance: +Rp 150,000    │
│ (You've paid less than share)   │
└─────────────────────────────────┘
```

### Expense List
```
┌─────────────────────────────────┐
│ Today • 3 expenses • Rp 450k    │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🏨 Villa Booking           │ │
│ │ by Budi • 2 hours ago      │ │
│ │                             │ │
│ │ Rp 800,000 total           │ │
│ │ Split by 3 = Rp 266,667    │ │
│ │                             │ │
│ │ 👤 Budi paid Rp 800,000    │ │
│ │                             │ │
│ │ Status: ✅ Settled          │ │
│ │                             │ │
│ │ [📝 Edit] [🧾 Receipt]     │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🍜 Beach Lunch             │ │
│ │ by Citra • 5 hours ago     │ │
│ │                             │ │
│ │ Rp 450,000 total           │ │
│ │ Split by 3 = Rp 150,000    │ │
│ │                             │ │
│ │ 👤 Citra paid Rp 450,000   │ │
│ │                             │ │
│ │ Status: ⏳ Owes Rp 150,000  │ │
│ │                             │ │
│ │ [💸 Settle] [📝 Edit]      │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🚗 Airport Transfer        │ │
│ │ by Rudi • Yesterday        │ │
│ │                             │ │
│ │ Rp 300,000 total           │ │
│ │ Split by 3 = Rp 100,000    │ │
│ │                             │ │
│ │ 👤 Rudi paid Rp 300,000    │ │
│ │                             │ │
│ │ Status: ⏳ Owes Rp 100,000  │ │
│ │                             │ │
│ │ [💸 Settle] [📝 Edit]      │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

### Floating Action Button
```
┌─────────────────────────────────┐
│                                 │
│                     [➕ Add]   │
│                      Expense   │
└─────────────────────────────────┘
```

## Component Specifications

### Expense Card Component

#### Card Structure
```css
.expense-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border-left: 4px solid var(--category-color);
  transition: all 0.3s ease;
}

.expense-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.expense-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 12px;
}

.expense-title {
  font-weight: 600;
  font-size: 16px;
  color: var(--gray-800);
  display: flex;
  align-items: center;
  gap: 8px;
}

.expense-meta {
  font-size: 12px;
  color: var(--gray-500);
  margin-top: 2px;
}
```

#### Split Type Indicators
```css
.split-equal {
  background: var(--success-50);
  color: var(--success-600);
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
}

.split-uneven {
  background: var(--warning-50);
  color: var(--warning-600);
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
}

.split-custom {
  background: var(--info-50);
  color: var(--info-600);
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
}
```

#### Payment Status
```css
.payment-status {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

.status-settled {
  background: var(--success-100);
  color: var(--success-700);
}

.status-pending {
  background: var(--warning-100);
  color: var(--warning-700);
}

.status-overdue {
  background: var(--danger-100);
  color: var(--danger-700);
}
```

### Add Expense Modal

#### Modal Layout
```
┌─────────────────────────────────┐
│ [×] Add Expense                 │
├─────────────────────────────────┤
│ 💸 Expense Details              │
│                                 │
│ 📝 What did you pay for?        │
│ ┌─────────────────────────────┐ │
│ │ Beach club entrance fee...  │ │
│ └─────────────────────────────┘ │
│                                 │
│ 🏷️ Category                     │
│ ◉ Activities ○ Food ○ Transport│
│ ○ Accommodation ○ Other        │
│                                 │
│ 💵 Total Amount                 │
│ ┌─────────────────────────────┐ │
│ │ Rp 450,000                 │ │
│ └─────────────────────────────┘ │
│                                 │
│ 👤 Who paid?                   │
│ ◉ Me (Budi) ○ Citra ○ Rudi     │
│                                 │
│ 🔄 Split with                   │
│ ☑️ Budi    ☑️ Citra    ☑️ Rudi  │
│                                 │
│ 💰 Split Type                   │
│ ○ Equally                       │
│ ○ Unequally                    │
│ ○ By percentages               │
│                                 │
│ 📷 Add Receipt (Optional)       │
│ ┌─────────────────────────────┐ │
│ │      📷 + Add Receipt       │ │
│ └─────────────────────────────┘ │
│                                 │
│ 📝 Notes (Optional)             │
│ ┌─────────────────────────────┐ │
│ │ Entrance for Potato Head... │ │
│ └─────────────────────────────┘ │
│                                 │
│               [Add Expense]     │
└─────────────────────────────────┘
```

#### Unequal Split Interface
```css
.unequal-split {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.member-split-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--gray-50);
  border-radius: 8px;
}

.member-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.member-name {
  flex: 1;
  font-weight: 500;
}

.member-amount {
  width: 100px;
  padding: 6px 8px;
  border: 1px solid var(--gray-300);
  border-radius: 6px;
  text-align: right;
  font-weight: 500;
}

.split-totals {
  margin-top: 12px;
  padding: 12px;
  background: var(--primary-50);
  border-radius: 8px;
  text-align: right;
}
```

### Balance Summary Modal

#### Balance Overview
```
┌─────────────────────────────────┐
│ [×] Balance Summary             │
├─────────────────────────────────┤
│ 💰 Who owes who                 │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 💳 Citra owes you           │ │
│ │ Rp 150,000                  │ │
│ │                             │ │
│ │ [💸 Remind] [✅ Mark Settled]│ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 💳 You owe Rudi             │ │
│ │ Rp 100,000                  │ │
│ │                             │ │
│ │ [💸 Pay Now]               │ │
│ └─────────────────────────────┘ │
│                                 │
│ 📊 Summary                      │
│ • You paid: Rp 800,000         │
│ • Your share: Rp 650,000       │
│ • You're owed: Rp 150,000      │
│                                 │
│ 💡 Smart Settlement             │
│ Citra pays you Rp 150,000       │
│ (Most efficient way to settle)  │
└─────────────────────────────────┘
```

## Interactive Features

### Smart Settlement Calculator
```javascript
const SettlementCalculator = {
  calculate: (expenses) => {
    const balances = {};

    // Calculate each person's total paid and owed
    expenses.forEach(expense => {
      const payer = expense.paidBy;
      const splitAmount = expense.amount / expense.splitWith.length;

      // Initialize if not exists
      if (!balances[payer]) balances[payer] = { paid: 0, owes: 0 };

      // Add to paid amount
      balances[payer].paid += expense.amount;

      // Add to what each person owes
      expense.splitWith.forEach(person => {
        if (!balances[person]) balances[person] = { paid: 0, owes: 0 };
        balances[person].owes += splitAmount;

        if (person !== payer) {
          balances[payer].owes += splitAmount;
        }
      });
    });

    // Calculate net balances
    const netBalances = {};
    Object.keys(balances).forEach(person => {
      netBalances[person] = balances[payer].paid - balances[payer].owes;
    });

    return this.minimizeTransactions(netBalances);
  },

  minimizeTransactions: (balances) => {
    const debtors = [];
    const creditors = [];

    Object.entries(balances).forEach(([person, balance]) => {
      if (balance > 0) creditors.push({ person, amount: balance });
      else if (balance < 0) debtors.push({ person, amount: -balance });
    });

    const settlements = [];
    let i = 0, j = 0;

    while (i < debtors.length && j < creditors.length) {
      const debtor = debtors[i];
      const creditor = creditors[j];
      const amount = Math.min(debtor.amount, creditor.amount);

      settlements.push({
        from: debtor.person,
        to: creditor.person,
        amount: amount
      });

      debtor.amount -= amount;
      creditor.amount -= amount;

      if (debtor.amount === 0) i++;
      if (creditor.amount === 0) j++;
    }

    return settlements;
  }
};
```

### Receipt Image Upload
```javascript
const ReceiptUpload = {
  handleFileSelect: (file) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        // Preview image
        showReceiptPreview(e.target.result);

        // Optional: OCR for expense details
        if (file.size < 5000000) { // 5MB limit
          processReceiptOCR(e.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  },

  processReceiptOCR: (imageData) => {
    // Call OCR API to extract amount, merchant, date
    // Auto-fill expense form with extracted data
  }
};
```

### Real-time Balance Updates
```javascript
// Animate balance changes when expense added
const updateBalances = (newExpense) => {
  const balanceElements = document.querySelectorAll('.balance-amount');

  balanceElements.forEach(element => {
    const currentValue = parseFloat(element.dataset.balance);
    const newValue = calculateNewBalance(currentValue, newExpense);

    gsap.to(element, {
      textContent: formatCurrency(newValue),
      duration: 0.8,
      ease: "power2.out",
      snap: { textContent: 1000 },
      onUpdate: function() {
        updateBalanceColor(element, this.targets()[0].textContent);
      }
    });
  });
};
```

## Advanced Features

### Recurring Expenses
```javascript
const RecurringExpense = {
  setup: (baseExpense, schedule) => {
    return {
      ...baseExpense,
      recurring: {
        frequency: schedule.frequency, // daily, weekly, monthly
        interval: schedule.interval,
        endDate: schedule.endDate,
        occurrences: schedule.occurrences
      }
    };
  },

  generateOccurrences: (recurringExpense) => {
    const occurrences = [];
    const startDate = new Date(recurringExpense.date);
    const { frequency, interval, endDate, occurrences: maxOccurrences } = recurringExpense.recurring;

    let currentDate = new Date(startDate);
    let count = 0;

    while ((!endDate || currentDate <= endDate) &&
           (!maxOccurrences || count < maxOccurrences)) {

      occurrences.push({
        ...recurringExpense,
        date: new Date(currentDate),
        id: `${recurringExpense.id}-${count}`
      });

      // Move to next occurrence
      switch (frequency) {
        case 'daily':
          currentDate.setDate(currentDate.getDate() + interval);
          break;
        case 'weekly':
          currentDate.setDate(currentDate.getDate() + (7 * interval));
          break;
        case 'monthly':
          currentDate.setMonth(currentDate.getMonth() + interval);
          break;
      }

      count++;
    }

    return occurrences;
  }
};
```

### Expense Categories & Budgeting
```css
.category-progress {
  margin-top: 8px;
}

.category-bar {
  height: 6px;
  background: var(--gray-200);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 4px;
}

.category-fill {
  height: 100%;
  transition: width 0.5s ease;
  border-radius: 3px;
}

.category-over-budget {
  background: var(--danger-500);
}

.category-warning {
  background: var(--warning-500);
}

.category-good {
  background: var(--success-500);
}
```

## Responsive Design

### Mobile (320px - 768px)
- **Layout**: Single column scrollable list
- **Cards**: Full width with touch targets
- **Modals**: Full-screen overlays
- **Actions**: Bottom sheets for secondary actions

### Tablet (768px+)
- **Layout**: Two-column with summary sidebar
- **Cards**: Larger with more detailed information
- **Charts**: Budget category breakdowns
- **Keyboard**: Enhanced keyboard support

### Desktop (1024px+)
- **Layout**: Dashboard with multiple widgets
- **Tables**: Sortable expense tables
- **Export**: CSV/PDF export functionality
- **Advanced**: Bulk editing, reporting

## Animation Specifications

### Expense Card Animation
```javascript
// Animate new expense addition
const animateNewExpense = (expenseElement) => {
  gsap.from(expenseElement, {
    y: 50,
    opacity: 0,
    duration: 0.5,
    ease: "back.out(1.7)",
    onComplete: () => {
      // Highlight effect
      gsap.to(expenseElement, {
        backgroundColor: "#10b98108",
        duration: 1,
        yoyo: true,
        repeat: 1
      });
    }
  });
};

// Animate expense deletion
const animateExpenseRemoval = (expenseElement) => {
  gsap.to(expenseElement, {
    x: -375,
    opacity: 0,
    duration: 0.3,
    ease: "power2.in",
    onComplete: () => expenseElement.remove()
  });
};
```

### Balance Update Animation
```javascript
// Smooth balance counter updates
const animateBalance = (element, fromValue, toValue) => {
  gsap.to({ value: fromValue }, {
    value: toValue,
    duration: 1.2,
    ease: "power2.out",
    onUpdate: function() {
      element.textContent = formatCurrency(Math.round(this.targets()[0].value));

      // Update color based on positive/negative
      if (this.targets()[0].value > 0) {
        element.style.color = 'var(--success-600)';
      } else if (this.targets()[0].value < 0) {
        element.style.color = 'var(--danger-600)';
      } else {
        element.style.color = 'var(--gray-600)';
      }
    }
  });
};
```

### Settlement Animation
```javascript
// Animate settlement flow visualization
const animateSettlementFlow = (settlements) => {
  const svg = document.querySelector('.settlement-flow');

  settlements.forEach((settlement, index) => {
    setTimeout(() => {
      // Animate payment flow
      const path = createFlowPath(settlement.from, settlement.to);
      gsap.fromTo(path,
        { strokeDasharray: "1000" },
        {
          strokeDasharray: "0",
          duration: 1,
          ease: "power2.inOut"
        }
      );
    }, index * 500);
  });
};
```

## Data Visualization

### Category Spending Chart
```javascript
const CategoryChart = {
  create: (container, data) => {
    const canvas = document.createElement('canvas');
    canvas.width = container.offsetWidth;
    canvas.height = 200;
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const total = data.reduce((sum, item) => sum + item.amount, 0);

    // Draw donut chart
    let currentAngle = -Math.PI / 2;

    data.forEach((category, index) => {
      const sliceAngle = (category.amount / total) * 2 * Math.PI;

      ctx.beginPath();
      ctx.arc(100, 100, 60, currentAngle, currentAngle + sliceAngle);
      ctx.arc(100, 100, 30, currentAngle + sliceAngle, currentAngle, true);
      ctx.closePath();
      ctx.fillStyle = category.color;
      ctx.fill();

      currentAngle += sliceAngle;
    });
  }
};
```

### Spending Trend
```javascript
const SpendingTrend = {
  render: (container, data) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 300 100');

    const maxAmount = Math.max(...data.map(d => d.amount));
    const points = data.map((item, index) => {
      const x = (index / (data.length - 1)) * 280 + 10;
      const y = 90 - (item.amount / maxAmount) * 80;
      return `${x},${y}`;
    }).join(' ');

    const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    polyline.setAttribute('points', points);
    polyline.setAttribute('fill', 'none');
    polyline.setAttribute('stroke', '#3b82f6');
    polyline.setAttribute('stroke-width', '2');

    svg.appendChild(polyline);
    container.appendChild(svg);
  }
};
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Accessible expense card -->
<article class="expense-card" aria-label="Expense: Villa booking, Rp 800,000, paid by Budi, split equally">
  <header>
    <h3>Villa Booking</h3>
    <p>Added by Budi 2 hours ago</p>
  </header>

  <section aria-label="Amount and split details">
    <p>Total: Rp 800,000</p>
    <p>Split equally between 3 people: Rp 266,667 each</p>
    <p>Budi paid the full amount</p>
  </section>

  <footer aria-label="Payment status">
    <span class="payment-status status-settled" role="status" aria-live="polite">
      ✓ Settled
    </span>
  </footer>
</article>
```

### Keyboard Navigation
- **Tab Order**: Logical progression through expenses
- **Actions**: Accessible action buttons
- **Forms**: Proper form labels and validation
- **Modals**: Focus management and escape handling

## Error Handling

### Validation Errors
- **Amount**: Valid currency format, reasonable ranges
- **Split**: Total split amounts must match expense total
- **Date**: Cannot add future expenses (unless pre-planning)
- **Categories**: Valid category selection

### Network Errors
- **Offline Mode**: Read-only view with pending changes
- **Sync Conflicts**: Resolution interface for conflicting edits
- **Failed Upload**: Retry mechanism for receipts

### Edge Cases
- **Large Expenses**: Additional confirmation for amounts > budget threshold
- **Split Disputes**: Flag and resolution process
- **Currency Issues**: Handle invalid currency inputs
- **Member Changes**: Handle expenses when members leave trip