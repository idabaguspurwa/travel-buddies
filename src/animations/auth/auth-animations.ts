import { gsap } from "../gsap/client"

// Authentication page animations
export const authPageAnimations = {
  // Login page entrance animation
  loginPage: (container: HTMLElement) => {
    const tl = gsap.timeline()

    // Background gradient animation
    tl.from(container.querySelector('.auth-background') || container, {
      opacity: 0,
      duration: 1,
      ease: "power2.out"
    })
    // Card entrance
    .from(container.querySelector('.login-card') || container, {
      opacity: 0,
      y: 50,
      scale: 0.9,
      duration: 0.8,
      ease: "back.out(1.7)"
    }, "-=0.5")
    // Form elements stagger
    .from(container.querySelectorAll('.form-element'), {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.3")
    // Social buttons
    .from(container.querySelector('.social-auth') || container, {
      opacity: 0,
      y: 20,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.2")

    return tl
  },

  // Sign up page entrance animation
  signUpPage: (container: HTMLElement) => {
    const tl = gsap.timeline()

    tl.from(container.querySelector('.signup-card') || container, {
      opacity: 0,
      y: 50,
      scale: 0.9,
      duration: 0.8,
      ease: "back.out(1.7)"
    })
    .from(container.querySelectorAll('.form-element'), {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.3")
    .from(container.querySelector('.social-auth') || container, {
      opacity: 0,
      y: 20,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.2")

    return tl
  },

  // Forgot password page animation
  forgotPasswordPage: (container: HTMLElement) => {
    const tl = gsap.timeline()

    tl.from(container.querySelector('.forgot-password-card') || container, {
      opacity: 0,
      y: 50,
      scale: 0.9,
      duration: 0.8,
      ease: "back.out(1.7)"
    })
    .from(container.querySelectorAll('.form-element'), {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.3")

    return tl
  },

  // Reset password page animation
  resetPasswordPage: (container: HTMLElement) => {
    const tl = gsap.timeline()

    tl.from(container.querySelector('.reset-password-card') || container, {
      opacity: 0,
      y: 50,
      scale: 0.9,
      duration: 0.8,
      ease: "back.out(1.7)"
    })
    .from(container.querySelectorAll('.form-element'), {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.3")

    return tl
  }
}

// Form interaction animations
export const formAnimations = {
  // Input focus animation
  inputFocus: (input: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(input, {
      scale: 1.02,
      duration: 0.2,
      ease: "power2.out"
    })
    .to(input, {
      borderColor: "#3b82f6",
      boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
      duration: 0.2,
      ease: "power2.out"
    }, 0)

    return tl
  },

  // Input blur animation
  inputBlur: (input: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(input, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out"
    })
    .to(input, {
      borderColor: "#e5e7eb",
      boxShadow: "none",
      duration: 0.2,
      ease: "power2.out"
    }, 0)

    return tl
  },

  // Input error animation
  inputError: (input: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(input, {
      x: -8,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(input, {
      x: 8,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(input, {
      x: -8,
      duration: 0.1,
      ease: "power2.out"
    })
    .to(input, {
      x: 8,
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
      boxShadow: "0 0 0 3px rgba(239, 68, 68, 0.1)",
      duration: 0.3,
      ease: "power2.out"
    }, 0)

    return tl
  },

  // Input success animation
  inputSuccess: (input: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(input, {
      borderColor: "#22c55e",
      boxShadow: "0 0 0 3px rgba(34, 197, 94, 0.1)",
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
  },

  // Button loading animation
  buttonLoading: (button: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(button, {
      scale: 0.98,
      opacity: 0.8,
      duration: 0.2,
      ease: "power2.out"
    })

    return tl
  },

  // Button success animation
  buttonSuccess: (button: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(button, {
      scale: 1.1,
      duration: 0.3,
      ease: "back.out(1.7)"
    })
    .to(button, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out"
    })

    return tl
  },

  // Form submission animation
  formSubmit: (form: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(form.querySelectorAll('.form-element'), {
      opacity: 0.5,
      scale: 0.98,
      duration: 0.3,
      stagger: 0.05,
      ease: "power2.out"
    })

    return tl
  },

  // Form reset animation
  formReset: (form: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(form.querySelectorAll('.form-element'), {
      opacity: 1,
      scale: 1,
      duration: 0.3,
      stagger: 0.05,
      ease: "back.out(1.7)"
    })

    return tl
  }
}

// Social authentication animations
export const socialAuthAnimations = {
  // Google button hover
  googleButtonHover: (button: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(button, {
      scale: 1.05,
      duration: 0.2,
      ease: "power2.out"
    })
    .to(button.querySelector('svg') || button, {
      rotation: 360,
      duration: 0.8,
      ease: "power2.out"
    }, 0)

    return tl
  },

  // Google button leave
  googleButtonLeave: (button: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(button, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out"
    })
    .to(button.querySelector('svg') || button, {
      rotation: 0,
      duration: 0.4,
      ease: "power2.out"
    }, 0)

    return tl
  },

  // OAuth loading animation
  oauthLoading: (button: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(button, {
      opacity: 0.7,
      scale: 0.98,
      duration: 0.2,
      ease: "power2.out"
    })

    return tl
  }
}

// Success/error state animations
export const stateAnimations = {
  // Success card animation
  successCard: (card: HTMLElement) => {
    const tl = gsap.timeline()

    tl.from(card, {
      opacity: 0,
      scale: 0.8,
      duration: 0.5,
      ease: "back.out(1.7)"
    })
    .to(card.querySelector('.success-icon') || card, {
      scale: 1.2,
      duration: 0.3,
      ease: "back.out(1.7)",
      yoyo: true,
      repeat: 1
    }, "-=0.2")

    return tl
  },

  // Error card animation
  errorCard: (card: HTMLElement) => {
    const tl = gsap.timeline()

    tl.from(card, {
      opacity: 0,
      scale: 0.8,
      duration: 0.5,
      ease: "back.out(1.7)"
    })
    .to(card, {
      x: -10,
      duration: 0.1,
      ease: "power2.out",
      yoyo: true,
      repeat: 3
    }, "-=0.2")

    return tl
  },

  // Loading spinner animation
  loadingSpinner: (spinner: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(spinner, {
      rotation: 360,
      duration: 1,
      ease: "none",
      repeat: -1
    })

    return tl
  },

  // Pulse animation for important elements
  pulse: (element: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(element, {
      scale: 1.05,
      opacity: 0.8,
      duration: 1,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    })

    return tl
  }
}

// Password strength indicator animations
export const passwordAnimations = {
  // Weak password
  weakPassword: (indicator: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(indicator, {
      backgroundColor: "#ef4444",
      width: "33%",
      duration: 0.3,
      ease: "power2.out"
    })

    return tl
  },

  // Medium password
  mediumPassword: (indicator: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(indicator, {
      backgroundColor: "#f59e0b",
      width: "66%",
      duration: 0.3,
      ease: "power2.out"
    })

    return tl
  },

  // Strong password
  strongPassword: (indicator: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(indicator, {
      backgroundColor: "#22c55e",
      width: "100%",
      duration: 0.3,
      ease: "power2.out"
    })
    .to(indicator, {
      scale: 1.1,
      duration: 0.2,
      ease: "back.out(1.7)",
      yoyo: true,
      repeat: 1
    }, "-=0.1")

    return tl
  }
}

// Profile page animations
export const profileAnimations = {
  // Profile page entrance
  profilePage: (container: HTMLElement) => {
    const tl = gsap.timeline()

    tl.from(container.querySelector('.profile-content') || container, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power3.out"
    })
    .from(container.querySelectorAll('.form-element'), {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.3")

    return tl
  },

  // Avatar upload animation
  avatarUpload: (avatar: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(avatar, {
      scale: 1.1,
      duration: 0.2,
      ease: "back.out(1.7)"
    })
    .to(avatar, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out"
    })

    return tl
  },

  // Profile update success
  profileUpdateSuccess: (card: HTMLElement) => {
    const tl = gsap.timeline()

    tl.to(card, {
      borderColor: "#22c55e",
      duration: 0.3,
      ease: "power2.out"
    })
    .from(card.querySelector('.success-checkmark') || card, {
      scale: 0,
      opacity: 0,
      duration: 0.4,
      ease: "back.out(1.7)"
    }, "-=0.1")

    return tl
  }
}