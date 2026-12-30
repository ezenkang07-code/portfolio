import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './AiWorkflowSection.css'

gsap.registerPlugin(ScrollTrigger)

interface ToolkitCard {
  id: string
  icon: string
  name: string
}

const WORKFLOW_CARDS: ToolkitCard[] = [
  { id: 'ai-card-1', icon: '/icon/chat-gpt.svg', name: 'ChatGPT' },
  { id: 'ai-card-2', icon: '/icon/gemini.svg', name: 'Gemini' },
  { id: 'ai-card-3', icon: '/icon/antigravity.svg', name: 'Antigravity' },
  { id: 'ai-card-4', icon: '/icon/flow.svg', name: 'Google Flow' },
]

/* Clean vector silhouette matching the main KV folder (163:137 ratio) */
const FOLDER_PATH =
  'M 0 18 Q 0 0 18 0 L 120 0 Q 132 0 138 10 L 150 30 Q 156 40 168 40 L 308 40 Q 326 40 326 58 L 326 256 Q 326 274 308 274 L 18 274 Q 0 274 0 256 Z'

export function AiWorkflowSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const headerEls = sectionEl.querySelectorAll<HTMLElement>(
        '.ai-workflow__title, .ai-workflow__subtitle',
      )
      if (headerEls.length > 0) {
        gsap.fromTo(
          headerEls,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top 84%',
              once: true,
            },
          },
        )
      }

      const cards = sectionEl.querySelectorAll<HTMLElement>('.ai-folder-card')
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 36, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.ai-workflow__grid',
              start: 'top 85%',
              once: true,
            },
          },
        )
      }

      const logos = sectionEl.querySelectorAll<HTMLElement>(
        '.ai-folder-card__logo-wrap',
      )
      if (logos.length > 0) {
        gsap.fromTo(
          logos,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: 0.2,
            stagger: 0.1,
            ease: 'back.out(1.6)',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.ai-workflow__grid',
              start: 'top 85%',
              once: true,
            },
          },
        )
      }
    }, sectionEl)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="ai-workflow"
      className="ai-workflow"
      aria-label="My AI Toolkit"
      data-header-theme="light"
    >
      <header className="ai-workflow__header">
        <h2 className="ai-workflow__title">My AI Toolkit</h2>
        <p className="ai-workflow__subtitle">
          아이디어를 더 빠르게 구현하고, 결과물의 완성도를 높여준 4가지 AI 도구
        </p>
      </header>

      <div className="ai-workflow__grid">
        {WORKFLOW_CARDS.map((card) => (
          <article key={card.id} className="ai-folder-card">
            <div className="ai-folder-card__logo-wrap" aria-hidden="true">
              <img
                src={card.icon}
                alt=""
                className="ai-folder-card__logo"
                draggable={false}
              />
            </div>

            <svg
              className="ai-folder-card__svg"
              viewBox="0 0 326 274"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={FOLDER_PATH}
                fill="#ffffff"
                stroke="rgba(17, 17, 17, 0.08)"
                strokeWidth="1.2"
              />
            </svg>

            <div className="ai-folder-card__tab">
              <span className="ai-folder-card__name">{card.name}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
