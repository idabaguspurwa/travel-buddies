# GSAP Animation Specifications for TravelBuddies

## Animation Philosophy

### Core Principles
1. **Purpose-Driven**: Every animation serves a functional purpose
2. **Performance First**: Maintain 60fps (16ms per frame) on all devices
3. **Subtle & Delightful**: Enhance UX without overwhelming users
4. **Brand Consistent**: Animations reflect TravelBuddies' friendly, trustworthy personality
5. **Accessibility Respecting**: Respect `prefers-reduced-motion` settings

### Performance Guidelines
- Use `transform` and `opacity` for optimal performance
- Avoid animating layout properties (`width`, `height`, `margin`, `padding`)
- Limit simultaneous animations to prevent frame drops
- Test on low-end devices (iPhone 8, Android mid-range)

## Animation Library Setup

### GSAP Configuration
```javascript
// lib/animations.js
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

// Register plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Global settings
gsap.defaults({
  ease: 'power2.out',
  duration: 0.3,
});

// Respect reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  gsap.globalTimeline.timeScale(0); // Disable animations
}

export { gsap };
```

## Core Animation Timelines

### App Load Animation
```javascript
// animations/app-load.js
export const appLoadAnimation = () => {
  const tl = gsap.timeline();

  // Staggered entrance for main app elements
  tl.from('.app-header', {
    y: -30,
    opacity: 0,
    duration: 0.6,
    ease: 'power2.out'
  })
  .from('.navigation-tabs', {
    y: 20,
    opacity: 0,
    duration: 0.5,
    ease: 'power2.out'
  }, '-=0.3')
  .from('.dashboard-cards', {
    scale: 0.9,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'back.out(1.7)'
  }, '-=0.2')
  .from('.activity-feed', {
    y: 30,
    opacity: 0,
    duration: 0.5,
    ease: 'power2.out'
  }, '-=0.1');

  return tl;
};
```

### Page Transitions
```javascript
// animations/page-transitions.js
export const pageTransition = {
  // Slide transition for forward navigation
  slideIn: (element, direction = 'right') => {
    const xOffset = direction === 'right' ? 100 : -100;

    return gsap.fromTo(element,
      {
        x: xOffset,
        opacity: 0
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.4,
        ease: 'power2.out'
      }
    );
  },

  // Slide transition for back navigation
  slideOut: (element, direction = 'left') => {
    const xOffset = direction === 'left' ? -100 : 100;

    return gsap.to(element, {
      x: xOffset,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in'
    });
  },

  // Fade transition for modal/dialog
  fadeIn: (element) => {
    return gsap.fromTo(element,
      {
        opacity: 0,
        scale: 0.95
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        ease: 'back.out(1.7)'
      }
    );
  },

  fadeOut: (element) => {
    return gsap.to(element, {
      opacity: 0,
      scale: 0.95,
      duration: 0.2,
      ease: 'power2.in'
    });
  }
};
```

## Component-Specific Animations

### Dashboard Animations
```javascript
// animations/dashboard.js
export const dashboardAnimations = {
  // Budget counter animation
  animateBudgetCounter: (element, targetValue) => {
    const duration = 1.5;
    const startValue = 0;

    return gsap.to({ value: startValue }, {
      value: targetValue,
      duration: duration,
      ease: 'power2.out',
      onUpdate: function() {
        element.textContent = formatCurrency(Math.round(this.targets()[0].value));
      }
    });
  },

  // Budget progress bar animation
  animateBudgetProgress: (progressBar, percentage) => {
    return gsap.fromTo(progressBar,
      {
        width: '0%'
      },
      {
        width: `${percentage}%`,
        duration: 1.2,
        ease: 'power2.out',
        onComplete: () => {
          // Add pulse effect when complete
          gsap.to(progressBar, {
            scale: 1.02,
            duration: 0.2,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut'
          });
        }
      }
    );
  },

  // Member card entrance animation
  animateMemberCards: (cards) => {
    return gsap.from(cards, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out'
    });
  },

  // Quick action cards hover effect
  setupQuickActionHover: (cards) => {
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          y: -4,
          scale: 1.02,
          duration: 0.2,
          ease: 'power2.out'
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          duration: 0.2,
          ease: 'power2.out'
        });
      });
    });
  }
};
```

### Idea Board Animations
```javascript
// animations/idea-board.js
export const ideaBoardAnimations = {
  // Idea card entrance animation
  animateIdeaCard: (card) => {
    return gsap.from(card, {
      y: 30,
      opacity: 0,
      duration: 0.5,
      ease: 'back.out(1.7)',
      onComplete: () => {
        // Subtle highlight animation
        gsap.to(card, {
          boxShadow: '0 0 20px rgba(59, 130, 246, 0.2)',
          duration: 0.5,
          yoyo: true,
          repeat: 1
        });
      }
    });
  },

  // Vote animation
  animateVote: (button, isVoting) => {
    if (isVoting) {
      return gsap.to(button, {
        scale: 1.2,
        duration: 0.1,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(button, {
            scale: 1,
            duration: 0.3,
            ease: 'elastic.out(1, 0.3)'
          });
        }
      });
    }
  },

  // Filter transition animation
  animateFilterTransition: (category) => {
    const cards = document.querySelectorAll('.idea-card');
    const activeCards = document.querySelectorAll(`.idea-card[data-category="${category}"]`);
    const inactiveCards = Array.from(cards).filter(card =>
      !activeCards.includes(card)
    );

    // Fade out inactive cards
    gsap.to(inactiveCards, {
      scale: 0.8,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        inactiveCards.forEach(card => card.style.display = 'none');

        // Fade in active cards
        activeCards.forEach((card, index) => {
          card.style.display = 'block';
          gsap.from(card, {
            scale: 0.8,
            opacity: 0,
            duration: 0.4,
            delay: index * 0.05,
            ease: 'back.out(1.7)'
          });
        });
      }
    });
  }
};
```

### Itinerary Animations
```javascript
// animations/itinerary.js
export const itineraryAnimations = {
  // Timeline item entrance
  animateTimelineItem: (item, index) => {
    return gsap.from(item, {
      x: -30,
      opacity: 0,
      duration: 0.5,
      delay: index * 0.1,
      ease: 'power2.out'
    });
  },

  // Day tab switching animation
  animateDaySwitch: (fromDay, toDay) => {
    const tl = gsap.timeline();

    tl.to(fromDay, {
      x: -20,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in'
    })
    .from(toDay, {
      x: 20,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.out'
    }, '-=0.1');

    return tl;
  },

  // Activity completion animation
  animateActivityComplete: (activityElement) => {
    const tl = gsap.timeline();

    // Add completion checkmark
    const checkmark = document.createElement('div');
    checkmark.className = 'completion-checkmark';
    checkmark.innerHTML = '✓';
    activityElement.appendChild(checkmark);

    tl.to(activityElement, {
      opacity: 0.7,
      scale: 0.98,
      duration: 0.3,
      ease: 'power2.out'
    })
    .from(checkmark, {
      scale: 0,
      rotation: -45,
      duration: 0.4,
      ease: 'back.out(1.7)'
    }, '-=0.1');

    return tl;
  },

  // Drag and drop feedback
  setupDragFeedback: (elements) => {
    elements.forEach(element => {
      element.addEventListener('dragstart', () => {
        gsap.to(element, {
          scale: 1.05,
          opacity: 0.8,
          duration: 0.2,
          ease: 'power2.out'
        });
      });

      element.addEventListener('dragend', () => {
        gsap.to(element, {
          scale: 1,
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    });
  }
};
```

### Expense Management Animations
```javascript
// animations/expenses.js
export const expenseAnimations = {
  // Expense card entrance
  animateExpenseCard: (card) => {
    return gsap.from(card, {
      y: 20,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.out'
    });
  },

  // Balance counter animation
  animateBalanceChange: (element, fromValue, toValue) => {
    const duration = 0.8;

    return gsap.to({ value: fromValue }, {
      value: toValue,
      duration: duration,
      ease: 'power2.out',
      onUpdate: function() {
        const currentValue = this.targets()[0].value;
        element.textContent = formatCurrency(Math.abs(Math.round(currentValue)));

        // Update color based on positive/negative
        if (currentValue > 0) {
          element.style.color = '#10b981'; // success color
        } else if (currentValue < 0) {
          element.style.color = '#ef4444'; // danger color
        } else {
          element.style.color = '#6b7280'; // gray color
        }
      }
    });
  },

  // Settlement visualization
  animateSettlementFlow: (settlements) => {
    const container = document.querySelector('.settlement-visualization');

    settlements.forEach((settlement, index) => {
      setTimeout(() => {
        // Create animated flow line
        const flowLine = document.createElement('div');
        flowLine.className = 'flow-line';
        container.appendChild(flowLine);

        gsap.fromTo(flowLine,
          {
            scaleX: 0,
            opacity: 0
          },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            transformOrigin: 'left center'
          }
        );
      }, index * 300);
    });
  }
};
```

### AI Chat Animations
```javascript
// animations/ai-chat.js
export const aiChatAnimations = {
  // Message bubble entrance
  animateMessageIn: (messageElement, isUser = false) => {
    const direction = isUser ? 20 : -20;

    return gsap.from(messageElement, {
      x: direction,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.out'
    });
  },

  // Typing indicator animation
  showTypingIndicator: () => {
    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    indicator.innerHTML = `
      <div class="message-avatar ai">🤖</div>
      <div class="message-bubble ai">
        <div class="typing-dots">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    `;

    const chatContainer = document.querySelector('.chat-messages');
    chatContainer.appendChild(indicator);

    // Animate typing dots
    gsap.to('.typing-dot', {
      y: -5,
      duration: 0.3,
      stagger: 0.1,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut'
    });

    // Scroll to bottom
    gsap.to(chatContainer, {
      scrollTop: chatContainer.scrollHeight,
      duration: 0.3,
      ease: 'power2.out'
    });

    return indicator;
  },

  hideTypingIndicator: (indicator) => {
    return gsap.to(indicator, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.out',
      onComplete: () => indicator.remove()
    });
  },

  // Streaming text animation
  animateStreamingText: (element, textStream) => {
    let fullText = '';

    textStream.on('data', (chunk) => {
      fullText += chunk;
      element.innerHTML = this.formatResponse(fullText);

      // Auto-scroll to bottom
      const chatContainer = element.closest('.chat-messages');
      gsap.to(chatContainer, {
        scrollTop: chatContainer.scrollHeight,
        duration: 0.2,
        ease: 'power2.out'
      });
    });
  },

  // Voice recording animation
  animateVoiceRecording: (button) => {
    return gsap.to(button, {
      scale: 1.05,
      boxShadow: '0 0 20px rgba(239, 68, 68, 0.4)',
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut'
    });
  },

  stopVoiceRecording: (button) => {
    return gsap.killTweensOf(button);
  }
};
```

## Micro-interactions

### Button Interactions
```javascript
// animations/micro-interactions.js
export const buttonAnimations = {
  // Press animation
  press: (button) => {
    return gsap.to(button, {
      scale: 0.95,
      duration: 0.1,
      ease: 'power2.out',
      onComplete: () => {
        gsap.to(button, {
          scale: 1,
          duration: 0.2,
          ease: 'elastic.out(1, 0.3)'
        });
      }
    });
  },

  // Success feedback
  success: (button) => {
    const tl = gsap.timeline();

    tl.to(button, {
      scale: 1.1,
      duration: 0.1,
      ease: 'power2.out'
    })
    .to(button, {
      scale: 1,
      duration: 0.3,
      ease: 'elastic.out(1, 0.3)'
    });

    return tl;
  },

  // Loading state
  loading: (button) => {
    const spinner = button.querySelector('.spinner');
    if (spinner) {
      return gsap.to(spinner, {
        rotation: 360,
        duration: 1,
        repeat: -1,
        ease: 'none'
      });
    }
  }
};
```

### Form Interactions
```javascript
export const formAnimations = {
  // Input focus animation
  inputFocus: (input) => {
    return gsap.to(input, {
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
      borderColor: '#3b82f6',
      duration: 0.2,
      ease: 'power2.out'
    });
  },

  inputBlur: (input) => {
    return gsap.to(input, {
      boxShadow: '0 0 0 0px transparent',
      borderColor: '#d1d5db',
      duration: 0.2,
      ease: 'power2.out'
    });
  },

  // Validation shake
  validationError: (input) => {
    return gsap.to(input, {
      x: [-5, 5, -5, 5, 0],
      duration: 0.5,
      ease: 'power2.inOut'
    });
  },

  // Success checkmark
  validationSuccess: (input) => {
    const checkmark = document.createElement('div');
    checkmark.className = 'validation-success';
    checkmark.innerHTML = '✓';
    input.parentElement.appendChild(checkmark);

    return gsap.from(checkmark, {
      scale: 0,
      duration: 0.3,
      ease: 'back.out(1.7)'
    });
  }
};
```

## Scroll Animations

### Parallax Effects
```javascript
// animations/scroll.js
export const scrollAnimations = {
  // Parallax background
  setupParallax: (element, speed = 0.5) => {
    return gsap.to(element, {
      yPercent: -50 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  },

  // Fade in on scroll
  fadeInOnScroll: (elements) => {
    elements.forEach(element => {
      gsap.from(element, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    });
  },

  // Staggered card reveal
  staggeredReveal: (container, selector) => {
    const elements = container.querySelectorAll(selector);

    gsap.from(elements, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: container,
        start: 'top 70%',
        toggleActions: 'play none none reverse'
      }
    });
  }
};
```

## Loading Animations

### Skeleton Loading
```javascript
// animations/loading.js
export const loadingAnimations = {
  // Skeleton shimmer effect
  shimmer: (element) => {
    const shimmer = document.createElement('div');
    shimmer.className = 'shimmer-overlay';
    element.appendChild(shimmer);

    return gsap.fromTo(shimmer,
      {
        x: '-100%'
      },
      {
        x: '100%',
        duration: 1.5,
        repeat: -1,
        ease: 'none'
      }
    );
  },

  // Pulse loading
  pulse: (element) => {
    return gsap.to(element, {
      opacity: 0.5,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut'
    });
  },

  // Content loading
  contentLoad: (element, content) => {
    const tl = gsap.timeline();

    // Fade out skeleton
    tl.to(element, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        // Update content
        element.innerHTML = content;

        // Fade in content
        gsap.from(element, {
          opacity: 0,
          y: 20,
          duration: 0.4,
          ease: 'power2.out'
        });
      }
    });

    return tl;
  }
};
```

## Performance Monitoring

### Animation Performance Tracker
```javascript
// animations/performance.js
export class AnimationPerformanceTracker {
  constructor() {
    this.frames = 0;
    this.startTime = null;
    this.lastFrameTime = null;
    this.threshold = 16.67; // 60fps threshold
  }

  start() {
    this.startTime = performance.now();
    this.lastFrameTime = this.startTime;
    this.frames = 0;
    this.track();
  }

  track() {
    const now = performance.now();
    const frameTime = now - this.lastFrameTime;

    this.frames++;
    this.lastFrameTime = now;

    // Log performance issues
    if (frameTime > this.threshold) {
      console.warn(`Frame drop detected: ${frameTime.toFixed(2)}ms (threshold: ${this.threshold}ms)`);
    }

    requestAnimationFrame(() => this.track());
  }

  stop() {
    const totalTime = performance.now() - this.startTime;
    const averageFrameTime = totalTime / this.frames;
    const fps = 1000 / averageFrameTime;

    console.log(`Animation Performance:`);
    console.log(`- Total frames: ${this.frames}`);
    console.log(`- Total time: ${totalTime.toFixed(2)}ms`);
    console.log(`- Average frame time: ${averageFrameTime.toFixed(2)}ms`);
    console.log(`- Average FPS: ${fps.toFixed(1)}`);
  }
}
```

### Animation Queue Manager
```javascript
// animations/queue.js
export class AnimationQueue {
  constructor(maxConcurrent = 3) {
    this.queue = [];
    this.running = [];
    this.maxConcurrent = maxConcurrent;
  }

  add(animation) {
    return new Promise((resolve, reject) => {
      this.queue.push({
        animation,
        resolve,
        reject
      });
      this.process();
    });
  }

  process() {
    if (this.running.length >= this.maxConcurrent || this.queue.length === 0) {
      return;
    }

    const { animation, resolve, reject } = this.queue.shift();

    this.running.push({ animation, resolve, reject });

    animation.then((result) => {
      this.running = this.running.filter(item => item.animation !== animation);
      resolve(result);
      this.process();
    }).catch((error) => {
      this.running = this.running.filter(item => item.animation !== animation);
      reject(error);
      this.process();
    });
  }
}
```

## Accessibility Considerations

### Reduced Motion Support
```javascript
// animations/accessibility.js
export const accessibilityAnimations = {
  // Check for reduced motion preference
  prefersReducedMotion: () => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  // Safe animation wrapper
  safeAnimation: (element, animationProps) => {
    if (this.prefersReducedMotion()) {
      // Provide instant changes instead of animations
      return gsap.set(element, animationProps);
    } else {
      return gsap.to(element, animationProps);
    }
  },

  // Respect focus preferences
  focusAnimation: (element) => {
    if (this.prefersReducedMotion()) {
      return gsap.set(element, { outline: '2px solid #3b82f6' });
    } else {
      return gsap.fromTo(element,
        { outlineWidth: 0 },
        {
          outlineWidth: 2,
          outlineColor: '#3b82f6',
          duration: 0.2
        }
      );
    }
  }
};
```

## Implementation Examples

### Complete Page Load Animation
```javascript
// examples/app-startup.js
import { gsap } from '../lib/animations';
import { appLoadAnimation } from '../animations/dashboard';
import { AnimationPerformanceTracker } from '../animations/performance';

export const initializeAppAnimations = () => {
  // Start performance tracking
  const tracker = new AnimationPerformanceTracker();
  tracker.start();

  // Run app load animation
  const tl = appLoadAnimation();

  tl.eventCallback('onComplete', () => {
    tracker.stop();

    // Set up ongoing animations
    setupMicroInteractions();
    setupScrollAnimations();
  });

  return tl;
};

const setupMicroInteractions = () => {
  // Button press animations
  document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
      gsap.to(button, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1
      });
    });
  });

  // Card hover effects
  document.querySelectorAll('.card-interactive').forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        y: -4,
        duration: 0.2,
        ease: 'power2.out'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        y: 0,
        duration: 0.2,
        ease: 'power2.out'
      });
    });
  });
};
```

This comprehensive animation system provides smooth, performant, and delightful interactions throughout the TravelBuddies application while maintaining accessibility and performance standards.