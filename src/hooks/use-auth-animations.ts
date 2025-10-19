import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import {
  authPageAnimations,
  formAnimations,
  socialAuthAnimations,
  stateAnimations,
  passwordAnimations,
  profileAnimations
} from '@/animations/auth/auth-animations'

export const useAuthAnimations = (
  pageType: 'login' | 'signup' | 'forgot-password' | 'reset-password' | 'profile'
) => {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const ctx = gsap.context(() => {
      // Page entrance animation
      switch (pageType) {
        case 'login':
          authPageAnimations.loginPage(container)
          break
        case 'signup':
          authPageAnimations.signUpPage(container)
          break
        case 'forgot-password':
          authPageAnimations.forgotPasswordPage(container)
          break
        case 'reset-password':
          authPageAnimations.resetPasswordPage(container)
          break
        case 'profile':
          profileAnimations.profilePage(container)
          break
        default:
          authPageAnimations.loginPage(container)
      }

      // Setup form element animations
      const formElements = container.querySelectorAll('input, textarea, select')
      formElements.forEach((element) => {
        const htmlElement = element as HTMLElement

        // Focus animation
        const focusHandler = () => {
          formAnimations.inputFocus(htmlElement)
        }

        // Blur animation
        const blurHandler = () => {
          formAnimations.inputBlur(htmlElement)
        }

        htmlElement.addEventListener('focus', focusHandler)
        htmlElement.addEventListener('blur', blurHandler)

        // Store handlers for cleanup
        htmlElement.addEventListener('cleanup', () => {
          htmlElement.removeEventListener('focus', focusHandler)
          htmlElement.removeEventListener('blur', blurHandler)
        })
      })

      // Setup button animations
      const buttons = container.querySelectorAll('button')
      buttons.forEach((button) => {
        const htmlButton = button as HTMLElement

        // Hover animation
        const hoverHandler = () => {
          if (htmlButton.classList.contains('google-signin')) {
            socialAuthAnimations.googleButtonHover(htmlButton)
          }
        }

        // Leave animation
        const leaveHandler = () => {
          if (htmlButton.classList.contains('google-signin')) {
            socialAuthAnimations.googleButtonLeave(htmlButton)
          }
        }

        htmlButton.addEventListener('mouseenter', hoverHandler)
        htmlButton.addEventListener('mouseleave', leaveHandler)

        // Store handlers for cleanup
        htmlButton.addEventListener('cleanup', () => {
          htmlButton.removeEventListener('mouseenter', hoverHandler)
          htmlButton.removeEventListener('mouseleave', leaveHandler)
        })
      })

      // Setup password strength indicator if present
      const passwordInput = container.querySelector('input[type="password"]') as HTMLElement
      if (passwordInput) {
        const strengthIndicator = container.querySelector('.password-strength') as HTMLElement

        if (strengthIndicator) {
          const passwordHandler = () => {
            const password = (passwordInput as HTMLInputElement).value
            let strength = 'weak'

            // Simple strength calculation
            if (password.length >= 8) {
              if (/[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) {
                strength = 'strong'
              } else if (/[A-Z]/.test(password) || /[0-9]/.test(password)) {
                strength = 'medium'
              }
            }

            switch (strength) {
              case 'weak':
                passwordAnimations.weakPassword(strengthIndicator)
                break
              case 'medium':
                passwordAnimations.mediumPassword(strengthIndicator)
                break
              case 'strong':
                passwordAnimations.strongPassword(strengthIndicator)
                break
            }
          }

          passwordInput.addEventListener('input', passwordHandler)
          passwordInput.addEventListener('cleanup', () => {
            passwordInput.removeEventListener('input', passwordHandler)
          })
        }
      }
    }, containerRef)

    return () => {
      // Cleanup event listeners
      const elements = container.querySelectorAll('*')
      elements.forEach((element) => {
        const htmlElement = element as HTMLElement
        htmlElement.dispatchEvent(new Event('cleanup'))
      })

      ctx.revert()
    }
  }, [pageType])

  // Animation methods for external use
  const animateInputError = (inputId: string) => {
    const input = containerRef.current?.querySelector(`#${inputId}`) as HTMLElement
    if (input) {
      formAnimations.inputError(input)
    }
  }

  const animateInputSuccess = (inputId: string) => {
    const input = containerRef.current?.querySelector(`#${inputId}`) as HTMLElement
    if (input) {
      formAnimations.inputSuccess(input)
    }
  }

  const animateButtonLoading = (buttonId: string) => {
    const button = containerRef.current?.querySelector(`#${buttonId}`) as HTMLElement
    if (button) {
      formAnimations.buttonLoading(button)
    }
  }

  const animateButtonSuccess = (buttonId: string) => {
    const button = containerRef.current?.querySelector(`#${buttonId}`) as HTMLElement
    if (button) {
      formAnimations.buttonSuccess(button)
    }
  }

  const animateFormSubmit = (formId?: string) => {
    const form = formId
      ? containerRef.current?.querySelector(`#${formId}`)
      : containerRef.current?.querySelector('form')

    if (form) {
      formAnimations.formSubmit(form as HTMLElement)
    }
  }

  const animateFormReset = (formId?: string) => {
    const form = formId
      ? containerRef.current?.querySelector(`#${formId}`)
      : containerRef.current?.querySelector('form')

    if (form) {
      formAnimations.formReset(form as HTMLElement)
    }
  }

  const animateSuccessCard = (cardSelector: string) => {
    const card = containerRef.current?.querySelector(cardSelector) as HTMLElement
    if (card) {
      stateAnimations.successCard(card)
    }
  }

  const animateErrorCard = (cardSelector: string) => {
    const card = containerRef.current?.querySelector(cardSelector) as HTMLElement
    if (card) {
      stateAnimations.errorCard(card)
    }
  }

  const animateAvatarUpload = (avatarSelector: string) => {
    const avatar = containerRef.current?.querySelector(avatarSelector) as HTMLElement
    if (avatar) {
      profileAnimations.avatarUpload(avatar)
    }
  }

  const animateProfileUpdateSuccess = (cardSelector: string) => {
    const card = containerRef.current?.querySelector(cardSelector) as HTMLElement
    if (card) {
      profileAnimations.profileUpdateSuccess(card)
    }
  }

  return {
    containerRef,
    animateInputError,
    animateInputSuccess,
    animateButtonLoading,
    animateButtonSuccess,
    animateFormSubmit,
    animateFormReset,
    animateSuccessCard,
    animateErrorCard,
    animateAvatarUpload,
    animateProfileUpdateSuccess
  }
}
