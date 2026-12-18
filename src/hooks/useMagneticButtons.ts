import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'

/**
 * Applies a magnetic hover effect to each button inside `.magnetic-zone` wrappers
 * within the referenced container using GSAP.
 */
export function useMagneticButtons(
  containerRef: RefObject<HTMLElement | null>,
  strength = 0.4,
) {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const zones = Array.from(
      container.querySelectorAll<HTMLElement>('[data-magnetic-zone]'),
    )
    const cleanups: Array<() => void> = []

    zones.forEach((zone) => {
      const btn = zone.querySelector<HTMLElement>('[data-magnetic-btn]')
      if (!btn) return

      const handleMouseMove = (e: MouseEvent) => {
        const rect = zone.getBoundingClientRect()
        const x = gsap.utils.mapRange(
          rect.left,
          rect.right,
          -rect.width / 2,
          rect.width / 2,
          e.clientX,
        )
        const y = gsap.utils.mapRange(
          rect.top,
          rect.bottom,
          -rect.height / 2,
          rect.height / 2,
          e.clientY,
        )

        gsap.to(btn, {
          x: x * strength,
          y: y * strength,
          duration: 0.4,
          ease: 'power2.out',
          overwrite: true,
        })
      }

      const handleMouseLeave = () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: 'elastic.out(1, 0.4)',
          overwrite: true,
        })
      }

      zone.addEventListener('mousemove', handleMouseMove)
      zone.addEventListener('mouseleave', handleMouseLeave)

      cleanups.push(() => {
        zone.removeEventListener('mousemove', handleMouseMove)
        zone.removeEventListener('mouseleave', handleMouseLeave)
        gsap.killTweensOf(btn)
      })
    })

    return () => {
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [containerRef, strength])
}
