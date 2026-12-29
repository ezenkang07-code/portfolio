import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './AboutMePage.css'

gsap.registerPlugin(ScrollTrigger)

interface AboutMePageProps {
  onBack?: () => void
}

const EXPERIENCES = [
  {
    id: 'exp-1',
    date: '2026.08 - 2027.01',
    title: (
      <>
        이젠아카데미컴퓨터학원 인천직영캠퍼스
        <br />
        &lsquo;SEO 최적화 디지털 브랜딩 UI/UX 웹서비스 구현&rsquo; 과정
      </>
    ),
  },
  { id: 'exp-2', title: 'KFC 아르바이트', date: '2025.12 - 2026.01' },
]

const EDUCATIONS = [
  { id: 'edu-1', title: '연수여자고등학교 졸업', date: '2026.02' },
  { id: 'edu-2', title: '연성중학교 졸업', date: '2023.02' },
]

const ABOUT_TOOLS = [
  { src: '/icon/photoshop.svg', alt: 'Photoshop', scale: 1 },
  { src: '/icon/figma.svg', alt: 'Figma', scale: 1.04 },
  { src: '/icon/vs-code.svg', alt: 'VS Code', scale: 0.98 },
  { src: '/icon/antigravity.svg', alt: 'Antigravity', scale: 1.12 },
  { src: '/icon/git-hub.svg', alt: 'GitHub', scale: 1 },
  { src: '/icon/chat-gpt.svg', alt: 'ChatGPT', scale: 1 },
  { src: '/icon/gemini.svg', alt: 'Gemini', scale: 1 },
  { src: '/icon/notion.svg', alt: 'Notion', scale: 1 },
  { src: '/icon/blog.svg', alt: 'Naver Blog', scale: 1 },
  { src: '/icon/html.svg', alt: 'HTML', scale: 1 },
  { src: '/icon/css.svg', alt: 'CSS', scale: 1 },
  { src: '/icon/jquery.svg', alt: 'jQuery', scale: 1 },
  { src: '/icon/javascript.svg', alt: 'JavaScript', scale: 1 },
  { src: '/icon/claude.svg', alt: 'Claude', scale: 1 },
  { src: '/icon/canva.svg', alt: 'Canva', scale: 1 },
  { src: '/icon/powerpoint.svg', alt: 'PowerPoint', scale: 1 },
  { src: '/icon/muse.svg', alt: 'Muse', scale: 1 },
]

export function AboutMePage({ onBack: _onBack }: AboutMePageProps = {}) {
  void _onBack
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const photoImg = sectionEl.querySelector<HTMLImageElement>(
        '.about-photo-box__img',
      )
      if (photoImg) {
        gsap.fromTo(
          photoImg,
          { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.1, opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity',
            scrollTrigger: {
              trigger: photoImg,
              start: 'top 84%',
              once: true,
            },
          },
        )
      }

      const profileCell = sectionEl.querySelector<HTMLElement>(
        '.about-cell--profile',
      )
      if (profileCell) {
        const profileEls = profileCell.querySelectorAll<HTMLElement>(
          '.about-profile-heading, .about-profile-copy',
        )
        gsap.fromTo(
          profileEls,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: profileCell,
              start: 'top 84%',
              once: true,
            },
          },
        )
      }

      const characterCell = sectionEl.querySelector<HTMLElement>(
        '.about-cell--character',
      )
      if (characterCell) {
        const els = characterCell.querySelectorAll<HTMLElement>(
          '.about-section-heading, .about-body-copy',
        )
        gsap.fromTo(
          els,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: characterCell,
              start: 'top 86%',
              once: true,
            },
          },
        )
      }

      const timelineCells = sectionEl.querySelectorAll<HTMLElement>(
        '.about-cell--experience, .about-cell--education',
      )
      timelineCells.forEach((cell) => {
        const heading = cell.querySelector('.about-section-heading')
        const items = cell.querySelectorAll('.about-timeline-item')
        const targets = [heading, ...Array.from(items)].filter(Boolean)
        gsap.fromTo(
          targets,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: cell,
              start: 'top 86%',
              once: true,
            },
          },
        )
      })

      const identityCell = sectionEl.querySelector<HTMLElement>(
        '.about-cell--identity',
      )
      if (identityCell) {
        const els = identityCell.querySelectorAll<HTMLElement>(
          '.about-identity-header, .about-contact__row',
        )
        gsap.fromTo(
          els,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: identityCell,
              start: 'top 86%',
              once: true,
            },
          },
        )
      }

      const toolsCell = sectionEl.querySelector<HTMLElement>(
        '.about-cell--tools',
      )
      if (toolsCell) {
        const heading = toolsCell.querySelector('.about-section-heading')
        const icons = toolsCell.querySelectorAll('.about-tools-grid__item')

        if (heading) {
          gsap.fromTo(
            heading,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: toolsCell,
                start: 'top 86%',
                once: true,
              },
            },
          )
        }

        if (icons.length > 0) {
          gsap.fromTo(
            icons,
            { y: 24, scale: 0.65, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.6,
              stagger: 0.055,
              ease: 'back.out(1.7)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: toolsCell,
                start: 'top 84%',
                once: true,
              },
            },
          )
        }
      }
    }, sectionEl)

    ScrollTrigger.refresh()

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about-me"
      className="about-page"
      aria-label="About Me"
      data-header-theme="light"
    >
      <div className="about-page__topbar" aria-hidden="true" />

      <div className="about-bento">
        {/* Row 1: Editorial Top Strip */}
        <div
          className="about-cell about-cell--top-left about-line-bottom about-line-right"
          aria-hidden="true"
        />

        <div
          className="about-cell about-cell--top-mid about-line-bottom about-line-right"
          aria-hidden="true"
        />

        <div
          className="about-cell about-cell--top-right about-line-bottom"
          aria-hidden="true"
        />

        {/* Left Column Rows 2-3: Portrait */}
        <div className="about-cell about-cell--photo about-line-bottom about-line-right">
          <img
            src="/images/about-me-img.jpg"
            alt="강지윤 프로필 사진"
            className="about-photo-box__img"
            draggable={false}
          />
        </div>

        {/* Right Row 2 (Cols 2-3): Profile */}
        <div className="about-cell about-cell--profile">
          <h1 className="about-profile-heading">Profile</h1>
          <p className="about-profile-copy">
            <strong>단순한 시선</strong>을 넘어 <strong>기억</strong>으로 남기는 디자이너{' '}
            <strong>강지윤</strong>입니다.
          </p>
        </div>

        {/* Right Row 3 Col 2: Character */}
        <div className="about-cell about-cell--character about-line-top about-line-bottom about-line-right">
          <h2 className="about-section-heading">Character</h2>
          <p className="about-body-copy">
            열정 넘치는, 긍정적인, 도전하는, 유연한,
            <br />
            성실한, 빠른 실행력, 그리고 진심
          </p>
        </div>

        {/* Right Row 3 Col 3: Experience */}
        <div className="about-cell about-cell--experience about-line-top about-line-bottom">
          <h2 className="about-section-heading">Experience</h2>
          <ul className="about-timeline-list">
            {EXPERIENCES.map((item) => (
              <li key={item.id} className="about-timeline-item">
                <span className="about-timeline-item__date">{item.date}</span>
                <span className="about-timeline-item__title">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Row Col 1: Name, Birth, Contact */}
        <div className="about-cell about-cell--identity about-line-right">
          <div className="about-identity-header">
            <span className="about-identity-name">강지윤</span>
            <span className="about-identity-birth">2007. 03. 20</span>
          </div>

          <dl className="about-contact">
            <div className="about-contact__row">
              <dt className="about-contact__label">Phone.</dt>
              <dd className="about-contact__value">
                <a href="tel:01056186545" className="about-contact__link">
                  010 5618 6545
                </a>
              </dd>
            </div>
            <div className="about-contact__row">
              <dt className="about-contact__label">Email.</dt>
              <dd className="about-contact__value">
                <a
                  href="mailto:kangjy0320@naver.com"
                  className="about-contact__link"
                >
                  kangjy0320@naver.com
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Bottom Row Col 2: Tools */}
        <div className="about-cell about-cell--tools about-line-right">
          <h2 className="about-section-heading">Tools</h2>
          <ul className="about-tools-grid" aria-label="사용 툴">
            {ABOUT_TOOLS.map((tool) => (
              <li key={tool.src} className="about-tools-grid__item">
                <img
                  src={tool.src}
                  alt={tool.alt}
                  title={tool.alt}
                  className="about-tools-grid__icon"
                  style={
                    tool.scale !== 1
                      ? { transform: `scale(${tool.scale})` }
                      : undefined
                  }
                  draggable={false}
                />
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Row Col 3: Education */}
        <div className="about-cell about-cell--education">
          <h2 className="about-section-heading">Education</h2>
          <ul className="about-timeline-list">
            {EDUCATIONS.map((item) => (
              <li key={item.id} className="about-timeline-item">
                <span className="about-timeline-item__date">{item.date}</span>
                <span className="about-timeline-item__title">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
