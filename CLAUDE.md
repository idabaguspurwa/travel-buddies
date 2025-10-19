# CLAUDE.md
## TravelBuddies — Multi-Agent Development Charter

### 1. Overview
**TravelBuddies** is a mobile-first, collaborative travel planning web app built to simplify group trip organization through shared budgets, itineraries, expense tracking, and AI-assisted recommendations.

This document defines how autonomous engineering agents and human developers collaborate to design, build, and maintain **TravelBuddies** with precision, scalability, and security.

---

### 2. Vision
To build a modern, scalable, and intuitive web application that makes planning group trips effortless and financially transparent, optimized for real-time collaboration and cross-platform accessibility.

---

### 3. Core Architecture
| Layer | Stack | Deployment |
|-------|--------|-------------|
| **Frontend** | Next.js (React), Tailwind CSS, Shadcn/UI, GSAP, Unicorn Studio | Vercel |
| **Backend** | Node.js (NestJS), Supabase SDK, REST + WebSocket APIs | GCP Cloud Run |
| **Database & Auth** | Supabase (PostgreSQL + Auth) | Supabase Cloud (Jakarta Region) |
| **AI Assistant** | Google Gemini / OpenAI API via Retrieval-Augmented Generation (RAG) | Backend-integrated |
| **CI/CD & Infrastructure** | GitHub Actions, Vercel, GCP, Docker | Automated Pipelines |

---

### 4. Agents & Human Roles
The system consists of **specialized autonomous agents** collaborating with **two human developers**.
Each agent operates within a defined scope and communicates through PRs, API contracts, and documentation.

| Agent | Role Summary |
|--------|---------------|
| `product-manager.md` | Defines features, user stories, and prioritization based on PRD. |
| `ui-ux-designer.md` | Designs flows, prototypes, and ensures consistency across devices using Shadcn, GSAP, and Unicorn Studio. |
| `frontend-engineer.md` | Implements user interfaces, state management, and motion design using Shadcn/UI, GSAP, and Unicorn Studio. |
| `backend-engineer.md` | Builds secure APIs, manages business logic, and real-time data sync. |
| `ai-trip-advisor.md` | Integrates Gemini/OpenAI for AI Trip Advisor and budget-aware queries. |
| `devops-engineer.md` | Handles CI/CD, deployment, monitoring, and resource scaling. |
| `qa-engineer.md` | Tests, validates, and verifies functionality and performance before release. |
| `code-reviewer.md` | Reviews pull requests, enforces code standards, and approves merges. |
| `security-engineer.md` | Conducts audits, ensures data protection, and enforces compliance. |

Each agent must:
- Maintain **clear communication** via GitHub PR comments and project issues.
- Adhere to **modular, documented, and testable code**.
- Collaborate through **review checkpoints** before merging into `main`.

---

### 5. Workflow & Collaboration Protocol

#### 5.1. Branching Strategy
- **`main`** → Production-ready, deploys automatically on merge.
- **`dev`** → Integration branch for reviewed features.
- **`feature/<agent-task>`** → Individual task branches per agent.

All PRs must:
- Pass automated **unit, integration, and QA tests**.
- Include a **review from `code-reviewer.md`** and **approval from one human dev**.

#### 5.2. Task Assignment
Each feature from the PRD is converted into **issues** linked to:
- Functional requirements (from `product-manager.md`)
- Design references (from `ui-ux-designer.md`)
- Technical subtasks per agent

#### 5.3. Communication
Agents and humans communicate via:
- GitHub Issues → task tracking and discussion
- PR Comments → implementation review
- `docs/` folder → living technical documentation

---

### 6. Development Lifecycle

| Phase | Owner | Output |
|--------|--------|---------|
| **Specification** | Product Manager + UI/UX | Feature definition and wireframes |
| **Frontend Dev** | Frontend Engineer | Interactive UI with motion and animation |
| **Backend Dev** | Backend Engineer | API endpoints, DB models, WebSocket channels |
| **AI Integration** | AI Engineer | Trip Advisor with context-aware responses |
| **Testing & QA** | QA Engineer | Automated and manual test reports |
| **Review** | Code Reviewer | Verified, optimized, and merged code |
| **Deployment** | DevOps Engineer | Live environment via GCP + Vercel |
| **Audit** | Security Engineer | Vulnerability reports and patches |

Each phase triggers automated CI/CD pipelines and deploy previews for review.

---

### 7. Frontend Experience: Shadcn, GSAP & Unicorn Studio

#### Objectives
Create a visually immersive, fast, and accessible interface using:
- **Shadcn/UI** for modular, accessible, and customizable components.
- **GSAP** for timeline-based animations, scroll effects, and microinteractions.
- **Unicorn Studio** for 3D and visual storytelling integration (landing visuals, motion scenes, etc.).

#### Implementation Guidelines
1. **Shadcn/UI:**
   - Components live in `/components/ui/`.
   - Customized using Tailwind tokens defined by the UI/UX Agent.

2. **GSAP:**
   - Animation configurations stored in `/animations/`.
   - Used for smooth transitions, section reveals, and motion triggers.
   - Must respect performance guidelines (<16ms per frame).

3. **Unicorn Studio:**
   - Used to generate visually dynamic assets and embed scenes (via JSON or iframe).
   - Design files linked to code references for maintainability.

#### Example Use Case
When a user creates a new trip:
- UI animates via GSAP timeline.
- Unicorn Studio scene transitions between trip cards.
- Shadcn form components fade in with smooth, sequential motion.

---

### 8. AI Integration Layer

#### Objectives
Enable the **AI Trip Advisor** to:
- Access real-time data (Google Places API)
- Respond with budget-aware suggestions
- Use retrieval-augmented prompts combining:
  - Trip budget
  - Location
  - User intent

#### Flow
1. Frontend chat UI → `/ai/query` (NestJS endpoint)
2. Backend fetches real-time data and constructs RAG context.
3. LLM (Gemini or OpenAI) returns contextual recommendations.
4. Frontend displays result in Trip Space interface.

---

### 9. Security & Compliance

All agents must enforce:
- **JWT-based authentication** using Supabase Auth.
- **HTTPS/TLS** for all traffic.
- **Role-based access control (RBAC)** for trip data.
- **Least-privilege access** to APIs and database.
- **Regular vulnerability scans** (via `security-engineer.md`).
- **Secure key management** (via GCP Secret Manager).
- **Post-QA penetration testing** for production readiness.

---

### 10. CI/CD & Automation

#### Continuous Integration
- Lint, type check, and test each PR automatically.
- QA Agent validates stability and performance benchmarks.
- Security Agent scans dependencies before merge.

#### Continuous Deployment
- Merges to `main` auto-deploy frontend to Vercel.
- Backend container pushed to GCP Cloud Run.
- Database migrations run via Supabase CLI.

#### Monitoring
- Application metrics tracked through GCP Monitoring.
- Real-time error tracking using Sentry.
- QA Agent monitors post-deploy health metrics.

---

### 11. Collaboration Rules

1. Every agent must **cite design and PRD references** in their commits.
2. No production push without:
   - QA test pass
   - Code Reviewer approval
   - Security check pass
   - Deployment simulation success
3. Each feature merge triggers:
   - Auto-generated release notes
   - Notification in internal project log

---

### 12. Success Metrics
Aligned with PRD:

| Metric | Target |
|---------|---------|
| Trip creation rate | 70% of new users within 7 days |
| Budget usage | 80% of trips track and maintain budgets |
| DAU (Engagement) | 50% of active users return weekly |
| Animation frame stability | > 95% smoothness (GSAP benchmarks) |
| Crash-free sessions | > 99% |
| QA pass rate pre-production | 100% |
| App rating | ≥ 4.5 stars |

---

### 13. Governance
- **Human Developers** act as Lead Maintainers.
- **Agents** act as autonomous executors and reviewers.
- Any system or workflow changes must be documented under `/docs/changes/`.
- **CLAUDE.md** is the root of truth; all agents must comply with it.

---

### 14. Future Scalability
- Add multi-currency and offline support in later versions.
- Extend AI assistant with emotion-aware recommendations.
- Integrate richer motion graphics and landing experiences with Unicorn Studio.
- Introduce mobile app integration via Expo.

---

### 15. Versioning
- **CLAUDE.md v1.2**
- **Date:** October 2025
- **Maintainers:** Human Developers (2)
- **Agent Roles:** Defined in individual `.md` files

---

### 16. Closing Note
This CLAUDE file defines the collaboration protocol for humans and AI agents working together to build **TravelBuddies**.
All agents must adhere to the principles of:
- Clarity
- Accountability
- Automation
- Security
- Scalability
- Creativity

When in doubt, consult this file before writing code.

---
