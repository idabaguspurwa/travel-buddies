# Tailwind CSS Configuration & Implementation Tokens

## Tailwind Config Setup

### Base Configuration
```javascript
// tailwind.config.js
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Custom colors from design tokens
      colors: {
        // Brand colors
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        secondary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        // Semantic colors
        success: {
          50: '#ecfdf5',
          500: '#10b981',
          600: '#059669',
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b',
          600: '#d97706',
        },
        danger: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
        },
        info: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
        },
        // Budget status colors
        budget: {
          excellent: '#10b981',
          good: '#3b82f6',
          warning: '#f59e0b',
          danger: '#ef4444',
          overspent: '#dc2626',
        },
        // Category colors
        category: {
          accommodation: '#8b5cf6',
          transportation: '#3b82f6',
          food: '#f59e0b',
          activities: '#10b981',
          shopping: '#ec4899',
          other: '#6b7280',
        }
      },
      // Custom font family
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['"SF Mono"', 'Monaco', 'Inconsolata', '"Roboto Mono"', 'monospace'],
      },
      // Custom spacing
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      // Custom border radius
      borderRadius: {
        '4xl': '2rem',
      },
      // Custom shadows
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      // Custom animation durations
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
      },
      // Custom animation timing functions
      transitionTimingFunction: {
        'bounce-out': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      // Custom backdrop blur
      backdropBlur: {
        xs: '2px',
      },
      // Custom aspect ratios
      aspectRatio: {
        '4/3': '4 / 3',
        '3/2': '3 / 2',
        '2/3': '2 / 3',
        '9/16': '9 / 16',
      },
    },
  },
  plugins: [
    // Custom plugins for TravelBuddies specific utilities
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}
```

## Custom Component Classes

### Base Component Styles
```css
/* components/ui/base.css */
@layer components {
  /* Button base styles */
  .btn {
    @apply inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed;
  }

  .btn-primary {
    @apply bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500 active:scale-[0.98];
  }

  .btn-secondary {
    @apply bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-500 border border-gray-300;
  }

  .btn-ghost {
    @apply text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:ring-gray-500;
  }

  .btn-sm {
    @apply px-3 py-1.5 text-xs;
  }

  .btn-lg {
    @apply px-6 py-3 text-base;
  }

  /* Card base styles */
  .card {
    @apply bg-white rounded-xl shadow-card border border-gray-100 transition-all duration-200;
  }

  .card-hover {
    @apply hover:shadow-card-hover hover:-translate-y-1;
  }

  .card-interactive {
    @apply cursor-pointer active:scale-[0.98];
  }

  /* Input base styles */
  .input {
    @apply block w-full px-3 py-2 text-base border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200;
  }

  .input-error {
    @apply border-red-300 focus:ring-red-500;
  }

  /* Budget indicator styles */
  .budget-indicator {
    @apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium;
  }

  .budget-excellent {
    @apply bg-success-100 text-success-800;
  }

  .budget-good {
    @apply bg-primary-100 text-primary-800;
  }

  .budget-warning {
    @apply bg-warning-100 text-warning-800;
  }

  .budget-danger {
    @apply bg-danger-100 text-danger-800;
  }

  /* Message bubble styles */
  .message-bubble {
    @apply max-w-[75%] px-4 py-2 rounded-2xl break-words;
  }

  .message-user {
    @apply bg-primary-500 text-white rounded-br-sm;
  }

  .message-ai {
    @apply bg-gray-100 text-gray-800 rounded-bl-sm;
  }

  /* Timeline styles */
  .timeline-item {
    @apply relative pl-8 pb-6;
  }

  .timeline-item::before {
    @apply absolute left-0 top-2 w-2 h-2 bg-primary-500 rounded-full;
    content: '';
  }

  .timeline-item::after {
    @apply absolute left-1 top-4 w-0.5 h-full bg-gray-200;
    content: '';
  }

  /* Expense category badges */
  .category-badge {
    @apply inline-flex items-center px-2 py-1 rounded-md text-xs font-medium;
  }

  .category-accommodation {
    @apply bg-purple-100 text-purple-800;
  }

  .category-transportation {
    @apply bg-blue-100 text-blue-800;
  }

  .category-food {
    @apply bg-amber-100 text-amber-800;
  }

  .category-activities {
    @apply bg-green-100 text-green-800;
  }

  .category-shopping {
    @apply bg-pink-100 text-pink-800;
  }

  .category-other {
    @apply bg-gray-100 text-gray-800;
  }
}
```

## Responsive Design Utilities

### Mobile-First Breakpoints
```css
/* Responsive utilities */
@layer utilities {
  /* Safe area utilities for iPhone X+ */
  .safe-top {
    padding-top: env(safe-area-inset-top);
  }

  .safe-bottom {
    padding-bottom: env(safe-area-inset-bottom);
  }

  .safe-left {
    padding-left: env(safe-area-inset-left);
  }

  .safe-right {
    padding-right: env(safe-area-inset-right);
  }

  /* Touch-friendly sizing */
  .touch-target {
    @apply min-h-[44px] min-w-[44px];
  }

  /* Hide scrollbar but keep functionality */
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }

  /* Text truncation utilities */
  .truncate-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .truncate-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* Custom focus styles for better mobile UX */
  .focus-mobile {
    @apply focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2;
  }

  /* Status utilities */
  .status-online {
    @apply relative;
  }

  .status-online::after {
    @apply absolute top-0 right-0 w-2 h-2 bg-success-500 rounded-full ring-2 ring-white;
    content: '';
  }

  .status-away {
    @apply relative;
  }

  .status-away::after {
    @apply absolute top-0 right-0 w-2 h-2 bg-warning-500 rounded-full ring-2 ring-white;
    content: '';
  }

  .status-offline {
    @apply relative;
  }

  .status-offline::after {
    @apply absolute top-0 right-0 w-2 h-2 bg-gray-400 rounded-full ring-2 ring-white;
    content: '';
  }
}
```

## Animation Utilities

### GSAP Integration Classes
```css
/* Animation utilities for GSAP */
@layer utilities {
  /* Entrance animations */
  .animate-fade-in {
    opacity: 0;
  }

  .animate-slide-up {
    transform: translateY(20px);
    opacity: 0;
  }

  .animate-slide-right {
    transform: translateX(-20px);
    opacity: 0;
  }

  .animate-scale-in {
    transform: scale(0.9);
    opacity: 0;
  }

  /* Loading states */
  .animate-pulse-slow {
    animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  /* Shimmer loading effect */
  .shimmer {
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.4),
      transparent
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }

  @keyframes shimmer {
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
    }
  }

  /* Typing indicator animation */
  .typing-dot {
    animation: typing 1.4s infinite;
  }

  .typing-dot:nth-child(2) {
    animation-delay: 0.2s;
  }

  .typing-dot:nth-child(3) {
    animation-delay: 0.4s;
  }

  @keyframes typing {
    0%, 60%, 100% {
      transform: translateY(0);
    }
    30% {
      transform: translateY(-10px);
    }
  }

  /* Success animation */
  .success-checkmark {
    animation: success-bounce 0.6s ease-out;
  }

  @keyframes success-bounce {
    0% {
      transform: scale(0) rotate(45deg);
    }
    50% {
      transform: scale(1.2) rotate(45deg);
    }
    100% {
      transform: scale(1) rotate(45deg);
    }
  }

  /* Error shake animation */
  .error-shake {
    animation: shake 0.5s ease-in-out;
  }

  @keyframes shake {
    0%, 100% {
      transform: translateX(0);
    }
    10%, 30%, 50%, 70%, 90% {
      transform: translateX(-2px);
    }
    20%, 40%, 60%, 80% {
      transform: translateX(2px);
    }
  }
}
```

## Theme Variables

### CSS Custom Properties
```css
/* styles/theme.css */
:root {
  /* Budget status colors */
  --budget-excellent: #10b981;
  --budget-good: #3b82f6;
  --budget-warning: #f59e0b;
  --budget-danger: #ef4444;
  --budget-overspent: #dc2626;

  /* Animation durations */
  --duration-fast: 200ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;

  /* Custom easing functions */
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94);

  /* Z-index scale */
  --z-dropdown: 1000;
  --z-sticky: 1020;
  --z-fixed: 1030;
  --z-modal-backdrop: 1040;
  --z-modal: 1050;
  --z-popover: 1060;
  --z-tooltip: 1070;
  --z-toast: 1080;

  /* Component heights */
  --button-sm: 2rem;
  --button-md: 2.5rem;
  --button-lg: 3rem;

  --input-sm: 2rem;
  --input-md: 2.5rem;
  --input-lg: 3rem;

  /* Card padding */
  --card-padding-sm: 1rem;
  --card-padding-md: 1.5rem;
  --card-padding-lg: 2rem;
}

/* Dark theme support */
@media (prefers-color-scheme: dark) {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  :root {
    --border: 0 0% 0%;
    --input: 0 0% 0%;
  }
}
```

## Component Implementation Examples

### Button Component
```jsx
// components/ui/button.jsx
import React from 'react';
import { cn } from '../../lib/utils';

const buttonVariants = {
  variant: {
    default: 'btn btn-primary',
    destructive: 'btn bg-danger-500 text-white hover:bg-danger-600 focus:ring-danger-500',
    outline: 'btn border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-primary-500',
    secondary: 'btn btn-secondary',
    ghost: 'btn btn-ghost',
    link: 'btn text-primary-600 underline-offset-4 hover:underline focus:ring-primary-500',
  },
  size: {
    default: '',
    sm: 'btn-sm',
    lg: 'btn-lg',
    icon: 'h-9 w-9',
  },
};

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => {
  return (
    <button
      className={cn(
        buttonVariants.variant[variant],
        buttonVariants.size[size],
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Button.displayName = 'Button';

export { Button, buttonVariants };
```

### Card Component
```jsx
// components/ui/card.jsx
import React from 'react';
import { cn } from '../../lib/utils';

const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('card', className)}
    {...props}
  />
));

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-1.5 p-6', className)}
    {...props}
  />
));

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-lg font-semibold leading-none tracking-tight', className)}
    {...props}
  />
));

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-gray-600', className)}
    {...props}
  />
));

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('p-6 pt-0', className)}
    {...props}
  />
));

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center p-6 pt-0', className)}
    {...props}
  />
));

Card.displayName = 'Card';
CardHeader.displayName = 'CardHeader';
CardTitle.displayName = 'CardTitle';
CardDescription.displayName = 'CardDescription';
CardContent.displayName = 'CardContent';
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
```

### Input Component
```jsx
// components/ui/input.jsx
import React from 'react';
import { cn } from '../../lib/utils';

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        'input',
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export { Input };
```

## Utility Functions

### CN Function for Class Merging
```javascript
// lib/utils.js
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
```

### Currency Formatting
```javascript
// lib/currency.js
export function formatCurrency(amount, currency = 'IDR') {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function parseCurrency(value) {
  // Remove currency symbols and formatting
  const cleanValue = value.replace(/[^\d]/g, '');
  return parseInt(cleanValue, 10) || 0;
}
```

### Date Formatting
```javascript
// lib/date.js
export function formatDate(date, options = {}) {
  const defaultOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };

  return new Intl.DateTimeFormat('en-US', { ...defaultOptions, ...options }).format(date);
}

export function formatTime(date) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

export function formatRelativeTime(date) {
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  return `${Math.floor(diffInSeconds / 86400)}d ago`;
}
```

## Performance Optimizations

### Tree Shaking Configuration
```javascript
// Ensure only used styles are included
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  safelist: [
    // Add patterns that can't be detected statically
    /^bg-/,
    /^text-/,
    /^border-/,
  ],
  // ... rest of config
}
```

### PurgeCSS Configuration
```javascript
// PostCSS config for production
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
    ...(process.env.NODE_ENV === 'production' && {
      '@fullhuman/postcss-purgecss': {
        content: [
          './pages/**/*.{js,ts,jsx,tsx}',
          './components/**/*.{js,ts,jsx,tsx}',
          './app/**/*.{js,ts,jsx,tsx}',
        ],
        defaultExtractor: content => content.match(/[\w-/:]+(?<!:)/g) || [],
        safelist: [
          // Animation classes
          'animate-fade-in',
          'animate-slide-up',
          'animate-slide-right',
          'animate-scale-in',
        ],
      },
    }),
  },
}
```

This comprehensive Tailwind configuration provides a solid foundation for implementing the TravelBuddies design system with consistent styling, responsive design, and smooth animations while maintaining performance and developer productivity.