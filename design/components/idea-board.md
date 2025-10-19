# Collaborative Idea Board

## Overview

The Idea Board is a collaborative space where trip members can suggest activities, restaurants, accommodations, and experiences. It serves as a brainstorming hub where ideas are collected, discussed, voted on, and eventually moved to the official itinerary.

## Mobile Layout (375px × 812px baseline)

### Header Section
```
┌─────────────────────────────────┐
│ [← Back]    💡 Ideas    [Filter]│
│ 8 active ideas • Budget: Rp 1.8M │
├─────────────────────────────────┤
```

### Filter & Sort Bar
```
┌─────────────────────────────────┐
│ 🔍 [Search ideas...]            │
│                                 │
│ [All] [Activities] [Food] [Stay]│
│                                 │
│ Sort: [Most Popular ▼]          │
└─────────────────────────────────┘
```

### Idea Cards Grid
```
┌─────────────────────────────────┐
│ ┌─────────────────────────────┐ │
│ │ 🏄‍♂️ Surfing Lesson         │ │
│ │ by Budi • 2h ago           │ │
│ │                             │ │
│ │ ⭐ 4.8 • Rp 450,000/person  │ │
│ │                             │ │
│ │ 👍 3     💬 2     ✅ Add    │ │
│ │    to itinerary            │ │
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
└─────────────────────────────────┘
```

### Floating Action Button
```
┌─────────────────────────────────┐
│                                 │
│                                 │
│                     [➕ Add]   │
│                        Idea     │
└─────────────────────────────────┘
```

## Component Specifications

### Idea Card Component

#### Card Structure
```css
.idea-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid var(--gray-100);
  transition: all 0.3s ease;
}

.idea-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.idea-card.popular {
  border-color: var(--primary-300);
  background: linear-gradient(to bottom right, var(--primary-50), white);
}
```

#### Category Icons & Colors
```css
.category-activities { color: var(--category-activities); /* Green */ }
.category-food { color: var(--category-food); /* Amber */ }
.category-accommodation { color: var(--category-accommodation); /* Purple */ }
.category-transportation { color: var(--category-transportation); /* Blue */ }
.category-shopping { color: var(--category-shopping); /* Pink */ }
.category-other { color: var(--category-other); /* Gray */ }
```

#### Voting System
```css
.vote-buttons {
  display: flex;
  gap: 16px;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid var(--gray-100);
}

.vote-button {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 20px;
  background: var(--gray-50);
  border: 1px solid var(--gray-200);
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.vote-button:hover {
  background: var(--primary-50);
  border-color: var(--primary-300);
  color: var(--primary-600);
}

.vote-button.voted {
  background: var(--primary-500);
  color: white;
  border-color: var(--primary-500);
}
```

### Add Idea Modal

#### Modal Layout
```
┌─────────────────────────────────┐
│ [×] Add New Idea                │
├─────────────────────────────────┤
│                                 │
│ 📝 Idea Details                 │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 💡 What's your idea?        │ │
│ │ "Sunset dinner at beach...  │ │
│ └─────────────────────────────┘ │
│                                 │
│ 🏷️ Category                     │
│ ◉ Activities ○ Food ○ Stay      │
│ ○ Transport ○ Shopping ○ Other   │
│                                 │
│ 💰 Estimated Cost               │
│ ┌─────────────────────────────┐ │
│ │ Rp 0 / person               │ │
│ └─────────────────────────────┘ │
│                                 │
│ 📍 Location (Optional)          │
│ ┌─────────────────────────────┐ │
│ │ 🔍 Search location...       │ │
│ └─────────────────────────────┘ │
│                                 │
│ 📷 Add Photo (Optional)         │
│ ┌─────────────────────────────┐ │
│ │      📷 + Add Photo         │ │
│ └─────────────────────────────┘ │
│                                 │
│               [Post Idea]       │
└─────────────────────────────────┘
```

#### Form Validation
```javascript
const ideaValidation = {
  title: {
    required: true,
    minLength: 3,
    maxLength: 100,
    message: "Idea title must be between 3-100 characters"
  },
  category: {
    required: true,
    message: "Please select a category"
  },
  cost: {
    required: false,
    min: 0,
    max: 10000000,
    message: "Cost must be between Rp 0 - Rp 10,000,000"
  }
};
```

### Filter & Sort System

#### Filter Chips
```css
.filter-chips {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 8px 0;
  -webkit-overflow-scrolling: touch;
}

.filter-chip {
  padding: 8px 16px;
  border-radius: 20px;
  background: var(--gray-100);
  border: 1px solid var(--gray-200);
  white-space: nowrap;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.filter-chip.active {
  background: var(--primary-500);
  color: white;
  border-color: var(--primary-500);
}
```

#### Sort Options
```javascript
const sortOptions = {
  popular: 'Most Popular',
  recent: 'Recently Added',
  lowCost: 'Lowest Cost',
  highCost: 'Highest Cost',
  mostComments: 'Most Discussed'
};
```

## Interactive Features

### Vote Animation
```javascript
// Animate vote button interaction
const animateVote = (button) => {
  gsap.to(button, {
    scale: 1.2,
    duration: 0.1,
    ease: "power2.out",
    onComplete: () => {
      gsap.to(button, {
        scale: 1,
        duration: 0.2,
        ease: "elastic.out(1, 0.3)"
      });
    }
  });

  // Animate vote count
  const countElement = button.querySelector('.vote-count');
  const currentCount = parseInt(countElement.textContent);
  const newCount = button.classList.contains('voted') ? currentCount - 1 : currentCount + 1;

  gsap.to(countElement, {
    textContent: newCount,
    duration: 0.3,
    ease: "power2.out",
    snap: { textContent: 1 }
  });
};
```

### Idea Card Swipe Actions
```javascript
// Swipe to add to itinerary
const setupSwipeActions = () => {
  const ideaCards = document.querySelectorAll('.idea-card');

  ideaCards.forEach(card => {
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    card.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
      card.style.transition = 'none';
    });

    card.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      currentX = e.touches[0].clientX;
      const deltaX = currentX - startX;

      if (deltaX < -50) {
        card.style.transform = `translateX(${deltaX}px)`;
      }
    });

    card.addEventListener('touchend', (e) => {
      isDragging = false;
      card.style.transition = 'transform 0.3s ease';

      if (currentX < startX - 100) {
        // Add to itinerary
        addToItinerary(card.dataset.ideaId);
        gsap.to(card, {
          x: -375,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => card.remove()
        });
      } else {
        card.style.transform = 'translateX(0)';
      }
    });
  });
};
```

### Real-time Collaboration
```javascript
// Animate new idea appearing
const animateNewIdea = (ideaCard) => {
  gsap.from(ideaCard, {
    y: 50,
    opacity: 0,
    duration: 0.5,
    ease: "back.out(1.7)",
    onComplete: () => {
      // Pulse notification
      gsap.to(ideaCard, {
        boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)",
        duration: 0.5,
        yoyo: true,
        repeat: 1
      });
    }
  });
};

// Live vote updates
const updateVoteCount = (ideaId, newCount) => {
  const voteButton = document.querySelector(`[data-idea-id="${ideaId}"] .vote-button`);
  const countElement = voteButton.querySelector('.vote-count');

  gsap.to(countElement, {
    scale: 1.3,
    duration: 0.2,
    ease: "power2.out",
    onComplete: () => {
      countElement.textContent = newCount;
      gsap.to(countElement, {
        scale: 1,
        duration: 0.3,
        ease: "elastic.out(1, 0.3)"
      });
    }
  });
};
```

## Responsive Design

### Mobile (320px - 768px)
- **Layout**: Single column scrollable feed
- **Cards**: Full width with padding
- **FAB**: Fixed bottom right corner
- **Filters**: Horizontal scrollable chips
- **Modal**: Full-screen overlay

### Tablet (768px+)
- **Layout**: 2-column grid for idea cards
- **Cards**: Slightly larger with more breathing room
- **Filters**: Multi-row layout
- **Modal**: Centered with backdrop
- **Sidebar**: Category filters on left

### Desktop (1024px+)
- **Layout**: 3-4 column grid
- **Cards**: Hover states with more information
- **Filters**: Sidebar with advanced filters
- **Modal**: Larger with split layout
- **Keyboard**: Keyboard shortcuts for power users

## Animation Specifications

### Board Load Animation
```javascript
// Staggered card appearance
const animateBoardLoad = () => {
  gsap.from('.idea-card', {
    y: 30,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1,
    ease: "power2.out"
  });
};
```

### Filter Transition
```javascript
// Smooth category filtering
const filterIdeas = (category) => {
  const cards = document.querySelectorAll('.idea-card');
  const activeCards = document.querySelectorAll(`.idea-card[data-category="${category}"]`);

  // Hide non-matching cards
  cards.forEach(card => {
    if (card.dataset.category !== category) {
      gsap.to(card, {
        scale: 0.8,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in"
      });
    }
  });

  // Show matching cards
  setTimeout(() => {
    cards.forEach(card => {
      if (card.dataset.category === category) {
        gsap.from(card, {
          scale: 0.8,
          opacity: 0,
          duration: 0.4,
          ease: "back.out(1.7)"
        });
      } else {
        card.style.display = 'none';
      }
    });
  }, 300);
};
```

### Add Idea Success
```javascript
// Celebrate new idea addition
const celebrateNewIdea = () => {
  const celebration = gsap.timeline();

  celebration
    .from('.success-checkmark', {
      scale: 0,
      duration: 0.4,
      ease: "back.out(1.7)"
    })
    .from('.success-message', {
      y: -20,
      opacity: 0,
      duration: 0.3,
      ease: "power2.out"
    }, "-=0.2")
    .to('.success-modal', {
      opacity: 0,
      y: 20,
      duration: 0.3,
      ease: "power2.in",
      delay: 1.5
    });
};
```

## State Management

### Idea States
- **draft**: Being created by user
- **active**: Visible to all members
- **popular**: High engagement threshold
- **hidden**: Removed by organizer
- **archived**: Moved to itinerary

### Vote States
- **neutral**: User hasn't voted
- **upvoted**: User voted positively
- **downvoted**: User voted negatively (if enabled)

### Filter States
- **category**: Selected category filter
- **search**: Active search query
- **sort**: Current sort option
- **price_range**: Cost filter range

## Performance Optimization

### Virtual Scrolling
```javascript
// Only render visible ideas for large lists
const VirtualScroll = {
  itemHeight: 140,
  containerHeight: 600,
  renderWindow: 5, // Number of items to render beyond visible area

  getVisibleItems: (scrollTop, allItems) => {
    const startIndex = Math.floor(scrollTop / this.itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(this.containerHeight / this.itemHeight) + this.renderWindow,
      allItems.length
    );

    return allItems.slice(startIndex, endIndex);
  }
};
```

### Image Lazy Loading
```javascript
// Lazy load idea images
const lazyLoadImages = () => {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll('.idea-image[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
};
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Semantic structure for idea cards -->
<article class="idea-card" role="article" aria-label="Idea: Surfing Lesson">
  <header>
    <h3>Surfing Lesson</h3>
    <p>Submitted by Budi, 2 hours ago</p>
  </header>

  <section aria-label="Details">
    <p>Rating: 4.8 out of 5 stars</p>
    <p>Estimated cost: Rp 450,000 per person</p>
  </section>

  <footer aria-label="Actions">
    <button aria-label="Upvote this idea (3 votes)">
      👍 3 votes
    </button>
    <button aria-label="View comments (2 comments)">
      💬 2 comments
    </button>
    <button aria-label="Add to itinerary">
      ✅ Add to itinerary
    </button>
  </footer>
</article>
```

### Keyboard Navigation
- **Tab Order**: Logical progression through cards
- **Card Focus**: Visible focus indicator
- **Actions**: Space/Enter to activate buttons
- **Shortcuts**: 'N' for new idea, '/' for search

### High Contrast Mode
- **Borders**: Ensure card borders are visible
- **Text**: Maintain contrast ratios
- **Icons**: Provide text alternatives

## Error Handling

### Empty States
- **No Ideas**: Encourage adding first idea with visual prompt
- **No Results**: Clear message for search/filter with suggestions
- **No Connection**: Offline indicator with cached content

### Validation Errors
- **Network**: Retry mechanism for failed submissions
- **Input**: Clear inline validation messages
- **Permissions**: Graceful handling of restricted actions

### Conflict Resolution
- **Concurrent Editing**: Handle simultaneous idea additions
- **Vote Conflicts**: Server-side vote validation
- **Sync Issues**: Background sync with visual indicators