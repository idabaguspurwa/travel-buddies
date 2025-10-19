# Product Requirements Document (PRD): TravelBuddies

**Version:** 1.1
**Date:** October 11, 2025
**Author:** Gemini AI (for [User's Name] & Partner)
**Status:** Revised Draft

---

## 1. Introduction & Vision

### 1.1 Overview
**TravelBuddies** is a mobile-first, collaborative travel planning application designed to eliminate the chaos and financial stress of organizing group trips. It provides a single, centralized platform for groups to set a budget, brainstorm ideas, plan an itinerary, and track expenses together — turning a stressful process into an exciting part of the journey itself.

### 1.2 Vision
To become the go-to application for group travel planning in Southeast Asia, empowering travellers to have amazing experiences that respect their budget and simplify every step from the initial idea to the final settlement.

---

## 2. The Problem

Planning a group trip today is fragmented and frustrating. A typical planning process involves:

- **Financial Anxiety:** No easy way to set a group budget upfront or track spending, causing overspending or awkward money talks.
- **Endless chat threads:** Important decisions get lost in WhatsApp or LINE conversations.
- **Clunky spreadsheets:** Google Sheets are hard to update on mobile devices.
- **Multiple booking sites:** Users must check Traveloka, Tiket.com, or Agoda individually.
- **Decision-making fatigue:** Groups face “analysis paralysis,” or one person ends up making all the decisions.

---

## 3. Target Audience & User Personas

Our initial market will be **tech-savvy individuals in Indonesia and Southeast Asia.**

### Persona 1: Budi, The Organizer (28)
- **Bio:** A young professional in Jakarta who is the “default planner” for his group of friends. He’s organized but dislikes being the “bad guy” who reminds everyone about money.
- **Needs:**
  - Set a clear budget upfront
  - Centralize group discussions
  - Poll friends for decisions
  - Create a shared itinerary
  - Track who has paid for what

### Persona 2: Citra, The Participant (27)
- **Bio:** One of Budi’s friends. Busy with work and wants to contribute ideas but stay within budget.
- **Needs:**
  - View the group’s budget easily
  - Vote on her preferences
  - Pay her share transparently

---

## 4. Features & Requirements (MVP Scope)

Features are ranked by priority:
**[P0 - Must-Have]**, **[P1 - High Priority]**, **[P2 - Nice to Have]**

---

### 4.1 Budget-First Trip Creation [P0]

**User Story:**
As Budi, when creating a new trip, I want to set an overall budget for the group so all our decisions follow this limit.

**Requirements:**
- Budget prompt after setting name, destination, and dates.
- Can set total or per-person budget.
- Mandatory step in trip creation flow.

---

### 4.2 Core Experience: Trip Spaces [P0]

**User Story:**
As a trip member, I want to see our trip’s financial health so I know how much we have left to spend.

**Requirements:**
- Central dashboard for each trip showing:
  - Members
  - Itinerary
  - Ideas
- **Key Feature:** Budget tracker displaying:
  - Total Budget
  - Amount Spent
  - Amount Remaining

---

### 4.3 Collaborative Idea Board [P0]

**User Story:**
As Citra, I want to suggest a cool beach club and add an estimated cost so the group can see if it fits our budget.

**Requirements:**
- Shared board for idea submission (activity, food, etc.).
- Optional estimated cost field.
- Upvote/downvote ideas.
- Organizer can convert ideas into itinerary items.

---

### 4.4 Shared Itinerary Builder [P0]

**User Story:**
As Budi, I want to create a day-by-day schedule so everyone knows the plan and associated costs.

**Requirements:**
- Timeline or calendar view.
- Add items with:
  - Time
  - Location (Google Maps integration)
  - Notes
  - Actual costs
- Real-time updates for all members.

---

### 4.5 Expense Management [P0/P1]

#### Simple Version [P0]
**User Story:**
As Budi, I want to log the cost of the villa I paid for and have it split automatically among members.

**Requirements:**
- Any member can add an expense and who paid.
- Expense updates the trip budget automatically.
- Split equally among selected members.
- Summary page shows simplified “who owes who” balance.

#### Advanced Version [P1]
**User Story:**
For our dinner bill, I paid for everyone, but Citra’s meal was more expensive. I want to split unevenly.

**Requirements:**
- **Uneven Splitting:** Assign specific amounts to each member.
- **Itemized Splitting:** Split by item from one receipt.
- **Settle Debts:** Record payments between members within the app.

---

### 4.6 AI Trip Advisor [P1]

**User Story:**
As a group nearing our budget limit, I want to ask AI for free or low-cost activities near our location.

**Requirements:**
- Chatbot interface within the trip space.
- **Budget-Aware:** Recommendations adjust based on remaining budget.
- Suggests activities, accommodations, or food based on:
  - Destination
  - Budget
  - Keywords (e.g., “family-friendly,” “beachfront”)

---

### 4.7 User Accounts & Notifications [P0]

**Requirements:**
- Email/Google signup and login.
- Push notifications for:
  - New expenses
  - Budget nearing limit (80%, 100%)
  - Itinerary updates

---

## 5. Out of Scope (MVP)

- Direct In-App Booking (affiliate links only).
- Offline Mode (internet required).
- Multi-Currency Support (IDR only at launch).

---

## 6. Success Metrics

| Category | Metric |
|-----------|---------|
| **User Acquisition** | App downloads and account creation |
| **Activation** | % of users creating/joining a trip in 7 days |
| **Engagement** | DAU; trips created per week |
| **Utility & Value** | % of trips using the budget feature |
| **Key Metric** | % of trips completed within ±10% of budget |
| **Satisfaction** | Target rating > 4.5 stars |

---

## 7. Go-to-Market Strategy

**Target Audience:**
University students and young professionals in major Indonesian cities (Jakarta, Bandung, Surabaya).

**Messaging:**
- “Plan amazing trips without breaking the bank.”
- “Finally, a way to handle group travel money without the drama.”

**Channels:**
- Social media (Instagram, TikTok)
- Collaborations with local micro travel influencers
- Content marketing on budget travel tips for top destinations

---
