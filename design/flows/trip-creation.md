# Trip Creation Flow - Budget First Approach

## User Journey Overview

### Flow Objectives
- Emphasize budget planning as the foundation of trip creation
- Reduce financial anxiety through transparent budget setup
- Guide users through a step-by-step wizard process
- Enable both individual and group trip creation

### User Flow Diagram
```
Dashboard → Create Trip → Basic Info → Budget Setup → Invite Members → Success → Trip Space
```

## Step-by-Step Wizard Design

### Step 1: Basic Trip Information

**Purpose**: Collect essential trip details
**Mobile Dimensions**: 375px × 812px

#### Visual Layout
```
┌─────────────────────────────────┐
│ [× Cancel]    Create Trip (1/4) │
├─────────────────────────────────┤
│                                 │
│   🌍 Basic Trip Details         │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 📝 Trip Name           │   │
│   │ "Weekend in Bali"       │   └─────────────────────────┘   │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 📍 Destination          │   │
│   │ "Bali, Indonesia"       │   └─────────────────────────┘   │
│                                 │
│   📅 Trip Dates                 │
│   ┌─────────────────────────┐   │
│   │ 📆 Start Date           │   │
│   │ "Dec 15, 2024"          │   └─────────────────────────┘   │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 📆 End Date             │   │
│   │ "Dec 17, 2024"          │   └─────────────────────────┘   │
│                                 │
│   👥 Who's going?              │
│   ○ Just me                    │
│   ○ Group trip                 │
│                                 │
│               [Continue →]     │
└─────────────────────────────────┘
```

#### Component Specifications
- **Progress Bar**: 25% filled, labeled "Step 1 of 4"
- **Input Fields**:
  - Height: 48px, border-radius: 8px
  - Icons: 20px, left-aligned, primary-500 color
  - Focus state: primary-500 border, primary-50 background
- **Date Pickers**: Native date input with custom styling
- **Radio Buttons**: Custom styled with travel icons
- **CTA Button**: Full-width, 48px height, primary-500 background

### Step 2: Budget Setup (Critical Step)

**Purpose**: Establish budget as the foundation of trip planning
**UX Priority**: Make budget setting intuitive and non-intimidating

#### Visual Layout
```
┌─────────────────────────────────┐
│ [← Back]     Create Trip (2/4) │
├─────────────────────────────────┤
│                                 │
│   💰 Set Your Budget            │
│                                 │
│   This helps everyone stay      │
│   on track financially          │
│                                 │
│   🎯 Budget Type                │
│   ○ Total trip budget           │
│   ○ Budget per person           │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 💵 Total Budget         │   │
│   │ "Rp 3,000,000"          │   └─────────────────────────┘   │
│                                 │
│   📊 Budget Breakdown           │
│   ┌─────────────────────────┐   │
│   │ 🏨 Accommodation 40%    │   │ │ Rp 1,200,000
│   │ 🍽️  Food & Dining  25% │   │ │ Rp 750,000
│   │ 🚗 Transportation 20%   │   │ │ Rp 600,000
│   │ 🎯 Activities     15%    │   │ │ Rp 450,000
│   └─────────────────────────┘   │
│                                 │
│   [Customize Breakdown]         │
│                                 │
│   💡 Smart Suggestion           │
│   Based on Bali destination,    │
│   similar trips average         │
│   Rp 2,800,000 for 3 days      │
│                                 │
│               [Continue →]     │
└─────────────────────────────────┘
```

#### Budget Calculation Features
- **Smart Suggestions**: Location-based budget recommendations
- **Percentage Breakdown**: Pre-configured category allocations
- **Currency Formatting**: IDR format with proper spacing
- **Real-time Validation**: Minimum budget warnings
- **Comparison Context**: Show how budget compares to similar trips

#### Interactive Elements
- **Budget Type Toggle**: Animated transition between total/per-person
- **Percentage Sliders**: Interactive budget category allocation
- **Smart Suggestion Card**: Expandable with detailed breakdown

### Step 3: Invite Members

**Purpose**: Build the travel team
**Social Features**: Multiple invitation methods

#### Visual Layout
```
┌─────────────────────────────────┐
│ [← Back]     Create Trip (3/4) │
├─────────────────────────────────┤
│                                 │
│   👥 Invite Travel Buddies      │
│                                 │
│   Who's joining this trip?      │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 🔍 Search friends...    │   └─────────────────────────┘   │
│                                 │
│   Recent Contacts               │
│   ┌─────────────────────────┐   │
│   │ [Photo] Budi Santoso    │   │ [+ Invite]
│   │          budi@email.com │   └─────────────────────────┘   │
│                                 │
│   ┌─────────────────────────┐   │
│   │ [Photo] Citra Dewi      │   │ [+ Invite]
│   │          citra@email.com│   └─────────────────────────┘   │
│                                 │
│   ────────────────             │
│                                 │
│   Other ways to invite         │
│                                 │
│   📧 [Invite by Email]         │
│   🔗 [Share Invite Link]       │
│   📱 [Show QR Code]            │
│                                 │
│   Invited: 2 people            │
│               [Continue →]     │
└─────────────────────────────────┘
```

#### Invitation Methods
1. **In-App Contacts**: Search and select from existing users
2. **Email Invitation**: Send invites to non-users
3. **Share Link**: Generate unique trip invitation link
4. **QR Code**: Scan to join trip

#### Member Management
- **Real-time Status**: "Invited", "Joined", "Declined"
- **Role Assignment**: Trip organizer vs. member
- **Budget Visibility**: Who can see financial details

### Step 4: Review & Create

**Purpose**: Final confirmation before trip creation
**Features**: Summary with edit capabilities

#### Visual Layout
```
┌─────────────────────────────────┐
│ [← Back]     Create Trip (4/4) │
├─────────────────────────────────┤
│                                 │
│   ✨ Almost Done!               │
│                                 │
│   Review your trip details      │
│                                 │
│   🌍 Weekend in Bali            │
│   📍 Bali, Indonesia            │
│   📅 Dec 15-17, 2024 (3 days)   │
│   👥 3 travelers                │
│                                 │
│   💰 Budget Summary             │
│   ┌─────────────────────────┐   │
│   │ Total Budget: Rp 3,000,000│   │
│   │ Per Person:  Rp 1,000,000│   │
│   │ Accommodation: 40%        │   │
│   │ Food: 25%                │   │
│   │ Transport: 20%           │   │
│   │ Activities: 15%          │   └─────────────────────────┘   │
│                                 │
│   🎯 Next Steps                 │
│   ✓ Trip space created          │
│   ✓ Members notified           │
│   ✓ Start planning ideas       │
│                                 │
│   [Edit Details] [Create Trip] │
└─────────────────────────────────┘
```

## Success Animation & Transition

### Trip Created Success State

**Purpose**: Celebrate trip creation and guide to next actions
**Animation**: GSAP timeline with confetti effect

#### Visual Layout
```
┌─────────────────────────────────┐
│                                 │
│        🎉 Trip Created!         │
│                                 │
│      [Success Animation]        │
│                                 │
│   "Weekend in Bali" is ready    │
│   for you and your friends      │
│                                 │
│   👥 2 of 3 members joined      │
│   ⏳ Waiting for 1 more...      │
│                                 │
│   🚀 What's next?               │
│                                 │
│   [Share Invite Link]           │
│   [Start Planning Ideas]        │
│   [View Trip Dashboard]         │
│                                 │
│   👋 We'll notify you when     │
│      everyone has joined        │
└─────────────────────────────────┘
```

#### Success Animation Timeline
```javascript
const successAnimation = gsap.timeline();
successAnimation
  .from('.success-icon', {
    scale: 0,
    rotation: -180,
    duration: 0.6,
    ease: "back.out(1.7)"
  })
  .from('.success-title', {
    y: -30,
    opacity: 0,
    duration: 0.4,
    ease: "power2.out"
  }, "-=0.2")
  .from('.success-message', {
    y: 20,
    opacity: 0,
    duration: 0.4,
    ease: "power2.out"
  }, "-=0.1")
  .from('.action-buttons', {
    y: 40,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1,
    ease: "power2.out"
  }, "-=0.2");

// Confetti effect using particles
createConfetti();
```

## Component Specifications

### Progress Indicator
```css
.progress-bar {
  height: 4px;
  background: linear-gradient(90deg,
    var(--primary-500) 0%,
    var(--primary-500) var(--progress),
    var(--gray-200) var(--progress),
    var(--gray-200) 100%);
  transition: all 0.3s ease;
}

.progress-text {
  font-size: 14px;
  font-weight: 500;
  color: var(--gray-600);
}
```

### Budget Input Component
```javascript
// Smart budget input with formatting
const BudgetInput = {
  format: (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  },

  validate: (value, duration) => {
    const minDaily = 500000; // IDR 500k minimum per day
    const minBudget = minDaily * duration;
    return value >= minBudget;
  }
};
```

### Member Invitation Card
```css
.member-card {
  display: flex;
  align-items: center;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid var(--gray-200);
  transition: all 0.2s ease;
}

.member-card:hover {
  border-color: var(--primary-500);
  background: var(--primary-50);
}

.member-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 12px;
}

.invite-button {
  margin-left: auto;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
}
```

## Responsive Design

### Mobile (320px - 768px)
- Full-screen step wizard
- Swipe gestures for navigation
- Bottom sheet for additional options
- Sticky progress indicator

### Tablet (768px+)
- Centered wizard with max width 480px
- Side progress indicator
- Larger touch targets
- Enhanced visual hierarchy

### Desktop (1024px+)
- Multi-column layout for budget breakdown
- Hover states for interactive elements
- Keyboard shortcuts for navigation
- Advanced budget allocation interface

## Animation Specifications

### Step Transitions
```javascript
// Slide transition between steps
const stepTransition = gsap.timeline({
  onStart: () => updateProgressBar(),
  onComplete: () => enableNextStep()
});

stepTransition
  .to('.current-step', {
    x: -50,
    opacity: 0,
    duration: 0.3,
    ease: "power2.in"
  })
  .from('.next-step', {
    x: 50,
    opacity: 0,
    duration: 0.4,
    ease: "power2.out"
  }, "-=0.1");
```

### Budget Calculator Animation
```javascript
// Animated budget breakdown
const animateBudgetBreakdown = (percentages) => {
  gsap.to('.budget-bar', {
    width: percentages.accommodation + '%',
    duration: 1,
    ease: "power2.out",
    onUpdate: function() {
      updateBudgetDisplay(this.progress());
    }
  });
};
```

### Member Invitation Animation
```javascript
// Staggered member card appearance
gsap.from('.member-card', {
  y: 20,
  opacity: 0,
  duration: 0.4,
  stagger: 0.1,
  ease: "power2.out"
});
```

## Error Handling & Validation

### Input Validation
- **Real-time feedback**: Inline validation messages
- **Budget minimums**: Location-based minimum budget warnings
- **Date validation**: Prevent past dates, reasonable trip duration
- **Name validation**: Prevent duplicate trip names

### Network Error Handling
- **Retry mechanisms**: Failed invitation sending
- **Offline mode**: Save progress locally, sync when online
- **Conflict resolution**: Handle simultaneous trip creation

## Accessibility Considerations

- **Keyboard Navigation**: Full keyboard support for wizard steps
- **Screen Reader Support**: Proper ARIA labels and announcements
- **High Contrast Mode**: Ensure readability in all modes
- **Touch Targets**: Minimum 44px for all interactive elements
- **Error Announcements**: Clear error messages for screen readers

## Analytics & Tracking

### Key Events
1. trip_creation_started
2. trip_basic_info_completed
3. trip_budget_set
4. trip_members_invited
5. trip_created_successfully
6. trip_creation_abandoned (with step data)

### User Properties
- trip_creation_time
- budget_amount
- group_size
- invitation_method_used
- budget_breakdown_customized

### Conversion Optimization
- **Friction Points**: Identify where users drop off
- **A/B Testing**: Test different budget suggestion methods
- **Onboarding Flow**: Optimize step order and complexity
- **Success Metrics**: Time to first trip creation