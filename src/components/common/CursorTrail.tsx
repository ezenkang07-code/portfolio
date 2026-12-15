import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { TRAIL_ICONS } from '../../data/trailIcons'
import './CursorTrail.css'

const SPAWN_DISTANCE_PX = 160

export function CursorTrail() {
  const containerRef = useRef<HTMLDivElement>(null)
  const indexRef = useRef(0)
  const lastPosRef = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const spawnIcon = (x: number, y: number) => {
      const src = TRAIL_ICONS[indexRef.current % TRAIL_ICONS.length]
      indexRef.current += 1

      const img = document.createElement('img')
      img.src = src
      img.alt = ''
      img.draggable = false
      img.className = 'cursor-trail__icon'
      img.style.left = `${x}px`
      img.style.top = `${y}px`
      container.appendChild(img)

      const randomRotation = gsap.utils.random(-18, 18)
      const dropRotation = randomRotation + gsap.utils.random(-30, 30)

      gsap
        .timeline({
          onComplete: () => {
            img.remove()
          },
        })
        .fromTo(
          img,
          {
            xPercent: -50,
            yPercent: -50,
            scale: 0.4,
            opacity: 0,
            rotation: randomRotation,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.16,
            ease: 'back.out(1.6)',
          },
        )
        .to(img, {
          y: '+=200',
          rotation: dropRotation,
          duration: 0.65,
          ease: 'power3.in',
        })
        .to(
          img,
          {
            opacity: 0,
            scale: 0.75,
            duration: 0.28,
            ease: 'power1.in',
          },
          '-=0.28',
        )
    }

    const handleMouseMove = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      if (
        target?.closest(
          '.folder-card, .site-header, .hero-section__title, .site-footer__email',
        )
      ) {
        lastPosRef.current = { x: event.clientX, y: event.clientY }
        return
      }

      const prev = lastPosRef.current
      if (!prev) {
        lastPosRef.current = { x: event.clientX, y: event.clientY }
        spawnIcon(event.clientX, event.clientY)
        return
      }

      const dx = event.clientX - prev.x
      const dy = event.clientY - prev.y
      const distance = Math.hypot(dx, dy)

      if (distance >= SPAWN_DISTANCE_PX) {
        lastPosRef.current = { x: event.clientX, y: event.clientY }
        spawnIcon(event.clientX, event.clientY)
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      gsap.killTweensOf(container.children)
      container.replaceChildren()
    }
  }, [])

  return <div ref={containerRef} className="cursor-trail" aria-hidden="true" />
}
