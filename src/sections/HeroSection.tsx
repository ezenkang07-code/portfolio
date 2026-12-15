import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './HeroSection.css'

const TITLE_LETTERS = 'Portfolio'.split('')

export function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const titleEl = titleRef.current
    if (!titleEl) return

    const letters = titleEl.querySelectorAll<HTMLSpanElement>('.hero-section__letter')

    const ctx = gsap.context(() => {
      gsap.fromTo(
        letters,
        {
          y: 64,
          opacity: 0,
          rotation: () => gsap.utils.random(-10, 10),
        },
        {
          y: 0,
          opacity: 1,
          rotation: 0,
          duration: 0.75,
          stagger: 0.045,
          ease: 'back.out(1.7)',
        },
      )
    }, titleEl)

    return () => ctx.revert()
  }, [])

  const handleLetterEnter = (el: HTMLSpanElement) => {
    gsap.to(el, {
      y: -16,
      scale: 1.08,
      rotation: gsap.utils.random(-6, 6),
      duration: 0.28,
      ease: 'back.out(2)',
      overwrite: 'auto',
    })
  }

  const handleLetterLeave = (el: HTMLSpanElement) => {
    gsap.to(el, {
      y: 0,
      scale: 1,
      rotation: 0,
      duration: 0.35,
      ease: 'elastic.out(1, 0.5)',
      overwrite: 'auto',
    })
  }

  return (
    <section className="hero-section" aria-label="Portfolio Title">
      <h2 ref={titleRef} className="hero-section__title" aria-label="Portfolio">
        {TITLE_LETTERS.map((char, index) => (
          <span
            key={`${char}-${index}`}
            className="hero-section__letter"
            aria-hidden="true"
            onMouseEnter={(e) => handleLetterEnter(e.currentTarget)}
            onMouseLeave={(e) => handleLetterLeave(e.currentTarget)}
          >
            {char}
          </span>
        ))}
      </h2>
    </section>
  )
}
