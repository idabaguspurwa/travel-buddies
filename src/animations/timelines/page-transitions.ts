import { gsap } from "../gsap/client"

// Page transition timelines
export const pageTransitionTimelines = {
  // Landing page animations
  landingHero: (container: HTMLElement) => {
    const tl = gsap.timeline()

    // Animate hero content
    tl.from(container.querySelector("[data-hero-title]"), {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out"
    })
    .from(container.querySelector("[data-hero-subtitle]"), {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power2.out"
    }, "-=0.6")
    .from(container.querySelector("[data-hero-cta]"), {
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      ease: "back.out(1.7)"
    }, "-=0.4")
    .from(container.querySelectorAll("[data-hero-feature]"), {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.3")

    return tl
  },

  // Trip list page animations
  tripList: (container: HTMLElement) => {
    const tl = gsap.timeline()

    // Animate page header
    tl.from(container.querySelector("[data-page-header]"), {
      opacity: 0,
      y: -30,
      duration: 0.6,
      ease: "power2.out"
    })
    // Animate filter controls
    .from(container.querySelector("[data-filters]"), {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.3")
    // Animate trip cards
    .from(container.querySelectorAll("[data-trip-card]"), {
      opacity: 0,
      scale: 0.95,
      y: 20,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out"
    }, "-=0.2")

    return tl
  },

  // Trip detail page animations
  tripDetail: (container: HTMLElement) => {
    const tl = gsap.timeline()

    // Animate trip header
    tl.from(container.querySelector("[data-trip-header]"), {
      opacity: 0,
      y: -30,
      duration: 0.8,
      ease: "power3.out"
    })
    // Animate trip info cards
    .from(container.querySelectorAll("[data-info-card]"), {
      opacity: 0,
      scale: 0.95,
      duration: 0.6,
      stagger: 0.08,
      ease: "back.out(1.7)"
    }, "-=0.4")
    // Animate budget section
    .from(container.querySelector("[data-budget-section]"), {
      opacity: 0,
      x: -30,
      duration: 0.7,
      ease: "power2.out"
    }, "-=0.3")
    // Animate participants
    .from(container.querySelectorAll("[data-participant]"), {
      opacity: 0,
      scale: 0.8,
      duration: 0.5,
      stagger: 0.05,
      ease: "back.out(1.7)"
    }, "-=0.2")

    return tl
  },

  // Create/edit trip page animations
  tripForm: (container: HTMLElement) => {
    const tl = gsap.timeline()

    // Animate form sections
    tl.from(container.querySelector("[data-form-header]"), {
      opacity: 0,
      y: -30,
      duration: 0.6,
      ease: "power2.out"
    })
    .from(container.querySelectorAll("[data-form-section]"), {
      opacity: 0,
      y: 20,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.3")
    .from(container.querySelector("[data-form-actions]"), {
      opacity: 0,
      y: 20,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.2")

    return tl
  },

  // Profile page animations
  profile: (container: HTMLElement) => {
    const tl = gsap.timeline()

    // Animate profile header
    tl.from(container.querySelector("[data-profile-header]"), {
      opacity: 0,
      y: -30,
      duration: 0.8,
      ease: "power3.out"
    })
    // Animate profile stats
    .from(container.querySelectorAll("[data-stat-card]"), {
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      stagger: 0.1,
      ease: "back.out(1.7)"
    }, "-=0.4")
    // Animate settings sections
    .from(container.querySelectorAll("[data-settings-section]"), {
      opacity: 0,
      y: 20,
      duration: 0.5,
      stagger: 0.08,
      ease: "power2.out"
    }, "-=0.3")

    return tl
  }
}

// Page transition effects
export const pageTransitionEffects = {
  // Fade transition between pages
  fadeTransition: (
    onComplete: () => void,
    duration: number = 0.3
  ) => {
    const tl = gsap.timeline()

    tl.to("body", {
      opacity: 0,
      duration,
      ease: "power2.inOut",
      onComplete
    })

    return tl
  },

  // Slide transition
  slideTransition: (
    direction: "left" | "right" | "up" | "down" = "right",
    onComplete: () => void,
    duration: number = 0.4
  ) => {
    const tl = gsap.timeline()

    const transforms = {
      left: { x: "-100%" },
      right: { x: "100%" },
      up: { y: "-100%" },
      down: { y: "100%" }
    }

    tl.to("body", {
      ...transforms[direction],
      duration,
      ease: "power2.inOut",
      onComplete
    })

    return tl
  },

  // Scale transition
  scaleTransition: (
    onComplete: () => void,
    duration: number = 0.3
  ) => {
    const tl = gsap.timeline()

    tl.to("body", {
      scale: 1.1,
      opacity: 0,
      duration,
      ease: "power2.inOut",
      onComplete
    })

    return tl
  }
}

// Route change animations for Next.js
export const routeChangeAnimations = {
  // Animation before route change
  beforeRouteChange: (
    onComplete: () => void
  ) => {
    const tl = gsap.timeline()

    tl.to("[data-page-content]", {
      opacity: 0,
      y: 20,
      duration: 0.3,
      ease: "power2.in",
      onComplete
    })

    return tl
  },

  // Animation after route change
  afterRouteChange: (
    container: HTMLElement,
    onComplete: () => void
  ) => {
    const tl = gsap.timeline()

    tl.from(container, {
      opacity: 0,
      y: 20,
      duration: 0.4,
      ease: "power3.out",
      onComplete
    })

    return tl
  }
}

// Shared animation utilities
export const sharedAnimations = {
  // Loading animation
  loadingAnimation: (element: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(element, {
      opacity: 1,
      duration: 0.3,
      ease: "power2.out"
    })

    return tl
  },

  // Success animation
  successAnimation: (element: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(element, {
      scale: 1.1,
      duration: 0.2,
      ease: "power2.out"
    })
    .to(element, {
      scale: 1,
      duration: 0.2,
      ease: "power2.inOut"
    })

    return tl
  },

  // Error shake animation
  errorShake: (element: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(element, {
      x: -10,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(element, {
      x: 10,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(element, {
      x: -10,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(element, {
      x: 10,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(element, {
      x: 0,
      duration: 0.1,
      ease: "power2.out"
    })

    return tl
  }
}