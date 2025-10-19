# Mobile Wireframes - Complete User Journey

## Wireframe Overview

This document contains comprehensive mobile wireframes for the TravelBuddies app, showing the complete user journey from onboarding through active trip management. All wireframes are designed for a baseline of 375px × 812px (iPhone X/11/12 dimensions).

## Screen Flow Map

```
1. Onboarding Flow
   ├─ 1.1 Welcome Screen
   ├─ 1.2 Sign Up
   ├─ 1.3 Email Verification
   ├─ 1.4 Profile Setup
   └─ 1.5 First Trip Tutorial

2. Trip Creation Flow
   ├─ 2.1 Trip Dashboard (Empty State)
   ├─ 2.2 Create Trip - Basic Info
   ├─ 2.3 Create Trip - Budget Setup
   ├─ 2.4 Create Trip - Invite Members
   ├─ 2.5 Create Trip - Review & Success
   └─ 2.6 Invite Members Flow

3. Active Trip Management
   ├─ 3.1 Trip Dashboard
   ├─ 3.2 Idea Board
   ├─ 3.3 Add Idea Flow
   ├─ 3.4 Itinerary Builder
   ├─ 3.5 Add Activity Flow
   ├─ 3.6 Expense Management
   ├─ 3.7 Add Expense Flow
   └─ 3.8 AI Trip Advisor

4. Settings & Profile
   ├─ 4.1 Profile Settings
   ├─ 4.2 Trip Settings
   ├─ 4.3 Notifications
   └─ 4.4 Help & Support
```

## Detailed Wireframes

### 1. Onboarding Flow

#### 1.1 Welcome Screen
```
┌─────────────────────────────────┐ ← Status Bar (44px)
│ ⚡ 📶 📶                    🔋 │
├─────────────────────────────────┤
│                                 │
│           [Logo]                │ ← Height: 60px
│        TravelBuddies            │
│                                 │
│        [Hero Scene]             │ ← Height: 240px
│     (Travel illustration)       │   (Unicorn Studio)
│                                 │
│   Plan amazing trips            │
│   together, without the        │ ← Text: 18px, Medium
│   money drama                   │
│                                 │
│   ✓ Budget tracking             │ ← Icons: 20px
│   ✓ Shared planning             │   Text: 14px
│   ✓ Split expenses              │
│                                 │
│   ┌─────────────────────────┐   │ ← CTA Button
│   │     Get Started         │   │   Height: 48px
│   └─────────────────────────┘   │   Radius: 8px
│                                 │
│   Already have an account?      │ ← Link: 14px
│   Sign In                       │
│                                 │
└─────────────────────────────────┘ ← Bottom Safe Area (34px)
```

#### 1.2 Sign Up Screen
```
┌─────────────────────────────────┐ ← Status Bar
│ ← Back        Sign Up           │ ← Header: 56px
├─────────────────────────────────┤
│                                 │
│   Join TravelBuddies            │ ← Title: 24px, Bold
│   Create your account           │ ← Subtitle: 16px, Regular
│                                 │
│   ┌─────────────────────────┐   │ ← Input Fields
│   │ 📧 Email               │   │   Height: 48px
│   │ user@email.com         │   │   Padding: 12px
│   └─────────────────────────┘   │   Radius: 8px
│                                 │
│   ┌─────────────────────────┐   │
│   │ 🔒 Password            │   │
│   │ ••••••••               │   │
│   └─────────────────────────┘   │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 🔒 Confirm Password    │   │
│   │ ••••••••               │   │
│   └─────────────────────────┘   │
│                                 │
│   ☑️ I agree to Terms &         │ ← Checkbox: 16px
│      Privacy Policy             │   Text: 12px
│                                 │
│   ┌─────────────────────────┐   │ ← Primary Button
│   │     Sign Up             │   │   Height: 48px
│   └─────────────────────────┘   │   Enabled State
│                                 │
│   ────────────────             │ ← Divider
│                                 │
│   ┌─────────────────────────┐   │ ← Social Login
│   │   Continue with Google  │   │   Height: 48px
│   └─────────────────────────┘   │   Icon + Text
│                                 │
│   Already have account?        │ ← Footer Links
│   Sign In                       │   12px
└─────────────────────────────────┘
```

### 2. Trip Creation Flow

#### 2.1 Trip Dashboard (Empty State)
```
┌─────────────────────────────────┐ ← Status Bar
│ [☰] TravelBuddies        [⚙️] │ ← Header: 56px
├─────────────────────────────────┤
│                                 │
│   🌍 Welcome to TravelBuddies!   │ ← Hero Title: 20px
│                                 │
│   Start planning your first      │ ← Hero Message: 16px
│   amazing group trip today.     │
│                                 │
│   ┌─────────────────────────┐   │ ← Hero Illustration
│   │      [Empty State       │   │   Height: 200px
│   │       Illustration]     │   │
│   └─────────────────────────┘   │
│                                 │
│   ┌─────────────────────────┐   │ ← Primary CTA
│   │   ➕ Create Your First   │   │   Height: 48px
│   │       Trip              │   │   Prominent
│   └─────────────────────────┘   │
│                                 │
│   ────────────────             │ ← Section Divider
│                                 │
│   🎯 Why TravelBuddies?         │ ← Features Section
│                                 │
│   💰 Budget tracking             │ ← Feature Items
│   Stay on track financially     │   Icon + Title + Desc
│                                 │   16px spacing
│   👥 Shared planning             │
│   Collaborate with friends      │
│                                 │
│   💸 Split expenses              │
│   Fair and transparent costs     │
│                                 │
└─────────────────────────────────┘
```

#### 2.2 Create Trip - Basic Info
```
┌─────────────────────────────────┐ ← Status Bar
│ [× Cancel] Create Trip (1/4)    │ ← Progress Header
├─────────────────────────────────┤ ← Progress Bar: 4px
│████░░░░░░░░░░░░░░░░░░░░░░░░░░░│
│                                 │
│   🌍 Basic Trip Details         │ ← Section Title: 20px
│                                 │
│   ┌─────────────────────────┐   │ ← Input Fields
│   │ 📝 Trip Name           │   │   Consistent 48px height
│   │ Weekend in Bali         │   │   Left icons
│   └─────────────────────────┘   │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 📍 Destination          │   │
│   │ Bali, Indonesia         │   │
│   └─────────────────────────┘   │
│                                 │
│   📅 Trip Dates                 │ ← Date Section
│                                 │
│   ┌─────────────────────────┐   │ ← Date Inputs
│   │ 📆 Start Date           │   │   Native date pickers
│   │ Dec 15, 2024            │   │
│   └─────────────────────────┘   │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 📆 End Date             │   │
│   │ Dec 17, 2024            │   │
│   └─────────────────────────┘   │
│                                 │
│   👥 Who's going?              │ ← Radio Button Group
│   ◉ Group trip                 │   Large touch targets
│   ○ Just me                    │   44px height
│                                 │
│               [Continue →]     │ ← Next Button
└─────────────────────────────────┘
```

#### 2.3 Create Trip - Budget Setup
```
┌─────────────────────────────────┐ ← Status Bar
│ [← Back] Create Trip (2/4)      │ ← Progress: 50%
├─────────────────────────────────┤
│████████████░░░░░░░░░░░░░░░░░░░│
│                                 │
│   💰 Set Your Budget            │ ← Budget Title
│                                 │
│   This helps everyone stay      │ ← Helper Text
│   on track financially          │
│                                 │
│   🎯 Budget Type                │ ← Budget Type Toggle
│   ◉ Total trip budget           │   Selected state
│   ○ Budget per person           │
│                                 │
│   ┌─────────────────────────┐   │ ← Budget Input
│   │ 💵 Total Budget         │   │   Large number input
│   │ Rp 3,000,000           │   │   Formatted display
│   └─────────────────────────┘   │
│                                 │
│   📊 Budget Breakdown           │ ← Category Breakdown
│   ┌─────────────────────────┐   │   Visual bars
│   │ 🏨 Accommodation 40%    │ │ Rp 1,200,000│
│   │ ████████████████████    │ │
│   └─────────────────────────┘   │
│   ┌─────────────────────────┐   │
│   │ 🍽️ Food & Dining  25% │ │ Rp 750,000  │
│   │ ████████████            │ │
│   └─────────────────────────┘   │
│   ┌─────────────────────────┐   │
│   │ 🚗 Transportation 20%   │ │ Rp 600,000  │
│   │ ████████                │ │
│   └─────────────────────────┘   │
│   ┌─────────────────────────┐   │
│   │ 🎯 Activities     15%   │ │ Rp 450,000  │
│   │ ██████                  │ │
│   └─────────────────────────┘   │
│                                 │
│   [Customize Breakdown]         │ ← Secondary Action
│                                 │
│   💡 Smart Suggestion           │ ← AI Suggestion Card
│   Similar trips average:        │   Highlighted
│   Rp 2,800,000 for 3 days      │
│                                 │
│               [Continue →]     │
└─────────────────────────────────┘
```

### 3. Active Trip Management

#### 3.1 Trip Dashboard
```
┌─────────────────────────────────┐ ← Status Bar
│ [☰] Weekend in Bali    [⚙️]    │ ← Trip Header
│ Dec 15-17, 2024 • Bali, ID      │ ← Trip Details
├─────────────────────────────────┤
│                                 │
│ 💰 Trip Budget                  │ ← Budget Hero Section
│                                 │
│ ┌─────────────────────────────┐ │ ← Budget Cards
│ │ Rp 3,000,000              │ │   Large numbers
│ │ Total Budget               │ │   20px font
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Rp 1,200,000               │ │
│ │ Already Spent              │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Rp 1,800,000               │ │
│ │ Remaining (60%)            │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │ ← Progress Bar
│ │███████████░░░░░░░░░░░░     │ │   Visual percentage
│ │ Progress: 40% spent       │ │
│ └─────────────────────────────┘ │
│                                 │
│ ⚠️ You're on track!             │ ← Status Message
│    60% budget remaining         │
│                                 │
│ 👥 Members (3/4 joined)         │ ← Members Section
│                                 │
│ ┌─────┐ Budi S.      ✓ Joined │ │ ← Member Cards
│ │ 😊  │ Organizer               │   Avatar + Name
│ └─────┘                         │   Role + Status
│                                 │
│ ┌─────┐ Citra D.     ✓ Joined │ │
│ │ 🎉  │ Member                  │ │
│ └─────┘                         │ │
│                                 │
│ ┌─────┐ Rudi A.      ⏳ Pending│ │
│ │ ✈️  │ Member                  │ │
│ └─────┘                         │ │
│                                 │
│ [➕ Invite More]                │ ← Invite Button
│                                 │
│ 🚀 Quick Actions                │ ← Action Grid
│                                 │
│ ┌─────────────┐ ┌─────────────┐ │ ← 2x2 Grid
│ │ 💡 Ideas     │ │ 📅 Itinerary│ │   Touch targets
│ │   8 active  │ │   5 planned │ │   80px squares
│ └─────────────┘ └─────────────┘ │
│                                 │
│ ┌─────────────┐ ┌─────────────┐ │
│ │ 💸 Expenses │ │ 🤖 AI Help │ │
│ │  Rp 1.2M    │ │   Ask AI   │ │
│ └─────────────┘ └─────────────┘ │
│                                 │
│ 📋 Recent Activity               │ ← Activity Feed
│                                 │
│ 2h ago • Budi added              │ ← Timeline items
│ "Villa booking - Rp 800,000"    │   Time + Action
│                                 │
│ 4h ago • Citra suggested         │
│ "Beach club day - Rp 150,000"    │
│                                 │
│ [View All Activity]              │
└─────────────────────────────────┘
```

#### 3.2 Idea Board
```
┌─────────────────────────────────┐ ← Status Bar
│ [← Back] 💡 Ideas    [Filter]  │ ← Board Header
│ 8 active ideas • Budget: Rp 1.8M│ ← Context Info
├─────────────────────────────────┤
│                                 │
│ 🔍 [Search ideas...]            │ ← Search Bar
│                                 │
│ [All] [Activities] [Food] [Stay]│ ← Category Filters
│                                 │
│ Sort: [Most Popular ▼]          │ ← Sort Options
│                                 │
│ ┌─────────────────────────────┐ │ ← Idea Cards
│ │ 🏄‍♂️ Surfing Lesson         │ │   12px margin bottom
│ │ by Budi • 2h ago           │ │   Category icon + title
│ │                             │ │   Author + time
│ │ ⭐ 4.8 • Rp 450,000/person  │ │   Rating + cost
│ │                             │ │
│ │ 👍 3     💬 2     ✅ Add    │ │   Action buttons
│ │    to itinerary            │ │   Full width
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🏖️ Beach Club Day          │ │
│ │ by Citra • 5h ago          │ │
│ │                             │ │
│ │ ⭐ 4.5 • Rp 150,000/person  │ │
│ │                             │ │
│ │ 👍 5     💬 4     ✅ Add    │ │
│ │    to itinerary            │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🍜 Local Food Tour         │ │
│ │ by Rudi • 1d ago           │ │
│ │                             │ │
│ │ ⭐ 4.9 • Rp 200,000/person  │ │
│ │                             │ │
│ │ 👍 2     💬 1     ✅ Add    │ │
│ │    to itinerary            │ │
│ └─────────────────────────────┘ │
│                                 │
│                     [➕ Add]   │ ← Floating Action Button
│                        Idea     │   56px diameter
└─────────────────────────────────┘
```

#### 3.3 Itinerary Builder
```
┌─────────────────────────────────┐ ← Status Bar
│ [← Back] 📅 Itinerary   [⋮]     │ ← Itinerary Header
│ Dec 15-17, 2024 • Bali, ID      │
├─────────────────────────────────┤
│ ┌───────┐ ┌───────┐ ┌───────┐   │ ← Day Tabs
│ │ Day 1 │ │ Day 2 │ │ Day 3 │   │   33% width each
│ │ Dec 15│ │ Dec 16│ │ Dec 17│   │   Active: Day 1
│ │Today  │ │       │ │       │   │
│ └───────┘ └───────┘ └───────┘   │
│                                 │
│ 📅 Friday, Dec 15              │ ← Day Header
│ Rp 450,000 planned • 3 items    │   Day summary
│                                 │
│ 8:00 AM                         │ ← Timeline Time
│ ┌─────────────────────────────┐ │ ← Activity Card
│ │ 🏨 Villa Check-in           │ │   Category icon
│ │ 📍 Seminyak, Bali           │ │   Location
│ │ Rp 800,000 • 2 nights       │ │   Cost + duration
│ │                             │ │
│ │ [📍 Map] [✏️ Edit] [🗑️]    │ │   Action buttons
│ └─────────────────────────────┘ │
│                                 │
│ 10:00 AM                        │ ← Timeline continues
│ ┌─────────────────────────────┐ │
│ │ 🍳 Beach Breakfast          │ │
│ │ 📍 Potato Head Beach Club   │ │
│ │ Rp 150,000/person           │ │
│ │                             │ │
│ │ 💬 "Let's try their nasi    │ │   Comments section
│ │    goreng!" - Citra         │ │
│ │                             │ │
│ │ [📍 Map] [✏️ Edit] [🗑️]    │ │
│ └─────────────────────────────┘ │
│                                 │
│ 2:00 PM                         │
│ ┌─────────────────────────────┐ │
│ │ 🏄‍♂️ Surfing Lesson          │ │
│ │ 📍 Batu Bolong Beach        │ │
│ │ Rp 450,000/person           │ │
│ │                             │ │
│ │ 👥 All joining              │ │   Participation
│ │                             │ │
│ │ [📍 Map] [✏️ Edit] [🗑️]    │ │
│ └─────────────────────────────┘ │
│                                 │
│ 6:00 PM                         │ ← Add Activity Slot
│ ┌─────────────────────────────┐ │
│ │ ➕ Add Activity             │ │   Empty state slot
│ └─────────────────────────────┘ │
│                                 │
│                     [🗓️ Add]   │ ← Floating Action Button
│                      Activity   │   Add new activity
└─────────────────────────────────┘
```

#### 3.4 Expense Management
```
┌─────────────────────────────────┐ ← Status Bar
│ [← Back] 💸 Expenses   [Summary]│ ← Expense Header
│ Total: Rp 1,200,000 • 8 items   │ ← Summary info
├─────────────────────────────────┤
│                                 │
│ 💰 Budget Used: 40% of Rp 3M    │ ← Budget Progress
│ ┌─────────────────────────────┐ │   Visual progress bar
│ │████████░░░░░░░░░░░░░░░░░░░░░│ │
│ └─────────────────────────────┘ │
│                                 │
│ 👥 Your Balance: +Rp 150,000    │ ← Personal balance
│ (You've paid less than share)   │   Clear status
│                                 │
│ Today • 3 expenses • Rp 450k    │ ← Daily summary
│                                 │
│ ┌─────────────────────────────┐ │ ← Expense Card
│ │ 🏨 Villa Booking           │ │   Category icon
│ │ by Budi • 2 hours ago      │ │   Author + time
│ │                             │ │
│ │ Rp 800,000 total           │ │   Total amount
│ │ Split by 3 = Rp 266,667    │ │   Split calculation
│ │                             │ │
│ │ 👤 Budi paid Rp 800,000    │ │   Payer info
│ │                             │ │
│ │ Status: ✅ Settled          │ │   Payment status
│ │                             │ │
│ │ [📝 Edit] [🧾 Receipt]     │ │   Action buttons
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │ ← More expenses
│ │ 🍜 Beach Lunch             │ │
│ │ by Citra • 5 hours ago     │ │
│ │                             │ │
│ │ Rp 450,000 total           │ │
│ │ Split by 3 = Rp 150,000    │ │
│ │                             │ │
│ │ 👤 Citra paid Rp 450,000   │ │
│ │                             │ │
│ │ Status: ⏳ Owes Rp 150,000  │ │   Pending status
│ │                             │ │
│ │ [💸 Settle] [📝 Edit]      │ │   Different actions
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
│                                 │
│                     [➕ Add]   │ ← Floating Action Button
│                      Expense   │
└─────────────────────────────────┘
```

#### 3.5 AI Trip Advisor
```
┌─────────────────────────────────┐ ← Status Bar
│ [← Back] 🤖 AI Advisor    [⋮]   │ ← AI Header
│ Budget: Rp 1.8M remaining       │ ← Budget context
├─────────────────────────────────┤
│                                 │
│ 🤖 Hi! I'm your AI trip advisor │ ← AI Welcome
│    I can help you plan the      │   16px text
│    perfect Bali trip within     │
│    your budget. Try asking me:  │
│                                 │
│ 💡 Suggested Questions          │ ← Quick questions
│ ┌─────────────────────────────┐ │   Full-width chips
│ │ "What are some free         │ │   12px margin
│ │  activities in Bali?"       │ │
│ └─────────────────────────────┘ │
│ ┌─────────────────────────────┐ │
│ │ "Best local restaurants     │ │
│ │  under Rp 100,000?"         │ │
│ └─────────────────────────────┘ │
│ ┌─────────────────────────────┐ │
│ │ "How can we get from       │ │
│ │  airport to Seminyak?"      │ │
│ └─────────────────────────────┘ │
│                                 │
│ 👤 You • 2 min ago              │ ← User message
│ ┌─────────────────────────────┐ │   Right-aligned
│ │ We're looking for fun       │ │   Blue bubble
│ │ activities for tomorrow    │ │   75% max width
│ │ afternoon, preferably      │ │
│ │ under Rp 200,000 per       │ │
│ │ person. Any suggestions?   │ │
│ └─────────────────────────────┘ │
│                                 │
│ 🤖 AI • 1 min ago               │ ← AI response
│ ┌─────────────────────────────┐ │   Left-aligned
│ │ Great! Here are some        │ │   Gray bubble
│ │ perfect options for your    │ │
│ │ afternoon:                  │ │
│ │                             │ │
│ │ 🏄‍♂️ ** surfing lesson **    │ │   Recommendations
│ │ • Batu Bolong Beach         │ │   with formatting
│ │ • Rp 450,000/person         │ │   Budget indicators
│ │ ⚠️ Slightly over budget      │ │
│ │                             │ │
│ │ 🏖️ ** beach club day **     │ │
│ │ • Potato Head Beach Club    │ │
│ │ • Rp 150,000/person         │ │
│ │ ✅ Within budget            │ │
│ │                             │ │
│ │ 🛍️ ** market tour **        │ │
│ │ • Ubud Art Market           │ │
│ │ • Rp 50,000/person          │ │
│ │ ✅ Great value              │ │
│ │                             │ │
│ │ Would you like me to add    │ │
│ │ any of these to your       │ │
│ │ itinerary?                  │ │
│ └─────────────────────────────┘ │
│                                 │
│ [📍 Add to itinerary]          │ ← Action buttons
│ [💡 More suggestions]          │   Full width
│                                 │
│ ┌─────────────────────────────┐ │ ← Input area
│ │ [Type your message...]      │ │   Message input
│ └─────────────────────────────┘ │   44px height
│                                 │
│   [📎] [🎤]      [📤 Send]     │   Input actions
└─────────────────────────────────┘
```

## Responsive Breakpoints

### Mobile Landscape (667px × 375px)
- Same components, wider layout
- Side-by-side elements where possible
- Larger touch targets maintained
- Navigation adjusts to horizontal

### Small Mobile (320px × 568px)
- Tighter spacing (4px increments)
- Smaller fonts (minimum 14px)
- Compact icon sizes
- Essential features prioritized

### Large Mobile (414px × 896px)
- More generous spacing
- Larger touch targets
- Enhanced visual hierarchy
- Additional detail space

## Touch Interaction Zones

### Minimum Touch Targets
- **Buttons**: 44px × 44px minimum
- **Links**: 44px height minimum
- **Form Inputs**: 48px height
- **Tab Items**: 44px × 44px
- ** Icons**: 32px × 32px minimum

### Gesture Support
- **Swipe**: Navigate between days/cards
- **Pull to Refresh**: Update content
- **Long Press**: Context menus
- **Pinch**: Map zoom (where applicable)

## Safe Areas & Notch Considerations

### iPhone X+ Safe Areas
- **Top**: 44px status bar
- **Bottom**: 34px home indicator
- **Side**: 0px (full width safe)

### Android Considerations
- **Navigation Bar**: Account for bottom nav
- **Status Bar**: Variable heights
- **Notch/Cutout**: Dynamic spacing

## Component Spacing System

### 8px Grid System
- **Base Unit**: 8px
- **Small Spacing**: 4px, 8px, 12px
- **Medium Spacing**: 16px, 24px, 32px
- **Large Spacing**: 48px, 64px, 96px

### Consistent Patterns
- **Card Margins**: 12px bottom
- **Section Padding**: 16px horizontal
- **Button Height**: 48px standard
- **Input Height**: 48px standard
- **Icon Size**: 20px standard

## Typography Scale

### Mobile Optimized
- **Headers**: 20px - 24px
- **Body Text**: 16px
- **Secondary Text**: 14px
- **Caption Text**: 12px
- **Button Text**: 16px medium

### Line Heights
- **Headers**: 1.2 - 1.3
- **Body Text**: 1.4 - 1.5
- **Tight Spacing**: 1.2 (UI elements)
- **Comfortable Reading**: 1.5 (long text)

## Color Usage

### Primary Actions
- **CTA Buttons**: Primary-500 background
- **Links**: Primary-600 text
- **Active States**: Primary-50 background

### Status Colors
- **Success**: Green for completed/settled
- **Warning**: Amber for budget alerts
- **Danger**: Red for over budget/urgent
- **Info**: Blue for neutral information

### Neutral Colors
- **Backgrounds**: Gray-50 to white
- **Text**: Gray-700 to gray-900
- **Borders**: Gray-200 to gray-300
- **Disabled**: Gray-300 to gray-400

## Animation & Transitions

### Page Transitions
- **Duration**: 300ms standard
- **Easing**: Ease-out for entrance
- **Direction**: Right-to-left for forward
- **Reverse**: Left-to-right for back

### Micro-interactions
- **Button Press**: 100ms scale animation
- **Card Hover**: 200ms shadow/lift effect
- **Loading**: Subtle rotation or pulse
- **Success**: Quick bounce animation

## Error States & Validation

### Input Validation
- **Error Color**: Red-500 border/text
- **Helper Text**: Red-600, 12px
- **Success**: Green-500 checkmark
- **Focus**: Primary-500 border

### Network Errors
- **Overlay**: Semi-transparent background
- **Message**: Clear error description
- **Action**: Retry button (primary)
- **Dismiss**: Close option (secondary)

## Loading States

### Skeleton Screens
- **Shape**: Match final component
- **Animation**: Subtle shimmer effect
- **Duration**: 1.5s infinite
- **Color**: Gray-200 to gray-300

### Spinners
- **Size**: 24px for buttons, 32px for content
- **Color**: Primary-500
- **Animation**: Smooth rotation
- **Background**: Optional white circle

This comprehensive wireframe system provides the foundation for implementing a consistent, user-friendly mobile experience across all TravelBuddies features.