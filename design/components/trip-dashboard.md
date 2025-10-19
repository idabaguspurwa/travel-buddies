# Trip Spaces Dashboard

## Overview

The Trip Spaces Dashboard is the central hub for each trip, providing at-a-glance financial health, member status, and quick access to all trip planning features. This is where users spend most of their time planning and tracking their group trips.

## Mobile Layout (375px × 812px baseline)

### Header Section
```
┌─────────────────────────────────┐
│ [☰] Weekend in Bali    [⚙️]    │
│ Dec 15-17, 2024 • Bali, ID      │
├─────────────────────────────────┤
```

### Budget Tracker (Hero Section)
```
┌─────────────────────────────────┐
│ 💰 Trip Budget                  │
│                                 │
│  ┌────────────────────────────┐ │
│  │ Rp 3,000,000              │ │
│  │ Total Budget               │ │
│  └────────────────────────────┘ │
│                                 │
│  ┌────────────────────────────┐ │
│  │ Rp 1,200,000               │ │
│  │ Already Spent              │ │
│  └────────────────────────────┘ │
│                                 │
│  ┌────────────────────────────┐ │
│  │ Rp 1,800,000               │ │
│  │ Remaining (60%)            │ │
│  └────────────────────────────┘ │
│                                 │
│  ┌────────────────────────────┐ │
│  │ ████████████░░░░░░░░░░░░  │ │
│  │ Progress: 40% spent       │ │
│  └────────────────────────────┘ │
│                                 │
│  ⚠️ You're on track!           │
│     60% budget remaining       │
└─────────────────────────────────┘
```

### Members Overview
```
┌─────────────────────────────────┐
│ 👥 Members (3/4 joined)         │
│                                 │
│  ┌─────┐ Budi S.      ✓ Joined │
│  │ 😊  │ Organizer               │
│  └─────┘                         │
│                                 │
│  ┌─────┐ Citra D.     ✓ Joined │
│  │ 🎉  │ Member                  │
│  └─────┘                         │
│                                 │
│  ┌─────┐ Rudi A.      ⏳ Pending│
│  │ ✈️  │ Member                  │
│  └─────┘                         │
│                                 │
│  [➕ Invite More]                │
└─────────────────────────────────┘
```

### Quick Actions Grid
```
┌─────────────────────────────────┐
│ 🚀 Quick Actions                │
│                                 │
│ ┌─────────────┐ ┌─────────────┐ │
│ │ 💡 Ideas     │ │ 📅 Itinerary│ │
│ │   8 active  │ │   5 planned │ │
│ └─────────────┘ └─────────────┘ │
│                                 │
│ ┌─────────────┐ ┌─────────────┐ │
│ │ 💸 Expenses │ │ 🤖 AI Help │ │
│ │  Rp 1.2M    │ │   Ask AI   │ │
│ └─────────────┘ └─────────────┘ │
└─────────────────────────────────┘
```

### Recent Activity Feed
```
┌─────────────────────────────────┐
│ 📋 Recent Activity               │
│                                 │
│ 2h ago • Budi added              │
│ "Villa booking - Rp 800,000"    │
│                                 │
│ 4h ago • Citra suggested         │
│ "Beach club day - Rp 150,000"    │
│                                 │
│ 6h ago • Budi created            │
│ "Day 1 Itinerary"               │
│                                 │
│ [View All Activity]              │
└─────────────────────────────────┘
```

## Component Specifications

### Budget Tracker Component

#### Visual Design
- **Background**: Gradient from primary-50 to white
- **Cards**: White background, 8px border radius, subtle shadow
- **Progress Bar**: Animated fill with color based on budget health
- **Currency Formatting**: IDR with proper thousand separators

#### Budget Health Colors
```css
.budget-excellent { /* Under 60% spent */
  --budget-color: var(--success-500);
  --progress-bg: linear-gradient(90deg, #10b981 0%, #059669 100%);
}

.budget-good { /* 60-80% spent */
  --budget-color: var(--primary-500);
  --progress-bg: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%);
}

.budget-warning { /* 80-95% spent */
  --budget-color: var(--warning-500);
  --progress-bg: linear-gradient(90deg, #f59e0b 0%, #d97706 100%);
}

.budget-danger { /* Over 95% spent */
  --budget-color: var(--danger-500);
  --progress-bg: linear-gradient(90deg, #ef4444 0%, #dc2626 100%);
}
```

#### Animated Counter
```javascript
// GSAP animation for budget numbers
const animateBudget = (current, target, element) => {
  gsap.to({ value: current }, {
    value: target,
    duration: 1.5,
    ease: "power2.out",
    onUpdate: function() {
      element.textContent = formatCurrency(Math.round(this.targets()[0].value));
    }
  });
};
```

### Member Cards Component

#### Avatar System
```css
.member-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: white;
  font-size: 18px;
}

.avatar-organizer {
  background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
}

.avatar-member {
  background: linear-gradient(135deg, var(--secondary-500), var(--secondary-600));
}

.avatar-pending {
  background: var(--gray-300);
  color: var(--gray-600);
}
```

#### Status Indicators
- **Joined**: Green checkmark with success color
- **Pending**: Clock icon with warning color
- **Declined**: X icon with danger color

### Quick Actions Grid

#### Touch-Friendly Cards
```css
.action-card {
  aspect-ratio: 1;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;
  border: 2px solid var(--gray-200);
  background: white;
}

.action-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  border-color: var(--primary-500);
}

.action-card:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.action-icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.action-count {
  font-size: 12px;
  font-weight: 600;
  color: var(--gray-600);
}
```

#### Icon Mapping
- **Ideas**: 💡 (yellow)
- **Itinerary**: 📅 (blue)
- **Expenses**: 💸 (green)
- **AI Help**: 🤖 (purple)

### Activity Feed Component

#### Timeline Design
```css
.activity-item {
  padding: 12px 0;
  border-bottom: 1px solid var(--gray-100);
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.activity-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  flex-shrink: 0;
}

.activity-expense { background: var(--danger-50); color: var(--danger-500); }
.activity-idea { background: var(--warning-50); color: var(--warning-500); }
.activity-itinerary { background: var(--primary-50); color: var(--primary-500); }
```

## Interactive Features

### Pull-to-Refresh
```javascript
// Custom pull-to-refresh implementation
const pullToRefresh = {
  threshold: 80,
  onRefresh: () => {
    gsap.to('.refresh-indicator', {
      rotation: 360,
      duration: 1,
      ease: "power2.inOut",
      onComplete: () => refreshDashboard()
    });
  }
};
```

### Budget Tap for Details
```javascript
// Tap budget card to see detailed breakdown
const budgetCard = document.querySelector('.budget-tracker');
budgetCard.addEventListener('click', () => {
  gsap.to('.budget-details', {
    y: 0,
    opacity: 1,
    duration: 0.4,
    ease: "power2.out"
  });
});
```

### Member Invite Flow
```javascript
// Quick invite from dashboard
const inviteMore = document.querySelector('.invite-more-btn');
inviteMore.addEventListener('click', () => {
  showInviteModal();
});
```

## Responsive Design

### Mobile (320px - 768px)
- **Layout**: Single column, vertical scrolling
- **Header**: Fixed top with trip name and settings
- **Budget**: Hero section with large numbers
- **Actions**: 2x2 grid for quick actions
- **Activity**: Limited to 3 most recent items

### Tablet (768px+)
- **Layout**: Two-column layout with sidebar
- **Header**: Larger with trip photo
- **Budget**: Compact with inline chart
- **Actions**: Horizontal scroll or 4-column grid
- **Activity**: Expanded feed with more details

### Desktop (1024px+)
- **Layout**: Three-column layout
- **Sidebar**: Navigation and trip list
- **Main**: Dashboard with enhanced charts
- **Right**: Recent activity and member chat
- **Interactions**: Hover states and keyboard shortcuts

## Animation Specifications

### Dashboard Load Animation
```javascript
// Staggered entrance animation
const dashboardLoad = gsap.timeline();
dashboardLoad
  .from('.budget-tracker', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out"
  })
  .from('.members-section', {
    y: 30,
    opacity: 0,
    duration: 0.5,
    ease: "power2.out"
  }, "-=0.2")
  .from('.action-cards', {
    scale: 0.9,
    opacity: 0,
    duration: 0.4,
    stagger: 0.1,
    ease: "back.out(1.7)"
  }, "-=0.1")
  .from('.activity-feed', {
    y: 20,
    opacity: 0,
    duration: 0.4,
    ease: "power2.out"
  }, "-=0.2");
```

### Budget Progress Animation
```javascript
// Animate budget bar on value change
const animateBudgetProgress = (percentage) => {
  gsap.to('.budget-progress-fill', {
    width: percentage + '%',
    duration: 1.2,
    ease: "power2.out",
    onUpdate: function() {
      const progress = this.progress();
      updateBudgetColor(progress);
    }
  });
};
```

### Real-time Updates
```javascript
// Animate new activity items
const animateNewActivity = (item) => {
  gsap.from(item, {
    x: -20,
    opacity: 0,
    duration: 0.4,
    ease: "power2.out"
  });
};

// Pulse notification for new expenses
const pulseExpenseCard = () => {
  gsap.to('.expense-summary', {
    scale: 1.05,
    duration: 0.2,
    yoyo: true,
    repeat: 2,
    ease: "power2.inOut"
  });
};
```

## Data Visualization

### Budget Health Chart
```javascript
// Mini donut chart for budget breakdown
const BudgetChart = {
  draw: (ctx, data) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let currentAngle = -Math.PI / 2;

    data.forEach((segment, index) => {
      const sliceAngle = (segment.value / total) * 2 * Math.PI;

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
      ctx.lineTo(centerX, centerY);
      ctx.fillStyle = segment.color;
      ctx.fill();

      currentAngle += sliceAngle;
    });
  }
};
```

### Spending Trend Line
```javascript
// Simple line chart for daily spending
const SpendingTrend = {
  generatePoints: (data) => {
    return data.map((value, index) => ({
      x: (index / (data.length - 1)) * width,
      y: height - (value / maxValue) * height
    }));
  }
};
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Semantic HTML structure -->
<main role="main" aria-label="Trip dashboard">
  <section aria-labelledby="budget-heading">
    <h2 id="budget-heading">Trip Budget Overview</h2>
    <div aria-live="polite" class="budget-amount">
      Total budget: Rp 3,000,000, Rp 1,200,000 spent, Rp 1,800,000 remaining
    </div>
  </section>

  <section aria-labelledby="members-heading">
    <h2 id="members-heading">Trip Members</h2>
    <ul role="list">
      <li role="listitem">Budi Santoso - Trip organizer - Status: Joined</li>
      <!-- More members -->
    </ul>
  </section>
</main>
```

### Keyboard Navigation
- **Tab Order**: Logical progression through interactive elements
- **Focus Indicators**: Visible focus rings for all interactive elements
- **Shortcuts**: Keyboard shortcuts for power users

### High Contrast Mode
- **Colors**: Ensure 4.5:1 contrast ratio for all text
- **Icons**: Provide text alternatives for icon-only buttons
- **Charts**: High contrast color variations

## Performance Considerations

### Optimization Strategies
- **Lazy Loading**: Load activity feed on scroll
- **Image Optimization**: WebP format for member avatars
- **Animation Performance**: Use transform and opacity only
- **Data Caching**: Cache dashboard data for 5 minutes

### Bundle Size Management
- **Code Splitting**: Separate chart library
- **Tree Shaking**: Only import used GSAP plugins
- **Image Sprites**: Combine icon images
- **CSS Purging**: Remove unused styles

## Error States

### Network Errors
```css
.error-state {
  text-align: center;
  padding: 40px 20px;
  color: var(--gray-500);
}

.error-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.5;
}
```

### Empty States
- **No Expenses**: Show encouraging message to add first expense
- **No Ideas**: Prompt to brainstorm trip ideas
- **No Members**: Highlight invite functionality

### Loading States
- **Skeleton Screens**: Match final layout structure
- **Progressive Loading**: Load sections sequentially
- **Spinners**: Minimal, branded loading indicators