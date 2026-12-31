import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AiWorkflowSection } from '../sections/AiWorkflowSection'
import './AboutMePage.css'

gsap.registerPlugin(ScrollTrigger)

interface AboutMePageProps {
  onBack?: () => void
}

const EDUCATIONS = [
  {
    id: 'edu-0',
    date: '2026.08 - 2027.01',
    title: (
      <>
        [기업실무프로젝트] SEO 최적화 디지털 브랜딩
        <br />
        UI/UX 웹서비스 구현 수료
      </>
    ),
  },
  { id: 'edu-1', title: '연수여자고등학교 졸업', date: '2026.02' },
]

const LICENSES = [
  { id: 'lic-1', date: '2026.10', title: 'GTQ 1급' },
  { id: 'lic-2', date: '2026.10', title: '웹디자인기능사' },
]

const RESUME_PDF_URL = '/resume.pdf'

const CORE_SKILLS = [
  {
    id: 'skill-1',
    label: 'UI/UX Design',
    desc: '반응형 웹·모바일 화면 설계',
  },
  {
    id: 'skill-2',
    label: 'Digital Branding',
    desc: '브랜드 비주얼·컬러·타이포 설계',
  },
  {
    id: 'skill-3',
    label: 'Web Publishing',
    desc: '반응형 퍼블리싱 및 서비스 배포',
  },
  {
    id: 'skill-4',
    label: 'SEO & Content',
    desc: '검색 최적화 및 콘텐츠 기획',
  },
]

const ABOUT_TOOLS = [
  // Design
  { src: '/icon/photoshop.svg', alt: 'Photoshop', scale: 1 },
  { src: '/icon/figma.svg', alt: 'Figma', scale: 1 },
  { src: '/icon/canva.svg', alt: 'Canva', scale: 1 },
  // Frontend & Dev
  { src: '/icon/html.svg', alt: 'HTML', scale: 1 },
  { src: '/icon/css.svg', alt: 'CSS', scale: 1 },
  { src: '/icon/javascript.svg', alt: 'JavaScript', scale: 1 },
  { src: '/icon/jquery.svg', alt: 'jQuery', scale: 1 },
  { src: '/icon/react.svg', alt: 'React', scale: 1 },
  { src: '/icon/vs-code.svg', alt: 'VS Code', scale: 1 },
  { src: '/icon/git-hub.svg', alt: 'GitHub', scale: 1 },
  { src: '/icon/vercel.svg', alt: 'Vercel', scale: 1 },
  // AI
  { src: '/icon/antigravity.svg', alt: 'Antigravity', scale: 1.12 },
  { src: '/icon/chat-gpt.svg', alt: 'ChatGPT', scale: 1 },
  { src: '/icon/gemini.svg', alt: 'Gemini', scale: 1 },
  { src: '/icon/claude.svg', alt: 'Claude', scale: 1 },
  { src: '/icon/muse.svg', alt: 'Muse', scale: 1 },
  // Docs, Collaboration & Content
  { src: '/icon/notion.svg', alt: 'Notion', scale: 1 },
  { src: '/icon/slack.svg', alt: 'Slack', scale: 1 },
  { src: '/icon/flow.svg', alt: 'Flow', scale: 1 },
  { src: '/icon/powerpoint.svg', alt: 'PowerPoint', scale: 1 },
  { src: '/icon/doks.svg', alt: 'Doks', scale: 1 },
  { src: '/icon/blog.svg', alt: 'Naver Blog', scale: 1 },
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

      const timelineCells = sectionEl.querySelectorAll<HTMLElement>(
        '.about-cell--character, .about-cell--experience, .about-cell--education',
      )
      timelineCells.forEach((cell) => {
        const heading = cell.querySelector('.about-section-heading')
        const items = cell.querySelectorAll(
          '.about-timeline-item, .about-core-skills-item',
        )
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
    <>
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
          className="about-cell about-cell--top-left about-line-right"
          aria-hidden="true"
        />

        <div
          className="about-cell about-cell--top-mid about-line-right"
          aria-hidden="true"
        />

        <div
          className="about-cell about-cell--top-right"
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
          <p className="about-profile-copy">
            안녕하세요!
            <br />
            새로운 것을 배우고, 더 나은 방향으로 다듬어나가는 과정을 좋아하는
            디자이너 강지윤입니다.
          </p>
          <p className="about-profile-copy">
            UI/UX 디자인부터 웹 퍼블리싱과 배포까지 이어지는 흐름을 이해하며,
            SEO와 데이터 기반 콘텐츠로 사용자의 반응까지 함께 고민합니다.
          </p>
          <p className="about-profile-copy">
            변화에 유연하게 적응하고 작은 디테일까지 꼼꼼하게 살피는 태도로,
            브랜드와 사용자 모두에게 좋은 경험을 만들어가고 싶습니다.
          </p>
        </div>

        {/* Right Row 3 Col 2: Core Skills */}
        <div className="about-cell about-cell--character about-line-top about-line-bottom about-line-right">
          <span className="about-line-top-bar" aria-hidden="true" />
          <h2 className="about-section-heading">Core Skills</h2>
          <ul className="about-core-skills-list">
            {CORE_SKILLS.map((item) => (
              <li key={item.id} className="about-core-skills-item">
                <span className="about-core-skills-item__label">
                  {item.label}
                </span>
                <span className="about-core-skills-item__desc">
                  {item.desc}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Row 3 Col 3: Education */}
        <div className="about-cell about-cell--experience about-line-top about-line-bottom">
          <span className="about-line-top-bar" aria-hidden="true" />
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

        {/* Bottom Row Col 1: Name, Birth, Contact & Resume PDF */}
        <div className="about-cell about-cell--identity about-line-right">
          <div className="about-identity-info">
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

          <a
            href={RESUME_PDF_URL}
            download="강지윤_이력서.pdf"
            className="about-resume-btn"
          >
            이력서 PDF
          </a>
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

        {/* Bottom Row Col 3: License */}
        <div className="about-cell about-cell--education">
          <h2 className="about-section-heading">License</h2>
          <ul className="about-timeline-list">
            {LICENSES.map((item) => (
              <li key={item.id} className="about-timeline-item">
                <span className="about-timeline-item__date">{item.date}</span>
                <span className="about-timeline-item__title">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

      <AiWorkflowSection />
    </>
  )
}
