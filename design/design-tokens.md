# TravelBuddies Design Tokens

## Color Palette

### Primary Colors
```css
/* Ocean Blue - Primary brand color */
--primary-50: #eff6ff
--primary-100: #dbeafe
--primary-200: #bfdbfe
--primary-300: #93c5fd
--primary-400: #60a5fa
--primary-500: #3b82f6    /* Main primary */
--primary-600: #2563eb
--primary-700: #1d4ed8
--primary-800: #1e40af
--primary-900: #1e3a8a

/* Coral - Secondary brand color */
--secondary-50: #fef2f2
--secondary-100: #fee2e2
--secondary-200: #fecaca
--secondary-300: #fca5a5
--secondary-400: #f87171
--secondary-500: #ef4444    /* Main secondary */
--secondary-600: #dc2626
--secondary-700: #b91c1c
--secondary-800: #991b1b
--secondary-900: #7f1d1d
```

### Semantic Colors
```css
/* Success - Budget on track */
--success-50: #ecfdf5
--success-500: #10b981
--success-600: #059669

/* Warning - Budget alerts */
--warning-50: #fffbeb
--warning-500: #f59e0b
--warning-600: #d97706

/* Danger - Overspending */
--danger-50: #fef2f2
--danger-500: #ef4444
--danger-600: #dc2626

/* Info - Notifications */
--info-50: #eff6ff
--info-500: #3b82f6
--info-600: #2563eb
```

### Neutral Colors
```css
/* Grayscale for text and backgrounds */
--gray-50: #f9fafb    /* Light backgrounds */
--gray-100: #f3f4f6   /* Card backgrounds */
--gray-200: #e5e7eb   /* Borders */
--gray-300: #d1d5db   /* Disabled states */
--gray-400: #9ca3af   /* Placeholder text */
--gray-500: #6b7280   /* Secondary text */
--gray-600: #4b5563   /* Primary text */
--gray-700: #374151   /* Headings */
--gray-800: #1f2937   /* Dark headings */
--gray-900: #111827   /* Important text */

/* White and Black */
--white: #ffffff
--black: #000000
```

## Typography

### Font Family
```css
/* System font stack for performance */
--font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--font-mono: "SF Mono", Monaco, Inconsolata, "Roboto Mono", monospace;
```

### Font Sizes (Mobile-Optimized)
```css
/* Scale optimized for mobile readability */
--text-xs: 0.75rem;     /* 12px - Labels, captions */
--text-sm: 0.875rem;    /* 14px - Secondary text */
--text-base: 1rem;      /* 16px - Body text */
--text-lg: 1.125rem;    /* 18px - Emphasized text */
--text-xl: 1.25rem;     /* 20px - Small headings */
--text-2xl: 1.5rem;     /* 24px - Section headings */
--text-3xl: 1.875rem;   /* 30px - Page titles */
--text-4xl: 2.25rem;    /* 36px - Hero titles */
```

### Font Weights
```css
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### Line Heights
```css
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

## Spacing Scale

### Base 4px Grid System
```css
--space-0: 0;
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-5: 1.25rem;  /* 20px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-10: 2.5rem;  /* 40px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-20: 5rem;    /* 80px */
--space-24: 6rem;    /* 96px */
```

## Border Radius

```css
--radius-none: 0;
--radius-sm: 0.125rem;    /* 2px - Small elements */
--radius-base: 0.25rem;   /* 4px - Default */
--radius-md: 0.375rem;    /* 6px - Cards */
--radius-lg: 0.5rem;      /* 8px - Large cards */
--radius-xl: 0.75rem;     /* 12px - Buttons */
--radius-2xl: 1rem;       /* 16px - Special elements */
--radius-full: 9999px;    /* Avatars, pills */
```

## Shadows

### Elevation System
```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-base: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
```

## Breakpoints

### Mobile-First Responsive Design
```css
--breakpoint-sm: 640px;   /* Large phones */
--breakpoint-md: 768px;   /* Tablets */
--breakpoint-lg: 1024px;  /* Small desktops */
--breakpoint-xl: 1280px;  /* Desktops */
--breakpoint-2xl: 1536px; /* Large desktops */
```

## Z-Index Scale

```css
--z-dropdown: 1000;
--z-sticky: 1020;
--z-fixed: 1030;
--z-modal-backdrop: 1040;
--z-modal: 1050;
--z-popover: 1060;
--z-tooltip: 1070;
--z-toast: 1080;
```

## Animation Durations

```css
--duration-75: 75ms;
--duration-100: 100ms;
--duration-150: 150ms;
--duration-200: 200ms;
--duration-300: 300ms;
--duration-500: 500ms;
--duration-700: 700ms;
--duration-1000: 1000ms;
```

## Easing Functions

```css
/* Natural movement curves */
--ease-linear: linear;
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);

/* Custom curves for brand feel */
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
--ease-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94);
```

## Budget-Specific Colors

### Budget Status Indicators
```css
/* Budget health colors */
--budget-excellent: #10b981;    /* Green - Under 60% spent */
--budget-good: #3b82f6;         /* Blue - 60-80% spent */
--budget-warning: #f59e0b;      /* Amber - 80-95% spent */
--budget-danger: #ef4444;       /* Red - Over 95% spent */
--budget-overspent: #dc2626;    /* Dark Red - Over budget */
```

### Expense Categories
```css
--category-accommodation: #8b5cf6;    /* Purple */
--category-transportation: #3b82f6;   /* Blue */
--category-food: #f59e0b;             /* Amber */
--category-activities: #10b981;       /* Green */
--category-shopping: #ec4899;         /* Pink */
--category-other: #6b7280;            /* Gray */
```

## Component-Specific Tokens

### Button Heights
```css
--button-sm: 2rem;    /* 32px */
--button-md: 2.5rem;  /* 40px */
--button-lg: 3rem;    /* 48px */
```

### Input Heights
```css
--input-sm: 2rem;     /* 32px */
--input-md: 2.5rem;   /* 40px */
--input-lg: 3rem;     /* 48px */
```

### Card Padding
```css
--card-padding-sm: 1rem;   /* 16px */
--card-padding-md: 1.5rem; /* 24px */
--card-padding-lg: 2rem;   /* 32px */
```