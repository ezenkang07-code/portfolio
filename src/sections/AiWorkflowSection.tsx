import { useEffect, useRef, type CSSProperties } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './AiWorkflowSection.css'

gsap.registerPlugin(ScrollTrigger)

interface ToolkitCardItem {
  id: string
  title: string
  baseBg: string
  blobColor: string
  accentColor: string
  icon: string
  points: { num: string; text: string }[]
  footerLabel: string
  footerSub: string
}

const TOOLKIT_CARDS: ToolkitCardItem[] = [
  {
    id: 'chatgpt',
    title: 'ChatGPT',
    baseBg: '#fee6d6',
    blobColor: '#ff7a52',
    accentColor: '#9c3211',
    icon: '/icon/chat-gpt.svg',
    points: [
      {
        num: '01.',
        text: '레퍼런스 기반 신규 이미지 생성',
      },
      {
        num: '02.',
        text: 'HTML·CSS·JS 하드코딩 질의응답',
      },
      {
        num: '03.',
        text: '코드 원리 이해 및 퍼블리싱 학습',
      },
    ],
    footerLabel: 'Image & Code Learning',
    footerSub: '레퍼런스 이미지 생성 · 하드코딩 학습',
  },
  {
    id: 'gemini',
    title: 'Gemini',
    baseBg: '#d8f4ff',
    blobColor: '#3cbce8',
    accentColor: '#00628a',
    icon: '/icon/gemini.svg',
    points: [
      {
        num: '01.',
        text: '레이아웃 구상용 프로토타입 제작',
      },
      {
        num: '02.',
        text: '컨셉에 맞는 이미지 생성',
      },
      {
        num: '03.',
        text: '생성 이미지 디벨롭 및 보완',
      },
    ],
    footerLabel: 'Prototype & Visual',
    footerSub: '레이아웃 프로토타입 · 이미지 디벨롭',
  },
  {
    id: 'antigravity',
    title: 'Antigravity',
    baseBg: '#d8f8df',
    blobColor: '#38cf7a',
    accentColor: '#006b31',
    icon: '/icon/antigravity.svg',
    points: [
      {
        num: '01.',
        text: '바이브 코딩 중심의 빠른 구현',
      },
      {
        num: '02.',
        text: 'React 컴포넌트·인터랙션 구성',
      },
      {
        num: '03.',
        text: '실제 웹 프로젝트 직접 완성',
      },
    ],
    footerLabel: 'React & Vibe Coding',
    footerSub: '바이브 코딩 · 웹 프로젝트 구현',
  },
]

export function AiWorkflowSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const restorers: Array<() => void> = []

    const splitTextIntoChars = (el: Element): HTMLSpanElement[] => {
      const originalHtml = el.innerHTML
      const originalAriaLabel = el.getAttribute('aria-label')
      el.setAttribute(
        'aria-label',
        (el.textContent ?? '').replace(/\s+/g, ' ').trim(),
      )
      restorers.push(() => {
        el.innerHTML = originalHtml
        if (originalAriaLabel === null) {
          el.removeAttribute('aria-label')
        } else {
          el.setAttribute('aria-label', originalAriaLabel)
        }
      })

      const chars: HTMLSpanElement[] = []

      const appendSplitNodes = (parent: Node, target: Node) => {
        parent.childNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) {
            const text = (node.textContent ?? '').replace(/\s+/g, ' ')
            const tokens = text.split(/( )/)
            for (const token of tokens) {
              if (!token) continue
              if (token === ' ') {
                target.appendChild(document.createTextNode(' '))
                continue
              }

              const wordSpan = document.createElement('span')
              wordSpan.style.display = 'inline-block'
              wordSpan.style.whiteSpace = 'nowrap'

              for (const ch of token) {
                const span = document.createElement('span')
                span.textContent = ch
                span.setAttribute('aria-hidden', 'true')
                span.style.display = 'inline-block'
                span.style.opacity = '0'
                wordSpan.appendChild(span)
                chars.push(span)
              }

              target.appendChild(wordSpan)
            }
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            const elNode = node as Element
            if (elNode.tagName === 'BR') {
              target.appendChild(elNode.cloneNode(false))
            } else {
              const cloned = elNode.cloneNode(false)
              appendSplitNodes(elNode, cloned)
              target.appendChild(cloned)
            }
          }
        })
      }

      const fragment = document.createDocumentFragment()
      appendSplitNodes(el, fragment)
      el.replaceChildren(fragment)
      return chars
    }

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

      const cards = sectionEl.querySelectorAll<HTMLElement>('.ai-pillar-card')
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.ai-pillar-grid',
              start: 'top 85%',
              once: true,
            },
          },
        )
      }

      const closingEl = sectionEl.querySelector<HTMLElement>(
        '.ai-workflow__closing',
      )
      if (closingEl) {
        const chars = splitTextIntoChars(closingEl)
        if (chars.length > 0) {
          gsap.fromTo(
            chars,
            { opacity: 0, y: '1.5rem', force3D: true },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.02,
              ease: 'power2.out',
              force3D: true,
              scrollTrigger: {
                trigger: closingEl,
                start: 'top 85%',
                once: true,
              },
            },
          )
        }
      }
    }, sectionEl)

    return () => {
      ctx.revert()
      restorers.forEach((restore) => restore())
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
          아이디어를 더 빠르게 구현하고, 결과물의 완성도를 높여준 3가지 AI 도구
        </p>
      </header>

      <div className="ai-pillar-grid">
        {TOOLKIT_CARDS.map((card) => (
          <article
            key={card.id}
            className="ai-pillar-card"
            style={
              {
                '--card-base': card.baseBg,
                '--card-blob': card.blobColor,
                '--card-accent': card.accentColor,
              } as CSSProperties
            }
          >
            <div className="ai-pillar-card__blob" aria-hidden="true" />
            <div className="ai-pillar-card__noise" aria-hidden="true" />

            <div className="ai-pillar-card__top">
              <h3 className="ai-pillar-card__title">{card.title}</h3>
            </div>

            <ul className="ai-pillar-card__list">
              {card.points.map((point) => (
                <li key={point.num} className="ai-pillar-card__item">
                  <span className="ai-pillar-card__num">{point.num}</span>
                  <span className="ai-pillar-card__text">{point.text}</span>
                </li>
              ))}
            </ul>

            <div className="ai-pillar-card__footer">
              <div className="ai-pillar-card__footer-info">
                <span className="ai-pillar-card__arrow" aria-hidden="true">
                  ↓
                </span>
                <span className="ai-pillar-card__footer-label">
                  {card.footerLabel}
                </span>
                <span className="ai-pillar-card__footer-sub">
                  {card.footerSub}
                </span>
              </div>

              <img
                src={card.icon}
                alt=""
                className="ai-pillar-card__icon"
                draggable={false}
              />
            </div>
          </article>
        ))}
      </div>

      <p className="ai-workflow__closing">
        AI는 결과물을 대신 만들어주는 도구가 아니라,
        <br className="ai-workflow__br-mobile" />{' '}
        <strong>
          아이디어를 더 빠르게 검증하고 완성도를 높이는
          <br className="ai-workflow__br-mobile" /> 파트너
        </strong>
        입니다.
        <br className="ai-workflow__br-desktop" /> 반복 작업과 시행착오를 줄인
        만큼,
        <br className="ai-workflow__br-mobile" /> 기획 의도와 디자인의 디테일에
        더 깊이
        <br className="ai-workflow__br-mobile" /> 집중하고 있습니다.
      </p>
    </section>
  )
}
