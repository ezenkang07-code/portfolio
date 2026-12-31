import { useEffect, useRef, useState, type MouseEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './KvEmailSection.css'

gsap.registerPlugin(ScrollTrigger)

const CONTACT_EMAIL = 'kangjy0320@naver.com'
const BLOG_URL = 'https://blog.naver.com/eomandahn77'
const INSTAGRAM_URL = 'https://www.instagram.com/kkeeyux/'

export function KvEmailSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const lastTriggerRef = useRef(0)
  const touchStartYRef = useRef<number | null>(null)
  const isMobileOpenRef = useRef(false)

  useEffect(() => {
    isMobileOpenRef.current = isMobileOpen
  }, [isMobileOpen])

  const handleCopyEmail = (event: MouseEvent<HTMLButtonElement>) => {
    navigator.clipboard?.writeText(CONTACT_EMAIL).catch(() => { })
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

      const mm = gsap.matchMedia()

      mm.add('(min-width: 769px)', () => {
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
      })
    }, sectionEl)

    ScrollTrigger.refresh()

    return () => {
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    const mobileMq = window.matchMedia('(max-width: 768px)')

    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        setIsMobileOpen(false)
      }
    }

    const handleWheel = (e: WheelEvent) => {
      if (!mobileMq.matches) return
      e.preventDefault()

      if (Math.abs(e.deltaY) < 8) return

      const now = Date.now()
      if (now - lastTriggerRef.current < 900) return

      if (e.deltaY > 0) {
        lastTriggerRef.current = now
        setIsMobileOpen((prev) => !prev)
      } else if (e.deltaY < 0 && isMobileOpenRef.current) {
        lastTriggerRef.current = now
        setIsMobileOpen(false)
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      if (!mobileMq.matches || e.touches.length === 0) return
      touchStartYRef.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (!mobileMq.matches || touchStartYRef.current === null || e.changedTouches.length === 0) {
        touchStartYRef.current = null
        return
      }

      const deltaY = touchStartYRef.current - e.changedTouches[0].clientY
      touchStartYRef.current = null

      if (Math.abs(deltaY) < 28) return

      const now = Date.now()
      if (now - lastTriggerRef.current < 900) return

      if (deltaY > 0) {
        lastTriggerRef.current = now
        setIsMobileOpen((prev) => !prev)
      } else if (deltaY < 0 && isMobileOpenRef.current) {
        lastTriggerRef.current = now
        setIsMobileOpen(false)
      }
    }

    const handleToggleEvent = () => {
      if (!mobileMq.matches) return
      setIsMobileOpen((prev) => !prev)
    }

    mobileMq.addEventListener('change', handleMediaChange)
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    window.addEventListener('portfolio-mobile-footer-toggle', handleToggleEvent)

    return () => {
      mobileMq.removeEventListener('change', handleMediaChange)
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('portfolio-mobile-footer-toggle', handleToggleEvent)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`kv-email${isMobileOpen ? ' is-open' : ''}`}
      aria-label="Contact Email"
    >
      <button
        type="button"
        className="kv-email__link"
        onClick={handleCopyEmail}
        aria-label={`Copy email address ${CONTACT_EMAIL}`}
      >
        {CONTACT_EMAIL}
      </button>

      <div className="kv-email__bottom">
        <p className="kv-email__copyright">
          © copyright KANGJIYOON. All Right Reserved.
        </p>

        <div className="kv-email__socials" aria-label="소셜 링크">
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="kv-email__social-link"
            aria-label="Naver Blog"
          >
            <img
              src="/icon/footer-blog.svg"
              alt=""
              className="kv-email__social-icon"
              draggable={false}
            />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="kv-email__social-link"
            aria-label="Instagram"
          >
            <img
              src="/icon/footer-insta.svg"
              alt=""
              className="kv-email__social-icon"
              draggable={false}
            />
          </a>
        </div>
      </div>
    </section>
  )
}
