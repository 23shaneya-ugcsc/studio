"use client"

import { useEffect, useState } from "react"

// Easing function for a smooth animation
function easeOutQuint(t: number) {
  return 1 - Math.pow(1 - t, 5)
}

export function NumberTicker({
  value,
  formatter = (val) => val.toLocaleString(),
}: {
  value: number
  formatter?: (val: number) => string
}) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    let animationFrameId: number
    const startValue = displayValue
    // Ensure endValue is a valid number, default to 0 if not
    const endValue = isNaN(value) ? 0 : value
    const duration = 1500 // Animation duration in milliseconds
    let startTime: number | null = null

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easedProgress = easeOutQuint(progress)
      const currentValue = startValue + (endValue - startValue) * easedProgress

      setDisplayValue(currentValue)

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate)
      } else {
        // Ensure the final value is exactly the endValue
        setDisplayValue(endValue)
      }
    }

    animationFrameId = requestAnimationFrame(animate)

    // Cleanup function to cancel the animation frame on component unmount
    return () => cancelAnimationFrame(animationFrameId)
    // Rerun animation only when the 'value' prop changes
  }, [value])

  return <span>{formatter(displayValue)}</span>
}
