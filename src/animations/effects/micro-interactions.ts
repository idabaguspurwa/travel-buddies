import { gsap } from "../gsap/client"

// Button hover effects
export const buttonEffects = {
  // Standard hover effect
  hover: (button: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(button, {
      scale: 1.05,
      duration: 0.2,
      ease: "power2.out"
    })

    return tl
  },

  hoverReverse: (button: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(button, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out"
    })

    return tl
  },

  // Ripple effect
  ripple: (button: HTMLElement, event: MouseEvent) => {
    const rect = button.getBoundingClientRect()
    const ripple = document.createElement("span")
    const size = Math.max(rect.width, rect.height)
    const x = event.clientX - rect.left - size / 2
    const y = event.clientY - rect.top - size / 2

    ripple.style.width = ripple.style.height = size + "px"
    ripple.style.left = x + "px"
    ripple.style.top = y + "px"
    ripple.classList.add("ripple")

    button.appendChild(ripple)

    const tl = gsap.timeline()
    tl.fromTo(ripple, {
      scale: 0,
      opacity: 1
    }, {
      scale: 1,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      onComplete: () => ripple.remove()
    })

    return tl
  },

  // Loading state
  loading: (button: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(button, {
      opacity: 0.7,
      scale: 0.98,
      duration: 0.2,
      ease: "power2.out"
    })

    return tl
  },

  loadingComplete: (button: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(button, {
      opacity: 1,
      scale: 1,
      duration: 0.2,
      ease: "back.out(1.7)"
    })

    return tl
  }
}

// Card hover effects
export const cardEffects = {
  // Standard card lift
  lift: (card: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(card, {
      y: -8,
      scale: 1.02,
      duration: 0.3,
      ease: "power2.out"
    })
    .to(card.querySelector("[data-card-shadow]") || card, {
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
      duration: 0.3,
      ease: "power2.out"
    }, 0)

    return tl
  },

  liftReverse: (card: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(card, {
      y: 0,
      scale: 1,
      duration: 0.3,
      ease: "power2.out"
    })
    .to(card.querySelector("[data-card-shadow]") || card, {
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
      duration: 0.3,
      ease: "power2.out"
    }, 0)

    return tl
  },

  // Image zoom effect
  imageZoom: (card: HTMLElement) => {
    const image = card.querySelector("[data-card-image]") as HTMLElement
    if (!image) return

    const tl = gsap.timeline()

    tl.to(image, {
      scale: 1.1,
      duration: 0.4,
      ease: "power2.out"
    })

    return tl
  },

  imageZoomReverse: (card: HTMLElement) => {
    const image = card.querySelector("[data-card-image]") as HTMLElement
    if (!image) return

    const tl = gsap.timeline()

    tl.to(image, {
      scale: 1,
      duration: 0.4,
      ease: "power2.out"
    })

    return tl
  }
}

// Input field effects
export const inputEffects = {
  // Focus effect
  focus: (input: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(input, {
      borderColor: "#0ea5e9",
      boxShadow: "0 0 0 3px rgba(14, 165, 233, 0.1)",
      duration: 0.2,
      ease: "power2.out"
    })

    return tl
  },

  focusReverse: (input: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(input, {
      borderColor: "#e2e8f0",
      boxShadow: "none",
      duration: 0.2,
      ease: "power2.out"
    })

    return tl
  },

  // Error shake
  error: (input: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(input, {
      x: -5,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(input, {
      x: 5,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(input, {
      x: -5,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(input, {
      x: 5,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(input, {
      x: 0,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(input, {
      borderColor: "#ef4444",
      duration: 0.2,
      ease: "power2.out"
    }, 0)

    return tl
  },

  // Success effect
  success: (input: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(input, {
      borderColor: "#22c55e",
      duration: 0.3,
      ease: "power2.out"
    })
    .to(input, {
      scale: 1.02,
      duration: 0.2,
      ease: "back.out(1.7)",
      yoyo: true,
      repeat: 1
    }, 0)

    return tl
  }
}

// Navigation effects
export const navigationEffects = {
  // Mobile menu toggle
  menuOpen: (menu: HTMLElement) => {
    const tl = gsap.timeline()

    tl.set(menu, {
      display: "block"
    })
    .fromTo(menu, {
      opacity: 0,
      x: "-100%"
    }, {
      opacity: 1,
      x: "0%",
      duration: 0.4,
      ease: "power3.out"
    })
    .from(menu.querySelectorAll("[data-menu-item]"), {
      opacity: 0,
      x: -20,
      duration: 0.3,
      stagger: 0.05,
      ease: "power2.out"
    }, "-=0.2")

    return tl
  },

  menuClose: (menu: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(menu.querySelectorAll("[data-menu-item]"), {
      opacity: 0,
      x: -20,
      duration: 0.2,
      stagger: 0.03,
      ease: "power2.in"
    })
    .to(menu, {
      opacity: 0,
      x: "-100%",
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        gsap.set(menu, { display: "none" })
      }
    }, "-=0.1")

    return tl
  },

  // Dropdown menu
  dropdownOpen: (dropdown: HTMLElement) => {
    const tl = gsap.timeline()

    tl.set(dropdown, {
      display: "block",
      opacity: 0,
      scale: 0.95
    })
    .to(dropdown, {
      opacity: 1,
      scale: 1,
      duration: 0.2,
      ease: "back.out(1.7)"
    })

    return tl
  },

  dropdownClose: (dropdown: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(dropdown, {
      opacity: 0,
      scale: 0.95,
      duration: 0.15,
      ease: "power2.in",
      onComplete: () => {
        gsap.set(dropdown, { display: "none" })
      }
    })

    return tl
  }
}

// Modal effects
export const modalEffects = {
  // Modal open
  open: (modal: HTMLElement, backdrop: HTMLElement) => {
    const tl = gsap.timeline()

    tl.set(backdrop, {
      display: "block",
      opacity: 0
    })
    .set(modal, {
      display: "block",
      opacity: 0,
      scale: 0.9,
      y: 20
    })
    .to(backdrop, {
      opacity: 1,
      duration: 0.3,
      ease: "power2.out"
    })
    .to(modal, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.4,
      ease: "back.out(1.7)"
    }, "-=0.2")

    return tl
  },

  // Modal close
  close: (modal: HTMLElement, backdrop: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(modal, {
      opacity: 0,
      scale: 0.9,
      y: 20,
      duration: 0.3,
      ease: "power2.in"
    })
    .to(backdrop, {
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        gsap.set([backdrop, modal], { display: "none" })
      }
    }, "-=0.2")

    return tl
  }
}

// Loading and progress effects
export const loadingEffects = {
  // Skeleton loading
  skeleton: (element: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(element, {
      opacity: 0.7,
      duration: 0.8,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true
    })

    return tl
  },

  // Progress bar
  progressBar: (progressBar: HTMLElement, progress: number) => {
    const tl = gsap.timeline()

    tl.to(progressBar, {
      width: `${progress}%`,
      duration: 0.8,
      ease: "power2.out"
    })

    return tl
  },

  // Spinner
  spinner: (spinner: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(spinner, {
      rotation: 360,
      duration: 1,
      ease: "none",
      repeat: -1
    })

    return tl
  }
}

// Notification effects
export const notificationEffects = {
  // Slide in notification
  slideIn: (notification: HTMLElement) => {
    const tl = gsap.timeline()

    tl.set(notification, {
      display: "block",
      y: "-100%"
    })
    .to(notification, {
      y: "0%",
      duration: 0.4,
      ease: "back.out(1.7)"
    })

    return tl
  },

  // Slide out notification
  slideOut: (notification: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(notification, {
      y: "-100%",
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        gsap.set(notification, { display: "none" })
      }
    })

    return tl
  },

  // Pulse notification
  pulse: (notification: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(notification, {
      scale: 1.05,
      duration: 0.3,
      ease: "power2.out",
      yoyo: true,
      repeat: 1
    })

    return tl
  }
}