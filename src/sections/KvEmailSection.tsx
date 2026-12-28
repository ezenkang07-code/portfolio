import { useEffect, useRef, type MouseEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './KvEmailSection.css'

gsap.registerPlugin(ScrollTrigger)

const CONTACT_EMAIL = 'kangjy0320@naver.com'

export function KvEmailSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const handleCopyEmail = (event: MouseEvent<HTMLButtonElement>) => {
    navigator.clipboard?.writeText(CONTACT_EMAIL).catch(() => {})
    window.dispatchEvent(
      new CustomEvent('portfolio-email-copied', {
        detail: { x: event.clientX, y: event.clientY },
      }),
    )
  }

  useEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const linkEl = sectionEl.querySelector<HTMLElement>('.kv-email__link')
      if (!linkEl) return

      gsap.fromTo(
        linkEl,
        { y: 48, scale: 0.92, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 86%',
            once: true,
          },
        },
      )
    }, sectionEl)

    ScrollTrigger.refresh()

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section ref={sectionRef} className="kv-email" aria-label="Contact Email">
      <button
        type="button"
        className="kv-email__link"
        onClick={handleCopyEmail}
        aria-label={`Copy email address ${CONTACT_EMAIL}`}
      >
        {CONTACT_EMAIL}
      </button>
    </section>
  )
}
