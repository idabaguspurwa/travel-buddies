# Shared Itinerary Builder

## Overview

The Itinerary Builder transforms brainstormed ideas into an organized, time-based trip schedule. It provides a visual timeline view where members can see daily plans, add activities with locations and costs, and get real-time updates when changes are made.

## Mobile Layout (375px × 812px baseline)

### Header Section
```
┌─────────────────────────────────┐
│ [← Back] 📅 Itinerary   [⋮]     │
│ Dec 15-17, 2024 • Bali, ID      │
├─────────────────────────────────┤
```

### Day Selector Tabs
```
┌─────────────────────────────────┐
│ ┌───────┐ ┌───────┐ ┌───────┐   │
│ │ Day 1 │ │ Day 2 │ │ Day 3 │   │
│ │ Dec 15│ │ Dec 16│ │ Dec 17│   │
│ │Today  │ │       │ │       │   │
│ └───────┘ └───────┘ └───────┘   │
└─────────────────────────────────┘
```

### Timeline View
```
┌─────────────────────────────────┐
│ 📅 Friday, Dec 15              │
│ Rp 450,000 planned • 3 items    │
│                                 │
│ 8:00 AM                         │
│ ┌─────────────────────────────┐ │
│ │ 🏨 Villa Check-in           │ │
│ │ 📍 Seminyak, Bali           │ │
│ │ Rp 800,000 • 2 nights       │ │
│ │                             │ │
│ │ [📍 Map] [✏️ Edit] [🗑️]    │ │
│ └─────────────────────────────┘ │
│                                 │
│ 10:00 AM                        │
│ ┌─────────────────────────────┐ │
│ │ 🍳 Beach Breakfast          │ │
│ │ 📍 Potato Head Beach Club   │ │
│ │ Rp 150,000/person           │ │
│ │                             │ │
│ │ 💬 "Let's try their nasi    │ │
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
│ │ 👥 All joining              │ │
│ │                             │ │
│ │ [📍 Map] [✏️ Edit] [🗑️]    │ │
│ └─────────────────────────────┘ │
│                                 │
│ 6:00 PM                         │
│ ┌─────────────────────────────┐ │
│ │ ➕ Add Activity             │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

### Floating Action Button
```
┌─────────────────────────────────┐
│                                 │
│                     [🗓️ Add]   │
│                      Activity   │
└─────────────────────────────────┘
```

## Component Specifications

### Timeline Item Component

#### Activity Card Structure
```css
.timeline-item {
  position: relative;
  margin-bottom: 20px;
  animation: slideIn 0.4s ease;
}

.timeline-time {
  font-size: 14px;
  font-weight: 600;
  color: var(--gray-500);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.timeline-time::before {
  content: '';
  width: 12px;
  height: 12px;
  background: var(--primary-500);
  border-radius: 50%;
  position: relative;
}

.timeline-time::after {
  content: '';
  position: absolute;
  left: 5px;
  top: 12px;
  width: 2px;
  height: calc(100% + 8px);
  background: var(--gray-200);
}

.activity-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border-left: 4px solid var(--primary-500);
  transition: all 0.3s ease;
}

.activity-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}
```

#### Activity Categories
```css
.category-accommodation { border-left-color: var(--category-accommodation); }
.category-transportation { border-left-color: var(--category-transportation); }
.category-food { border-left-color: var(--category-food); }
.category-activities { border-left-color: var(--category-activities); }
.category-shopping { border-left-color: var(--category-shopping); }
.category-other { border-left-color: var(--category-other); }
```

#### Member Participation
```css
.participation-indicator {
  display: flex;
  gap: 4px;
  margin-top: 8px;
}

.member-avatar-small {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid white;
  margin-left: -8px;
}

.member-avatar-small:first-child {
  margin-left: 0;
}

.participation-all {
  font-size: 12px;
  color: var(--success-600);
  font-weight: 500;
}
```

### Add Activity Modal

#### Modal Layout
```
┌─────────────────────────────────┐
│ [×] Add Activity                │
├─────────────────────────────────┤
│ 📅 Day 1 • Dec 15, 2024         │
│                                 │
│ 🕐 Time                         │
│ ┌─────────────────────────────┐ │
│ │ 10:00 AM                   │ │
│ └─────────────────────────────┘ │
│                                 │
│ 📝 Activity Name               │
│ ┌─────────────────────────────┐ │
│ │ Beach breakfast at...       │ │
│ └─────────────────────────────┘ │
│                                 │
│ 🏷️ Category                     │
│ ◉ Food ○ Activities ○ Transport│
│ ○ Accommodation ○ Shopping     │
│                                 │
│ 📍 Location                     │
│ ┌─────────────────────────────┐ │
│ │ 🔍 Search for place...      │ │
│ │ Potato Head Beach Club      │ │
│ └─────────────────────────────┘ │
│                                 │
│ 💰 Cost per Person             │
│ ┌─────────────────────────────┐ │
│ │ Rp 0                       │ │
│ └─────────────────────────────┘ │
│                                 │
│ 📝 Notes (Optional)             │
│ ┌─────────────────────────────┐ │
│ │ Try their famous nasi...    │ │
│ └─────────────────────────────┘ │
│                                 │
│ 👥 Who's joining?               │
│ ☑️ Budi    ☑️ Citra    ☐ Rudi  │
│                                 │
│               [Add Activity]    │
└─────────────────────────────────┘
```

#### Time Picker Component
```css
.time-picker {
  display: flex;
  gap: 8px;
  align-items: center;
}

.time-input {
  width: 80px;
  padding: 8px 12px;
  border: 1px solid var(--gray-300);
  border-radius: 8px;
  text-align: center;
  font-size: 16px;
  font-weight: 500;
}

.time-separator {
  font-size: 18px;
  font-weight: 600;
  color: var(--gray-600);
}

.period-selector {
  display: flex;
  background: var(--gray-100);
  border-radius: 6px;
  padding: 2px;
}

.period-option {
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.period-option.active {
  background: white;
  color: var(--primary-600);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
```

### Location Search Integration

#### Google Places Integration
```javascript
const LocationSearch = {
  initialize: (inputElement) => {
    const autocomplete = new google.maps.places.Autocomplete(inputElement, {
      types: ['establishment', 'geocode'],
      fields: ['place_id', 'formatted_address', 'geometry', 'name', 'photos']
    });

    autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();
      if (place.geometry) {
        updateLocationDisplay(place);
        calculateDistanceFromPrevious(place);
      }
    });
  },

  formatLocation: (place) => {
    return {
      name: place.name,
      address: place.formatted_address,
      lat: place.geometry.location.lat(),
      lng: place.geometry.location.lng(),
      photoUrl: place.photos ? place.photos[0].getUrl() : null
    };
  }
};
```

### Day Progress Indicator

#### Daily Summary Bar
```css
.day-summary {
  background: linear-gradient(90deg, var(--primary-500), var(--primary-600));
  color: white;
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.day-progress {
  flex: 1;
  height: 4px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 2px;
  margin: 0 12px;
  overflow: hidden;
}

.day-progress-fill {
  height: 100%;
  background: white;
  border-radius: 2px;
  transition: width 0.5s ease;
}
```

## Interactive Features

### Drag & Drop Reordering
```javascript
// Enable drag and drop for timeline items
const setupDragAndDrop = () => {
  const timelineItems = document.querySelectorAll('.timeline-item');

  timelineItems.forEach(item => {
    item.draggable = true;

    item.addEventListener('dragstart', (e) => {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/html', item.innerHTML);
      item.classList.add('dragging');
    });

    item.addEventListener('dragend', () => {
      item.classList.remove('dragging');
    });

    item.addEventListener('dragover', (e) => {
      e.preventDefault();
      const dragging = document.querySelector('.dragging');
      const afterElement = getDragAfterElement(e.currentTarget.parentNode, e.clientY);

      if (afterElement == null) {
        e.currentTarget.parentNode.appendChild(dragging);
      } else {
        e.currentTarget.parentNode.insertBefore(dragging, afterElement);
      }
    });
  });
};

const getDragAfterElement = (container, y) => {
  const draggableElements = [...container.querySelectorAll('.timeline-item:not(.dragging)')];

  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;

    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
};
```

### Real-time Updates
```javascript
// Animate new activity addition
const animateNewActivity = (activityElement) => {
  gsap.from(activityElement, {
    x: -50,
    opacity: 0,
    duration: 0.5,
    ease: "power2.out",
    onComplete: () => {
      // Highlight effect
      gsap.to(activityElement, {
        backgroundColor: "#3b82f608",
        duration: 1,
        yoyo: true,
        repeat: 1
      });
    }
  });
};

// Animate activity editing
const animateActivityEdit = (activityElement) => {
  gsap.to(activityElement, {
    scale: 1.02,
    boxShadow: "0 8px 24px rgba(59, 130, 246, 0.15)",
    duration: 0.3,
    ease: "power2.out"
  });
};
```

### Map Integration
```javascript
// Show location on map
const showLocationMap = (location) => {
  const mapModal = document.createElement('div');
  mapModal.className = 'map-modal';
  mapModal.innerHTML = `
    <div class="map-container">
      <div class="map-header">
        <h3>${location.name}</h3>
        <button class="close-map">×</button>
      </div>
      <div id="map"></div>
      <div class="map-footer">
        <button class="get-directions">Get Directions</button>
      </div>
    </div>
  `;

  document.body.appendChild(mapModal);

  // Initialize map
  const map = new google.maps.Map(document.getElementById('map'), {
    center: { lat: location.lat, lng: location.lng },
    zoom: 15,
    styles: mapStyles
  });

  // Add marker
  new google.maps.Marker({
    position: { lat: location.lat, lng: location.lng },
    map: map,
    title: location.name
  });

  // Animate modal appearance
  gsap.from(mapModal, {
    opacity: 0,
    scale: 0.9,
    duration: 0.3,
    ease: "power2.out"
  });
};
```

## Responsive Design

### Mobile (320px - 768px)
- **Layout**: Single column timeline
- **Cards**: Full width with touch targets
- **Time Display**: Left-aligned with timeline connector
- **Actions**: Swipe gestures for quick actions
- **Modals**: Full-screen overlays

### Tablet (768px+)
- **Layout**: 2-column with time on left, activities on right
- **Cards**: Larger with more detailed information
- **Map Integration**: Inline map previews
- **Keyboard**: Enhanced keyboard support

### Desktop (1024px+)
- **Layout**: Multi-column with sidebar navigation
- **Calendar View**: Alternative month/week views
- **Print Mode**: Optimized printable itinerary
- **Advanced Features**: Bulk editing, import/export

## Animation Specifications

### Timeline Load Animation
```javascript
// Staggered timeline appearance
const animateTimelineLoad = () => {
  gsap.timeline()
    .from('.day-header', {
      y: -20,
      opacity: 0,
      duration: 0.4,
      ease: "power2.out"
    })
    .from('.timeline-item', {
      x: -30,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.2");
};
```

### Day Switch Animation
```javascript
// Smooth day tab transitions
const switchDay = (fromDay, toDay) => {
  gsap.timeline()
    .to(fromDay, {
      x: -50,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in"
    })
    .from(toDay, {
      x: 50,
      opacity: 0,
      duration: 0.4,
      ease: "power2.out"
    }, "-=0.1");
};
```

### Activity Completion Animation
```javascript
// Mark activity as completed
const completeActivity = (activityElement) => {
  gsap.to(activityElement, {
    opacity: 0.6,
    scale: 0.98,
    duration: 0.3,
    ease: "power2.out"
  });

  // Add checkmark
  const checkmark = document.createElement('div');
  checkmark.className = 'completion-checkmark';
  checkmark.innerHTML = '✓';
  activityElement.appendChild(checkmark);

  gsap.from(checkmark, {
    scale: 0,
    duration: 0.4,
    ease: "back.out(1.7)"
  });
};
```

## Data Visualization

### Daily Cost Summary
```javascript
// Mini bar chart for daily costs
const DailyCostChart = {
  draw: (container, data) => {
    const maxCost = Math.max(...data.map(d => d.cost));
    const barWidth = 40;
    const barSpacing = 20;

    data.forEach((day, index) => {
      const barHeight = (day.cost / maxCost) * 60;
      const bar = document.createElement('div');
      bar.className = 'cost-bar';
      bar.style.height = `${barHeight}px`;
      bar.style.left = `${index * (barWidth + barSpacing)}px`;

      // Add tooltip
      bar.title = `Day ${day.day}: Rp ${formatCurrency(day.cost)}`;

      container.appendChild(bar);
    });
  }
};
```

### Timeline Progress
```javascript
// Visual progress through the day
const updateDayProgress = () => {
  const now = new Date();
  const activities = document.querySelectorAll('.timeline-item');
  const currentTime = now.getHours() * 60 + now.getMinutes();

  activities.forEach(item => {
    const timeElement = item.querySelector('.timeline-time');
    const activityTime = parseTime(timeElement.textContent);

    if (activityTime < currentTime) {
      item.classList.add('past-activity');
    } else if (activityTime <= currentTime + 30) {
      item.classList.add('upcoming-activity');
    }
  });
};
```

## State Management

### Activity States
- **draft**: Being created
- **scheduled**: Part of itinerary
- **in_progress**: Currently happening
- **completed**: Finished
- **cancelled**: Removed from schedule

### Sync States
- **synced**: Up to date with server
- **pending**: Local changes awaiting sync
- **conflict**: Server conflicts need resolution
- **offline**: Created while offline

## Performance Optimization

### Virtual Timeline
```javascript
// Only render visible portion of long timelines
const VirtualTimeline = {
  itemHeight: 100,
  containerHeight: 600,
  renderWindow: 3,

  getVisibleItems: (scrollTop, allActivities) => {
    const startIndex = Math.max(0, Math.floor(scrollTop / this.itemHeight) - this.renderWindow);
    const endIndex = Math.min(
      allActivities.length,
      Math.ceil(scrollTop / this.itemHeight) + Math.ceil(this.containerHeight / this.itemHeight) + this.renderWindow
    );

    return allActivities.slice(startIndex, endIndex);
  }
};
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Semantic timeline structure -->
<div role="tabpanel" aria-labelledby="day-1-tab">
  <h2 id="day-1-tab">Day 1 - December 15, 2024</h2>

  <ol class="timeline" role="list">
    <li class="timeline-item" role="listitem">
      <time datetime="2024-12-15T08:00">8:00 AM</time>
      <div class="activity-card" role="article">
        <h3>Villa Check-in</h3>
        <p>Location: Seminyak, Bali</p>
        <p>Cost: Rp 800,000 for 2 nights</p>
        <button aria-label="View villa on map">View Map</button>
        <button aria-label="Edit villa details">Edit</button>
      </div>
    </li>
  </ol>
</div>
```

### Keyboard Navigation
- **Tab Order**: Logical progression through activities
- **Arrow Keys**: Navigate between activities
- **Enter/Space**: Activate activity actions
- **Escape**: Close modals/menus

### High Contrast Mode
- **Timeline**: Ensure connector lines are visible
- **Cards**: Maintain border visibility
- **Time Indicators**: Use shapes in addition to color

## Error Handling

### Network Errors
- **Offline Mode**: Read-only view with sync indicator
- **Sync Conflicts**: Resolution interface for conflicting changes
- **Failed Actions**: Retry mechanisms with user feedback

### Validation Errors
- **Time Conflicts**: Prevent overlapping activities
- **Location Validation**: Ensure addresses are valid
- **Cost Validation**: Reasonable cost ranges

### Edge Cases
- **Time Zones**: Handle multi-timezone trips
- **Date Changes**: Handle itinerary date modifications
- **Large Groups**: Performance for 10+ members