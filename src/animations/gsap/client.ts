"use client"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TextPlugin } from "gsap/TextPlugin"

// Register plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, TextPlugin)
}

// Simple performance monitor for debugging
class GSAPPerformanceMonitor {
  private enabled: boolean
  private measurements: Map<string, number[]> = new Map()

  constructor(enabled = false) {
    this.enabled = process.env.NODE_ENV === "development" && enabled
  }

  start(label: string): () => void {
    if (!this.enabled) return () => {}

    const startTime = performance.now()

    return () => {
      const endTime = performance.now()
      const duration = endTime - startTime

      if (!this.measurements.has(label)) {
        this.measurements.set(label, [])
      }

      this.measurements.get(label)!.push(duration)

      if (duration > 16.67) { // Log if frame takes longer than 60fps
        console.warn(`GSAP Performance Warning: ${label} took ${duration.toFixed(2)}ms`)
      }
    }
  }

  log(label: string, duration: number) {
    if (this.enabled && duration > 16.67) {
      console.warn(`GSAP Performance Warning: ${label} took ${duration.toFixed(2)}ms`)
    }
  }
}

// Create performance monitor instance
const performanceMonitor = new GSAPPerformanceMonitor(true)

// Export GSAP and utilities for the rest of the app
export { gsap, ScrollTrigger, TextPlugin, performanceMonitor }

// Common animation presets
export const animationPresets = {
  fadeIn: {
    opacity: 0,
    duration: 0.6,
    ease: "power2.out"
  },

  fadeInUp: {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power3.out"
  },

  fadeInDown: {
    opacity: 0,
    y: -30,
    duration: 0.8,
    ease: "power3.out"
  },

  fadeInLeft: {
    opacity: 0,
    x: -30,
    duration: 0.8,
    ease: "power3.out"
  },

  fadeInRight: {
    opacity: 0,
    x: 30,
    duration: 0.8,
    ease: "power3.out"
  },

  scaleIn: {
    opacity: 0,
    scale: 0.8,
    duration: 0.6,
    ease: "back.out(1.7)"
  }
}

// Helper functions for common animation patterns
export const createScrollReveal = async (selector: string, animationType = "fadeInUp") => {
  if (typeof window === "undefined") return null

  const elements = document.querySelectorAll(selector)
  if (elements.length === 0) return null

  const preset = animationPresets[animationType as keyof typeof animationPresets] || animationPresets.fadeInUp

  elements.forEach((element) => {
    gsap.from(element, {
      ...preset,
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        once: true
      }
    })
  })
}

export const createStaggerAnimation = async (selector: string, staggerDelay = 0.1) => {
  if (typeof window === "undefined") return null

  const elements = document.querySelectorAll(selector)
  if (elements.length === 0) return null

  gsap.from(elements, {
    ...animationPresets.fadeInUp,
    stagger: staggerDelay,
    scrollTrigger: {
      trigger: selector,
      start: "top 80%"
    }
  })
}

// Simple timeline creation function
export const createTimeline = () => {
  return gsap.timeline()
}

// Default export
export default gsap