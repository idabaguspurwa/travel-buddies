# Onboarding & Authentication Flow

## User Journey Overview

### Flow Objectives
- Create frictionless sign-up process for mobile users
- Establish trust through visual design and social proof
- Guide users to first trip creation within 5 minutes
- Support both individual and group onboarding scenarios

### User Flow Diagram
```
Launch App → Welcome Screen → Sign Up/Login → Email Verification → Profile Setup → First Trip Tutorial → Trip Creation → Dashboard
```

## Screen Specifications

### 1. Welcome Screen

**Purpose**: First impression and value proposition
**Mobile Dimensions**: 375px × 812px (iPhone X baseline)

#### Visual Elements
- **Background**: Ocean blue gradient (primary-500 to primary-700)
- **Hero Illustration**: Travel-themed 3D scene from Unicorn Studio
- **Logo**: TravelBuddies wordmark with airplane icon
- **Tagline**: "Plan amazing trips together, without the money drama"

#### Content Layout
```
┌─────────────────────────────────┐
│ [Status Bar]                    │
├─────────────────────────────────┤
│                                 │
│           [Logo]                │
│                                 │
│        [Hero Scene]             │
│                                 │
│   "Plan amazing trips           │
│    together, without the        │
│    money drama"                 │
│                                 │
│   ✓ Budget tracking             │
│   ✓ Shared planning             │
│   ✓ Split expenses              │
│                                 │
│   [Get Started]                 │
│                                 │
│   Already have an account?      │
│   [Sign In]                     │
└─────────────────────────────────┘
```

#### Typography
- Logo: **font-bold**, **text-3xl**, color white
- Tagline: **font-normal**, **text-lg**, color white
- Features: **font-medium**, **text-sm**, color white/90
- CTA Button: **font-semibold**, **text-base**, color primary-600

#### Interactive Elements
- **Get Started Button**: Primary button, full width, 48px height
- **Sign In Link**: Secondary link, coral accent color
- **Hero Animation**: Subtle floating motion using GSAP

### 2. Sign Up Screen

**Purpose**: New user registration
**Input Methods**: Email + Password, Google OAuth

#### Visual Layout
```
┌─────────────────────────────────┐
│ [← Back]        Sign Up         │
├─────────────────────────────────┤
│                                 │
│   Join TravelBuddies            │
│   Create your account           │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 📧 Email               │   │
│   └─────────────────────────┘   │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 🔒 Password            │   │
│   └─────────────────────────┘   │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 🔒 Confirm Password    │   │
│   └─────────────────────────┘   │
│                                 │
│   ☑️ I agree to Terms &         │
│      Privacy Policy             │
│                                 │
│   [Sign Up]                     │
│                                 │
│   ────────────────             │
│                                 │
│   [Continue with Google]       │
│                                 │
│   Already have account? [Sign In]│
└─────────────────────────────────┘
```

#### Component Specifications
- **Header**: Back button + centered title
- **Input Fields**:
  - Height: 48px
  - Border radius: 8px
  - Padding: 12px 16px
  - Border: 1px solid gray-200
  - Focus state: primary-500 border, primary-50 background
- **Icons**: 16px, positioned left inside inputs
- **Buttons**: Full width, 48px height

#### Validation States
- **Error**: Red border, error message below field
- **Success**: Green border, checkmark icon
- **Loading**: Spinner inside button, disabled state

### 3. Email Verification Screen

**Purpose**: Verify user email address
**UX Pattern**: Check email + automatic verification

#### Visual Design
```
┌─────────────────────────────────┐
│        Verify Your Email        │
├─────────────────────────────────┤
│                                 │
│      [Email Icon]               │
│                                 │
│   Check your inbox              │
│   We sent a verification link   │
│   to user@email.com             │
│                                 │
│   📧 Open your email app        │
│   🔗 Click the verification link│
│   🔄 Return to this app         │
│                                 │
│   [Resend Email]                │
│   [Change Email]                │
│                                 │
│   Didn't receive?               │
│   Check spam folder             │
└─────────────────────────────────┘
```

### 4. Profile Setup Screen

**Purpose**: Collect basic user information
**Required Fields**: Name, photo, travel preferences

#### Form Layout
```
┌─────────────────────────────────┐
│ [Skip]        Complete Profile   │
├─────────────────────────────────┤
│                                 │
│   [Add Photo]                   │
│    + Upload profile picture     │
│                                 │
│   ┌─────────────────────────┐   │
│   │ 👤 Your Name            │   │
│   └─────────────────────────┘   │
│                                 │
│   I'm a...                      │
│   ○ Budget-conscious planner   │
│   ○ Spontaneous adventurer     │
│   ○ Luxury traveler            │
│   ○ Family trip organizer      │
│                                 │
│   [Continue]                   │
└─────────────────────────────────┘
```

### 5. First Trip Tutorial

**Purpose**: Guide user to create first trip
**Pattern**: Interactive walkthrough with highlights

#### Tutorial Steps
1. **Welcome to Trip Spaces**: Highlight dashboard areas
2. **Set Your Budget**: Emphasize budget-first approach
3. **Invite Friends**: Show collaboration features
4. **Start Planning**: Navigate to trip creation

#### UI Elements
- **Overlay**: Semi-transparent black background
- **Spotlight**: Circular highlight around target element
- **Tooltip**: Speech bubble with instruction
- **Navigation**: Previous/Next buttons, Skip option

## Animation Specifications

### Page Transitions
```javascript
// GSAP Timeline for Welcome → Sign Up
const welcomeToSignup = gsap.timeline({
  onComplete: () => navigate('/signup')
});

welcomeToSignup
  .to('.hero-scene', {
    y: -50,
    opacity: 0,
    duration: 0.4,
    ease: "power2.inOut"
  })
  .to('.tagline', {
    y: 30,
    opacity: 0,
    duration: 0.3,
    ease: "power2.out"
  }, "-=0.2")
  .from('.signup-form', {
    y: 50,
    opacity: 0,
    duration: 0.5,
    ease: "back.out(1.7)"
  }, "-=0.1");
```

### Input Field Animations
```javascript
// Focus animation for input fields
gsap.to('.input-field:focus', {
  boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
  borderColor: "#3b82f6",
  duration: 0.2,
  ease: "power2.out"
});
```

### Button Hover States
```javascript
// Primary button hover effect
const buttonHover = gsap.timeline({paused: true});
buttonHover
  .to('.primary-button', {
    scale: 1.02,
    duration: 0.2,
    ease: "power2.out"
  })
  .to('.primary-button', {
    scale: 1,
    duration: 0.2,
    ease: "power2.in"
  });

// Event listeners
document.querySelector('.primary-button')
  .addEventListener('mouseenter', () => buttonHover.play())
  .addEventListener('mouseleave', () => buttonHover.reverse());
```

## Responsive Design

### Mobile (320px - 768px)
- Full-width buttons and inputs
- Single column layout
- Touch-friendly tap targets (min 44px)
- Keyboard avoidance on form fields

### Tablet (768px+)
- Centered form with max width 400px
- Larger typography
- More generous spacing

### Desktop (1024px+)
- Side-by-side layout for signup/login
- Enhanced visual elements
- Mouse hover states

## Accessibility Considerations

- **Color Contrast**: All text meets WCAG AA standards (4.5:1)
- **Focus Indicators**: Visible focus states for keyboard navigation
- **Screen Reader Support**: Proper labels and ARIA attributes
- **Touch Targets**: Minimum 44px × 44px for all interactive elements
- **Error Handling**: Clear error messages with inline validation

## Performance Guidelines

- **Image Optimization**: WebP format for hero illustrations
- **Animation Performance**: Use transform and opacity only
- **Bundle Size**: Lazy load non-critical illustrations
- **Network Conditions**: Optimized for 3G connections

## Error States & Edge Cases

### Network Errors
- Retry mechanism for failed requests
- Offline messaging
- Graceful degradation

### Input Validation
- Real-time validation feedback
- Clear error messages
- Prevention of invalid submissions

### OAuth Flow
- Loading states during authentication
- Error handling for failed OAuth
- Fallback to email signup

## Conversion Optimization

### Sign Up Flow
- Social proof elements ("10,000+ trips planned")
- Progressive profiling (collect info over time)
- Clear value proposition at each step

### First Trip Creation
- Contextual help and tooltips
- Default values to reduce cognitive load
- Success celebration animation

## Analytics & Tracking

### Key Events
1. app_launched
2. welcome_viewed
3. signup_started
4. signup_completed
5. email_verified
6. profile_completed
7. first_trip_created

### User Properties
- signup_method (email/google)
- user_type (from profile setup)
- time_to_first_trip
- onboarding_completion_rate