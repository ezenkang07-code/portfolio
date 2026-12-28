import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './KvEmailSection.css'

gsap.registerPlugin(ScrollTrigger)

export function KvEmailSection() {
  const sectionRef = useRef<HTMLElement>(null)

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
      <a href="mailto:kangjy0320@naver.com" className="kv-email__link">
        kangjy0320@naver.com
      </a>
    </section>
  )
}
