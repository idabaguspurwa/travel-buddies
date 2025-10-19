# AI Trip Advisor Chat Interface

## Overview

The AI Trip Advisor is an intelligent chat assistant integrated within each trip space. It provides budget-aware recommendations, destination insights, and planning assistance using Google Gemini and OpenAI APIs with Retrieval-Augmented Generation (RAG). The interface feels conversational and helpful while maintaining transparency about budget constraints.

## Mobile Layout (375px × 812px baseline)

### Chat Interface
```
┌─────────────────────────────────┐
│ [← Back] 🤖 AI Advisor    [⋮]   │
│ Budget: Rp 1.8M remaining       │
├─────────────────────────────────┤
│                                 │
│ 🤖 Hi! I'm your AI trip advisor │
│    I can help you plan the      │
│    perfect Bali trip within     │
│    your budget. Try asking me:  │
│                                 │
│ 💡 Suggested Questions          │
│ ┌─────────────────────────────┐ │
│ │ "What are some free         │ │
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
│ 👤 You • 2 min ago              │
│ ┌─────────────────────────────┐ │
│ │ We're looking for fun       │ │
│ │ activities for tomorrow    │ │
│ │ afternoon, preferably      │ │
│ │ under Rp 200,000 per       │ │
│ │ person. Any suggestions?   │ │
│ └─────────────────────────────┘ │
│                                 │
│ 🤖 AI • 1 min ago               │
│ ┌─────────────────────────────┐ │
│ │ Great! Here are some        │ │
│ │ perfect options for your    │ │
│ │ afternoon:                  │ │
│ │                             │ │
│ │ 🏄‍♂️ ** surfing lesson **    │ │
│ │ • Batu Bolong Beach         │ │
│ │ • Rp 450,000/person         │ │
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
│ [📍 Add to itinerary]          │
│ [💡 More suggestions]          │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ [Type your message...]      │ │
│ └─────────────────────────────┘ │
│                                 │
│   [📎] [🎤]      [📤 Send]     │
└─────────────────────────────────┘
```

## Component Specifications

### Message Bubble Component

#### Message Structure
```css
.message {
  display: flex;
  margin-bottom: 16px;
  animation: messageSlide 0.4s ease;
}

.message.user {
  justify-content: flex-end;
}

.message.ai {
  justify-content: flex-start;
}

@keyframes messageSlide {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

#### Message Bubbles
```css
.message-bubble {
  max-width: 75%;
  padding: 12px 16px;
  border-radius: 18px;
  word-wrap: break-word;
  position: relative;
}

.message-bubble.user {
  background: var(--primary-500);
  color: white;
  border-bottom-right-radius: 4px;
}

.message-bubble.ai {
  background: var(--gray-100);
  color: var(--gray-800);
  border-bottom-left-radius: 4px;
}

.message-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  margin: 0 8px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.message-avatar.ai {
  background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
  color: white;
}

.message-avatar.user {
  background: var(--gray-300);
  color: var(--gray-600);
}
```

### Suggested Questions Component

#### Quick Question Chips
```css
.suggested-questions {
  padding: 16px 0;
}

.question-chip {
  display: block;
  width: 100%;
  padding: 12px 16px;
  margin-bottom: 8px;
  background: white;
  border: 1px solid var(--gray-200);
  border-radius: 12px;
  text-align: left;
  font-size: 14px;
  color: var(--gray-700);
  transition: all 0.2s ease;
  cursor: pointer;
}

.question-chip:hover {
  background: var(--primary-50);
  border-color: var(--primary-300);
  color: var(--primary-700);
  transform: translateX(4px);
}

.question-chip:active {
  transform: translateX(2px);
}

.question-chip-icon {
  margin-right: 8px;
  opacity: 0.7;
}
```

### AI Response Cards

#### Recommendation Cards
```css
.recommendation-card {
  background: white;
  border: 1px solid var(--gray-200);
  border-radius: 12px;
  padding: 12px;
  margin: 8px 0;
  transition: all 0.3s ease;
}

.recommendation-card:hover {
  border-color: var(--primary-300);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.recommendation-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 8px;
}

.recommendation-title {
  font-weight: 600;
  color: var(--gray-800);
  display: flex;
  align-items: center;
  gap: 6px;
}

.budget-indicator {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
}

.budget-within {
  background: var(--success-100);
  color: var(--success-700);
}

.budget-over {
  background: var(--warning-100);
  color: var(--warning-700);
}

.budget-great-value {
  background: var(--info-100);
  color: var(--info-700);
}
```

### Action Buttons
```css
.message-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--gray-200);
}

.action-button {
  flex: 1;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  transition: all 0.2s ease;
  cursor: pointer;
}

.action-button.primary {
  background: var(--primary-500);
  color: white;
}

.action-button.primary:hover {
  background: var(--primary-600);
}

.action-button.secondary {
  background: var(--gray-100);
  color: var(--gray-700);
  border: 1px solid var(--gray-200);
}

.action-button.secondary:hover {
  background: var(--gray-200);
}
```

### Input Area Component

#### Message Input
```css
.input-area {
  position: sticky;
  bottom: 0;
  background: white;
  border-top: 1px solid var(--gray-200);
  padding: 12px 16px;
}

.input-container {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.message-input {
  flex: 1;
  min-height: 44px;
  max-height: 120px;
  padding: 10px 16px;
  border: 1px solid var(--gray-300);
  border-radius: 22px;
  font-size: 16px;
  line-height: 1.4;
  resize: none;
  transition: all 0.2s ease;
}

.message-input:focus {
  outline: none;
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.input-actions {
  display: flex;
  gap: 4px;
}

.input-button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  cursor: pointer;
}

.input-button.attach {
  background: var(--gray-100);
  color: var(--gray-600);
}

.input-button.attach:hover {
  background: var(--gray-200);
}

.input-button.voice {
  background: var(--gray-100);
  color: var(--gray-600);
}

.input-button.voice.recording {
  background: var(--danger-500);
  color: white;
  animation: pulse 1.5s infinite;
}

.input-button.send {
  background: var(--primary-500);
  color: white;
}

.input-button.send:hover {
  background: var(--primary-600);
}

.input-button.send:disabled {
  background: var(--gray-300);
  color: var(--gray-500);
  cursor: not-allowed;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}
```

## Interactive Features

### Typing Indicator
```javascript
const TypingIndicator = {
  show: () => {
    const indicator = document.createElement('div');
    indicator.className = 'message ai typing-indicator';
    indicator.innerHTML = `
      <div class="message-avatar ai">🤖</div>
      <div class="message-bubble ai">
        <div class="typing-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    `;

    document.querySelector('.chat-messages').appendChild(indicator);

    gsap.from('.typing-dots span', {
      scale: 0,
      duration: 0.3,
      stagger: 0.1,
      repeat: -1,
      yoyo: true
    });
  },

  hide: () => {
    const indicator = document.querySelector('.typing-indicator');
    if (indicator) {
      gsap.to(indicator, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => indicator.remove()
      });
    }
  }
};
```

### Voice Input
```javascript
const VoiceInput = {
  start: () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        document.querySelector('.voice-button').classList.add('recording');
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.querySelector('.message-input').value = transcript;
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        stopRecording();
      };

      recognition.onend = () => {
        stopRecording();
      };

      recognition.start();
    }
  },

  stop: () => {
    document.querySelector('.voice-button').classList.remove('recording');
  }
};
```

### Smart Suggestions
```javascript
const SmartSuggestions = {
  generate: (context) => {
    const suggestions = [];

    // Budget-aware suggestions
    if (context.budgetRemaining < context.totalBudget * 0.2) {
      suggestions.push({
        text: "What are some free activities in our area?",
        category: "budget-conscious"
      });
    }

    // Location-based suggestions
    if (context.destination) {
      suggestions.push({
        text: `What are must-visit spots in ${context.destination}?`,
        category: "location"
      });
    }

    // Time-based suggestions
    const currentHour = new Date().getHours();
    if (currentHour >= 10 && currentHour <= 14) {
      suggestions.push({
        text: "What are good lunch options nearby?",
        category: "dining"
      });
    }

    return suggestions;
  }
};
```

### Real-time Response Streaming
```javascript
const StreamingResponse = {
  display: (messageElement, textStream) => {
    let fullText = '';

    textStream.on('data', (chunk) => {
      fullText += chunk;
      messageElement.innerHTML = this.formatResponse(fullText);

      // Auto-scroll to bottom
      const chatContainer = document.querySelector('.chat-messages');
      chatContainer.scrollTop = chatContainer.scrollHeight;
    });

    textStream.on('end', () => {
      this.addInteractiveElements(messageElement);
    });
  },

  formatResponse: (text) => {
    // Convert markdown to HTML
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/```(.*?)```/g, '<pre><code>$1</code></pre>')
      .replace(/`(.*?)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
  },

  addInteractiveElements: (messageElement) => {
    // Add click handlers for recommendations
    const recommendations = messageElement.querySelectorAll('.recommendation-card');
    recommendations.forEach(card => {
      card.addEventListener('click', () => {
        showRecommendationDetails(card.dataset);
      });
    });
  }
};
```

## Context-Aware Features

### Budget Awareness
```javascript
const BudgetAwareAI = {
  generatePrompt: (userQuery, tripContext) => {
    return `
      You are an AI trip advisor helping a group plan a trip to ${tripContext.destination}.

      TRIP CONTEXT:
      - Destination: ${tripContext.destination}
      - Duration: ${tripContext.duration} days
      - Group size: ${tripContext.groupSize} people
      - Total budget: Rp ${tripContext.totalBudget}
      - Budget remaining: Rp ${tripContext.budgetRemaining}
      - Current day: ${tripContext.currentDay}

      BUDGET GUIDELINES:
      - Always consider the remaining budget (Rp ${tripContext.budgetRemaining})
      - Prioritize recommendations within budget
      - If suggesting something over budget, clearly indicate the cost difference
      - Offer cheaper alternatives when possible

      USER QUERY: ${userQuery}

      Provide helpful, budget-aware recommendations with specific costs and practical details.
    `;
  },

  processResponse: (response, budgetContext) => {
    // Add budget badges to recommendations
    return response.map(item => {
      if (item.cost) {
        const withinBudget = item.cost <= budgetContext.budgetRemaining / budgetContext.peopleCount;
        item.budgetStatus = withinBudget ? 'within' : 'over';
      }
      return item;
    });
  }
};
```

### Location Integration
```javascript
const LocationAwareAI = {
  enrichContext: (userLocation, tripDestination) => {
    return {
      userLocation: {
        lat: userLocation.lat,
        lng: userLocation.lng,
        address: userLocation.address
      },
      tripDestination: {
        lat: tripDestination.lat,
        lng: tripDestination.lng,
        address: tripDestination.address
      },
      distance: calculateDistance(userLocation, tripDestination),
      nearbyPlaces: getNearbyPlaces(userLocation)
    };
  },

  getNearbyRecommendations: (location, budget, preferences) => {
    // Fetch nearby places from Google Places API
    // Filter by budget and preferences
    // Return sorted recommendations
  }
};
```

## Animation Specifications

### Message Animations
```javascript
// Message appearance animation
const animateMessageIn = (messageElement) => {
  gsap.from(messageElement, {
    y: 30,
    opacity: 0,
    duration: 0.4,
    ease: "power2.out"
  });
};

// Typing indicator animation
const animateTypingIndicator = () => {
  gsap.to('.typing-dots span', {
    y: -5,
    duration: 0.3,
    stagger: 0.1,
    repeat: -1,
    yoyo: true,
    ease: "power2.inOut"
  });
};
```

### Send Button Animation
```javascript
const animateSendButton = () => {
  const sendButton = document.querySelector('.send-button');

  gsap.to(sendButton, {
    scale: 0.9,
    duration: 0.1,
    ease: "power2.in",
    onComplete: () => {
      gsap.to(sendButton, {
        scale: 1,
        duration: 0.2,
        ease: "elastic.out(1, 0.3)"
      });
    }
  });
};
```

### Voice Recording Animation
```javascript
const animateVoiceRecording = () => {
  const voiceButton = document.querySelector('.voice-button');

  gsap.to(voiceButton, {
    boxShadow: "0 0 20px rgba(239, 68, 68, 0.4)",
    duration: 1,
    repeat: -1,
    yoyo: true,
    ease: "power2.inOut"
  });
};
```

## Responsive Design

### Mobile (320px - 768px)
- **Layout**: Full-screen chat interface
- **Input**: Bottom-aligned with voice attachment
- **Messages**: 75% max width for optimal readability
- **Actions**: Large touch targets (44px minimum)

### Tablet (768px+)
- **Layout**: Chat with sidebar for trip context
- **Messages**: Slightly larger max width
- **Suggestions**: Two-column layout for quick questions
- **Keyboard**: Enhanced keyboard shortcuts

### Desktop (1024px+)
- **Layout**: Split view with chat and trip details
- **Features**: Voice typing, drag-and-drop files
- **Productivity**: Keyboard shortcuts, text formatting
- **Multitasking**: Pop-out chat window

## Data Visualization

### Recommendation Comparison
```javascript
const ComparisonChart = {
  create: (container, recommendations, budget) => {
    const canvas = document.createElement('canvas');
    canvas.width = container.offsetWidth;
    canvas.height = 150;
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const maxCost = Math.max(...recommendations.map(r => r.cost), budget);

    // Draw budget line
    ctx.strokeStyle = '#ef4444';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(0, 120 - (budget / maxCost) * 100);
    ctx.lineTo(canvas.width, 120 - (budget / maxCost) * 100);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw cost bars
    recommendations.forEach((rec, index) => {
      const x = index * 60 + 20;
      const height = (rec.cost / maxCost) * 100;
      const y = 120 - height;

      ctx.fillStyle = rec.cost <= budget ? '#10b981' : '#f59e0b';
      ctx.fillRect(x, y, 40, height);

      // Add label
      ctx.fillStyle = '#374151';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(rec.name.substring(0, 8), x + 20, 135);
    });
  }
};
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Accessible chat interface -->
<main class="chat-container" role="main" aria-label="AI trip advisor chat">
  <div class="chat-messages" role="log" aria-live="polite" aria-label="Conversation history">
    <article class="message" aria-label="Message from AI">
      <div class="message-avatar ai" aria-hidden="true">🤖</div>
      <div class="message-bubble ai" role="article">
        <p>Here are some great options for your afternoon...</p>

        <div class="recommendation-card" role="article" aria-label="Beach club day recommendation, Rp 150,000 per person">
          <h4>Beach Club Day</h4>
          <p>Potato Head Beach Club</p>
          <p>Rp 150,000 per person</p>
          <button aria-label="Add beach club day to itinerary">Add to itinerary</button>
        </div>
      </div>
    </article>
  </div>

  <form class="input-area" role="form" aria-label="Send a message">
    <label for="message-input" class="sr-only">Type your message</label>
    <textarea
      id="message-input"
      class="message-input"
      placeholder="Type your message..."
      aria-describedby="input-help"
    ></textarea>
    <div id="input-help" class="sr-only">
      Press Enter to send, Shift+Enter for new line
    </div>

    <button type="button" class="input-button attach" aria-label="Attach file">
      📎
    </button>

    <button type="button" class="input-button voice" aria-label="Voice input">
      🎤
    </button>

    <button type="submit" class="input-button send" aria-label="Send message">
      📤
    </button>
  </form>
</main>
```

### Keyboard Navigation
- **Tab Navigation**: Logical progression through messages and controls
- **Enter/Shift+Enter**: Send message vs. new line
- **Escape**: Close modals, cancel voice recording
- **Shortcuts**: Ctrl+/ for help, Ctrl+K for quick actions

## Error Handling

### Network Errors
```javascript
const ErrorHandling = {
  showMessage: (error) => {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.innerHTML = `
      <p>Sorry, I'm having trouble connecting right now.</p>
      <button onclick="retryRequest()">Try again</button>
    `;

    document.querySelector('.chat-messages').appendChild(errorElement);
  },

  retryRequest: () => {
    // Implement retry logic with exponential backoff
  }
};
```

### Input Validation
- **Message Length**: Limit to reasonable character count
- **Content Filtering**: Basic inappropriate content detection
- **Rate Limiting**: Prevent spam requests
- **Context Validation**: Ensure trip context is valid

### Fallback Responses
- **Offline Mode**: Cached responses for common queries
- **API Failures**: Graceful degradation with helpful messages
- **Context Loss**: Prompt users to re-establish trip context