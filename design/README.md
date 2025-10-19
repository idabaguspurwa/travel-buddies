# TravelBuddies Design System

## Overview
This design system defines the visual language, component specifications, and interaction patterns for TravelBuddies - a mobile-first collaborative travel planning application.

## Design Philosophy
- **Mobile-First**: All designs prioritize mobile experience (320px - 768px) and scale up
- **Collaborative Focus**: UI elements encourage group interaction and transparency
- **Budget-Conscious**: Financial information is presented clearly and accessibly
- **Joyful Planning**: Design evokes excitement and reduces travel planning stress
- **Accessibility First**: WCAG 2.1 AA compliance throughout

## Structure
```
design/
├── README.md                 # This file
├── design-tokens.md          # Colors, typography, spacing
├── components/               # Component specifications
├── flows/                    # User flow diagrams
├── wireframes/               # Mobile wireframes
├── animations.md             # GSAP animation specifications
└── tailwind-config.md        # Implementation tokens
```

## Core Technologies
- **UI Framework**: Shadcn/UI (customized with Tailwind)
- **Animations**: GSAP (performance-optimized <16ms per frame)
- **3D Elements**: Unicorn Studio (for enhanced storytelling)
- **Icons**: Lucide React (integrated with Shadcn)

## Design Principles
1. **Clarity Over Density**: Information hierarchy guides users naturally
2. **Budget Transparency**: Financial states are always visible and intuitive
3. **Collaborative Signals**: Clear indicators of group activity and contributions
4. **Progressive Disclosure**: Complex features revealed through guided flows
5. **Delightful Microinteractions**: Subtle animations that enhance engagement

## Mobile Viewport Targets
- **Minimum**: 320px (iPhone SE)
- **Optimal**: 375px - 414px (iPhone 12/13/14 series)
- **Tablet**: 768px+ (iPad Mini and larger)
- **Desktop**: 1024px+ (Scaled-up mobile experience)

## Color Psychology
- **Primary (Ocean Blue)**: Trust, stability, reliability
- **Secondary (Coral)**: Excitement, enthusiasm, social connection
- **Success (Emerald)**: Budget on track, positive outcomes
- **Warning (Amber)**: Budget alerts, attention needed
- **Danger (Rose)**: Overspending, urgent notifications

## Typography Scale
Optimized for readability on mobile devices with adequate contrast ratios and comfortable line heights.

## Animation Guidelines
- **Duration**: 200-500ms for most transitions
- **Easing**: Custom cubic-bezier curves for natural movement
- **Performance**: GPU-accelerated transforms only
- **Purpose**: Animations should guide attention, not distract