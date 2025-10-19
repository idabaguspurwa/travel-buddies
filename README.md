# TravelBuddies

A modern, collaborative travel planning web application built with Next.js, TypeScript, Tailwind CSS, GSAP, and Unicorn Studio.

## 🌟 Features

- **Collaborative Trip Planning**: Plan trips together with friends in real-time
- **Smart Budget Tracking**: Track expenses and split costs fairly among participants
- **AI-Powered Recommendations**: Get personalized travel suggestions with Google Gemini
- **Interactive Itineraries**: Create detailed day-by-day plans with drag-and-drop interface
- **3D Visual Storytelling**: Immersive scenes powered by Unicorn Studio
- **Mobile-First Design**: Optimized for all devices with responsive design
- **Real-Time Collaboration**: Live updates with WebSocket connections
- **Modern Animations**: Smooth transitions and micro-interactions with GSAP

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **UI Components**: Shadcn/UI with Radix UI primitives
- **Animations**: GSAP with performance optimization
- **3D Visuals**: Unicorn Studio integration
- **State Management**: React Context & Zustand
- **Forms**: React Hook Form with Zod validation

### Backend & Database
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime
- **File Storage**: Supabase Storage
- **APIs**: REST + WebSocket

### AI & External Services
- **AI Assistant**: Google Gemini / OpenAI API
- **Places Data**: Google Places API
- **Maps**: Google Maps API
- **Weather**: OpenWeather API
- **Email**: Resend

### DevOps & Deployment
- **Hosting**: Vercel (Frontend), GCP Cloud Run (Backend)
- **CI/CD**: GitHub Actions
- **Monitoring**: Sentry, GCP Monitoring
- **Testing**: Jest, Cypress, Playwright

## 📋 Prerequisites

- Node.js 18+ and npm
- Git
- Supabase account (for database and authentication)
- Google APIs (for AI and Places features)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/travelbuddies.git
   cd travelbuddies
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Fill in your environment variables:
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

   # Google APIs
   GOOGLE_PLACES_API_KEY=your_google_places_api_key
   GOOGLE_GEMINI_API_KEY=your_google_gemini_api_key

   # Unicorn Studio (optional)
   NEXT_PUBLIC_UNICORN_STUDIO_API_KEY=your_unicorn_studio_api_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000) in your browser**

## 📁 Project Structure

```
travelbuddies/
├── src/
│   ├── app/                 # Next.js app router pages
│   ├── components/          # React components
│   │   ├── ui/             # Shadcn/UI components
│   │   └── unicorn/        # Unicorn Studio components
│   ├── animations/         # GSAP animations and timelines
│   │   ├── gsap/           # GSAP client configuration
│   │   ├── timelines/      # Animation timelines
│   │   ├── effects/        # Micro-interactions
│   │   └── transitions/    # Page transitions
│   ├── lib/                # Utility functions and configurations
│   ├── types/              # TypeScript type definitions
│   ├── hooks/              # Custom React hooks
│   ├── context/            # React contexts
│   ├── stores/             # State management
│   └── utils/              # Helper utilities
├── public/                 # Static assets
├── docs/                   # Documentation
└── .github/                # GitHub workflows
```

## 🎨 Design System

### Color Palette
- **Brand**: Sky Blue (#0ea5e9)
- **Accent**: Purple (#de3aff)
- **Semantic**: Ocean, Forest, Sunset for travel themes

### Typography
- **Font Family**: Inter (system-ui fallback)
- **Display**: Cal Sans for headings
- **Responsive**: Fluid typography with mobile-first approach

### Animations
- **Performance**: <16ms per frame target
- **GSAP**: Timeline-based animations
- **Unicorn Studio**: 3D scenes and interactions
- **Micro-interactions**: Hover states, transitions, loading states

## 🔧 Development Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript check
npm run format       # Format code with Prettier

# Testing
npm run test         # Run Jest tests
npm run test:e2e     # Run Cypress E2E tests
npm run test:play    # Run Playwright tests

# Performance
npm run analyze      # Analyze bundle size
npm run lighthouse   # Run Lighthouse audit
```

## 📊 Performance Monitoring

The app includes built-in performance monitoring:
- **GSAP Performance**: Frame rate monitoring with alerts
- **Bundle Analysis**: Automatic bundle size tracking
- **Web Vitals**: Core Web Vitals monitoring
- **Animation Performance**: 60fps target for all animations

## 🔒 Security Features

- **Authentication**: Supabase Auth with JWT tokens
- **Input Validation**: Zod schemas for all inputs
- **XSS Protection**: Content Security Policy headers
- **API Security**: Rate limiting and input sanitization
- **Data Privacy**: GDPR-compliant data handling

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment
```bash
npm run build
npm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Review Process
- All PRs must pass automated tests
- Code review from at least one team member
- Follow ESLint and Prettier guidelines
- Include tests for new features
- Update documentation for API changes

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Shadcn/UI](https://ui.shadcn.com/) - UI component library
- [GSAP](https://greensock.com/gsap/) - Animation library
- [Supabase](https://supabase.com/) - Backend-as-a-service
- [Unicorn Studio](https://unicorn.studio/) - 3D web platform

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Email: support@travelbuddies.app
- Discord: [Join our community](https://discord.gg/travelbuddies)

---

Made with ❤️ by the TravelBuddies team