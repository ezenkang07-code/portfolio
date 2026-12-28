import { useEffect, useId, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import './DewlyPage.css'

gsap.registerPlugin(ScrollTrigger)

interface DewlyPageProps {
  onBack: () => void
  onOpenPage?: () => void
}

const DEWLY_DESIGN_URL = 'https://www.figma.com/design/aq98wtc2Qh2bHdHe2lFvtl/%EC%83%81%EC%84%B8%ED%8E%98%EC%9D%B4%EC%A7%80?node-id=1-1745&t=bMnB4XK3F1qm0xfq-1'

const DEWLY_TOOLS = [
  { src: '/icon/figma.svg', alt: 'Figma' },
  { src: '/icon/gemini.svg', alt: 'Gemini' },
  { src: '/icon/chat-gpt.svg', alt: 'ChatGPT' },
  { src: '/icon/muse.svg', alt: 'Muse' },
]

const BRAND_VALUES = ['GLOW BARRIER', 'DAILY MOISTURE', 'CLEAR STANDARD']

const BRAND_COLORS = ['#F8F2C3', '#FDE39B', '#F7602F']

const BRAND_GRAPHICS = [
  {
    src: '/icon/dewly-package-graphic.svg',
    alt: 'dewly Package Graphic',
    sizeClass: 'dewly-graphic-box--primary',
  },
  {
    src: '/icon/dewly-cream-graphic.svg',
    alt: 'dewly Cream Graphic',
    sizeClass: 'dewly-graphic-box--secondary',
  },
]

const SUIT_WEIGHTS = [300, 400, 500, 600, 700, 800]

export function DewlyPage({ onBack: _onBack, onOpenPage }: DewlyPageProps) {
  void _onBack
  const pageRef = useRef<HTMLDivElement>(null)
  const heroImgRef = useRef<HTMLImageElement>(null)
  const heroActionsRef = useRef<HTMLDivElement>(null)
  const bottomActionsRef = useRef<HTMLDivElement>(null)

  useMagneticButtons(heroActionsRef)
  useMagneticButtons(bottomActionsRef)
  const storyRingPathId = useId()

  useEffect(() => {
    const pageEl = pageRef.current
    if (!pageEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // 0. KV Hero Entrance (keep heroImgRef floating animation untouched)
      const heroSection = pageEl.querySelector<HTMLElement>(
        '.dewly-hero-section',
      )
      if (heroSection) {
        const heroTitle = heroSection.querySelector('.dewly-hero__title')
        const heroActions = heroSection.querySelector('.dewly-hero__actions')
        const toolIcons = heroSection.querySelectorAll('.dewly-hero__tool-icon')
        const heroCols = heroSection.querySelectorAll(
          '.dewly-hero__col, .dewly-hero__overview',
        )
        const heroVisual = heroSection.querySelector('.dewly-hero__visual')

        const heroTl = gsap.timeline({ delay: 0.08 })

        if (heroTitle) {
          heroTl.fromTo(
            heroTitle,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0,
          )
        }

        if (heroActions) {
          heroTl.fromTo(
            heroActions,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.12,
          )
        }

        if (toolIcons.length > 0) {
          heroTl.fromTo(
            toolIcons,
            { y: 20, scale: 0.65, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.55,
              stagger: 0.06,
              ease: 'back.out(1.7)',
              clearProps: 'transform,opacity',
            },
            0.22,
          )
        }

        if (heroCols.length > 0) {
          heroTl.fromTo(
            heroCols,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.3,
          )
        }

        if (heroVisual) {
          heroTl.fromTo(
            heroVisual,
            { y: 40, scale: 0.88, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.95,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.1,
          )
        }
      }

      // 1. Brand Guide: Naming, Value, Logo
      const brandGuide = pageEl.querySelector<HTMLElement>('.dewly-brand-guide')
      if (brandGuide) {
        const heading = brandGuide.querySelector('.dewly-brand-guide__heading')
        const labels = brandGuide.querySelectorAll('.dewly-brand-block__label')
        const namingText = brandGuide.querySelector('.dewly-naming__text')
        const valueCircles = brandGuide.querySelectorAll('.dewly-values__circle')
        const valueCaption = brandGuide.querySelector('.dewly-values__caption')
        const logoImg = brandGuide.querySelector('.dewly-logo-showcase__img')
        const logoCaption = brandGuide.querySelector(
          '.dewly-logo-showcase__caption',
        )

        const guideTextTargets = [heading, ...Array.from(labels), namingText].filter(
          Boolean,
        )
        if (guideTextTargets.length > 0) {
          gsap.fromTo(
            guideTextTargets,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: brandGuide,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        if (valueCircles.length > 0) {
          gsap.fromTo(
            valueCircles,
            { y: 32, scale: 0.55, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.75,
              stagger: 0.12,
              delay: 0.15,
              ease: 'back.out(1.8)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.dewly-values',
                start: 'top 85%',
                once: true,
              },
            },
          )
        }

        if (valueCaption) {
          gsap.fromTo(
            valueCaption,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              delay: 0.25,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.dewly-values',
                start: 'top 85%',
                once: true,
              },
            },
          )
        }

        if (logoImg) {
          gsap.fromTo(
            logoImg,
            { y: 28, scale: 0.82, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              delay: 0.12,
              ease: 'back.out(1.4)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.dewly-logo-showcase',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

        if (logoCaption) {
          gsap.fromTo(
            logoCaption,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              delay: 0.24,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.dewly-logo-showcase',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }
      }

      // 2. Brand Color & Graphic + Typography
      const colorGraphic = pageEl.querySelector<HTMLElement>(
        '.dewly-color-graphic',
      )
      if (colorGraphic) {
        const heading = colorGraphic.querySelector('.dewly-brand-guide__heading')
        const labels = colorGraphic.querySelectorAll('.dewly-brand-block__label')
        const swatches = colorGraphic.querySelectorAll('.dewly-color-swatch')
        const graphics = colorGraphic.querySelectorAll('.dewly-graphic-box')
        const caption = colorGraphic.querySelector(
          '.dewly-color-graphic__caption',
        )
        const typoGroups = colorGraphic.querySelectorAll('.dewly-typo-group')
        const suitWeights = colorGraphic.querySelectorAll(
          '.dewly-typo-weights li',
        )

        const headerEls = [heading, ...Array.from(labels)].filter(Boolean)
        if (headerEls.length > 0) {
          gsap.fromTo(
            headerEls,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: colorGraphic,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        if (swatches.length > 0) {
          gsap.fromTo(
            swatches,
            {
              y: 28,
              scaleY: 0.35,
              opacity: 0,
              transformOrigin: 'bottom center',
            },
            {
              y: 0,
              scaleY: 1,
              opacity: 1,
              duration: 0.8,
              stagger: 0.11,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.dewly-color-layout',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

        if (graphics.length > 0) {
          gsap.fromTo(
            graphics,
            { x: 36, scale: 0.88, opacity: 0 },
            {
              x: 0,
              scale: 1,
              opacity: 1,
              duration: 0.82,
              stagger: 0.14,
              delay: 0.15,
              ease: 'back.out(1.4)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.dewly-color-layout',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

        if (caption) {
          gsap.fromTo(
            caption,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              delay: 0.2,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: caption,
                start: 'top 88%',
                once: true,
              },
            },
          )
        }

        if (typoGroups.length > 0) {
          gsap.fromTo(
            typoGroups,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.dewly-typo-list',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

        if (suitWeights.length > 0) {
          gsap.fromTo(
            suitWeights,
            { x: -18, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.06,
              delay: 0.2,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.dewly-typo-weights',
                start: 'top 86%',
                once: true,
              },
            },
          )
        }
      }

      // 3. Brand Story (keep .dewly-story__ring-svg rotation untouched)
      const storySection = pageEl.querySelector<HTMLElement>('.dewly-story')
      if (storySection) {
        const heading = storySection.querySelector('.dewly-story__heading')
        const stanzas = storySection.querySelectorAll('.dewly-story__stanza')
        const ringWrap = storySection.querySelector('.dewly-story__right')

        if (heading) {
          gsap.fromTo(
            heading,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: storySection,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        if (stanzas.length > 0) {
          gsap.fromTo(
            stanzas,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.13,
              delay: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.dewly-story__body',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

        if (ringWrap) {
          gsap.fromTo(
            ringWrap,
            { scale: 0.82, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.95,
              delay: 0.15,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: storySection,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }
      }

      // 4. Package Design
      const packageSection = pageEl.querySelector<HTMLElement>('.dewly-package')
      if (packageSection) {
        const textEls = packageSection.querySelectorAll(
          '.dewly-package__heading, .dewly-package__desc',
        )
        const featureImg = packageSection.querySelector(
          '.dewly-package__feature-img',
        )

        if (textEls.length > 0) {
          gsap.fromTo(
            textEls,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: packageSection,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        if (featureImg) {
          gsap.fromTo(
            featureImg,
            { y: 52, scale: 0.9, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.95,
              delay: 0.14,
              ease: 'power3.out',
              clearProps: 'opacity,scale',
              scrollTrigger: {
                trigger: packageSection,
                start: 'top 82%',
                once: true,
              },
              onComplete: () => {
                gsap.to(featureImg, {
                  y: -10,
                  duration: 2.8,
                  repeat: -1,
                  yoyo: true,
                  ease: 'sine.inOut',
                })
              },
            },
          )
        }
      }

      // 5. Detail Page Showcase & Bottom Actions
      const showcaseSection = pageEl.querySelector<HTMLElement>(
        '.dewly-detail-showcase',
      )
      if (showcaseSection) {
        const headerEls = showcaseSection.querySelectorAll(
          '.dewly-detail-showcase__heading, .dewly-detail-showcase__desc',
        )
        const strips = showcaseSection.querySelectorAll(
          '.dewly-detail-showcase__strip',
        )
        const bottomActions = showcaseSection.querySelector(
          '.dewly-bottom-actions',
        )

        if (headerEls.length > 0) {
          gsap.fromTo(
            headerEls,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: showcaseSection,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        if (strips.length > 0) {
          gsap.fromTo(
            strips,
            { y: 60, scale: 0.93, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              stagger: 0.12,
              delay: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.dewly-detail-showcase__strips',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

        if (bottomActions) {
          gsap.fromTo(
            bottomActions,
            { y: 32, scale: 0.94, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.75,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: bottomActions,
                start: 'top 90%',
                once: true,
              },
            },
          )
        }
      }
    }, pageEl)

    ScrollTrigger.refresh()

    return () => {
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    const imgEl = heroImgRef.current
    if (!imgEl) return

    const ctx = gsap.context(() => {
      gsap.to(imgEl, {
        y: -16,
        x: 7,
        rotation: 3,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, imgEl)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <div ref={pageRef} className="dewly-page">
      <section
        className="dewly-hero-section"
        aria-label="dewly"
        data-header-theme="cream"
      >
        <div className="dewly-page__topbar" aria-hidden="true" />

        <div className="dewly-hero">
          <div className="dewly-hero__info">
            <div className="dewly-hero__header">
              <h1 className="dewly-hero__title">dewly</h1>
              <p className="dewly-hero__subtitle">
                매일의 건강한 아침 루틴을 설계하는 브랜드 리추(RITU)
              </p>
              <div
                ref={heroActionsRef}
                className="dewly-hero__actions"
                aria-label="dewly links"
              >
                <span data-magnetic-zone>
                  <button
                    type="button"
                    className="dewly-hero__action"
                    onClick={onOpenPage}
                    data-magnetic-btn
                  >
                    Detail
                    <svg
                      className="dewly-hero__action-arrow"
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 8h10m0 0-4-4m4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </span>
                <span data-magnetic-zone>
                  <a
                    href={DEWLY_DESIGN_URL || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dewly-hero__action"
                    aria-disabled={!DEWLY_DESIGN_URL}
                    data-magnetic-btn
                  >
                    Figma
                    <svg
                      className="dewly-hero__action-arrow"
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 8h10m0 0-4-4m4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </span>
              </div>
            </div>

            <div className="dewly-hero__footer">
              <div className="dewly-hero__tools" aria-label="사용 툴">
                {DEWLY_TOOLS.map((tool) => (
                  <img
                    key={tool.src}
                    src={tool.src}
                    alt={tool.alt}
                    className="dewly-hero__tool-icon"
                    draggable={false}
                  />
                ))}
              </div>

              <div className="dewly-hero__bottom">
                <div className="dewly-hero__col dewly-hero__col--date">
                  <div className="dewly-hero__date-group">
                    <h2 className="dewly-hero__label">DATE</h2>
                    <p className="dewly-hero__meta">2026.12</p>
                  </div>

                  <div className="dewly-hero__date-group">
                    <p className="dewly-hero__meta">100% (Personal Project)</p>
                  </div>
                </div>

                <div className="dewly-hero__overview">
                  <h2 className="dewly-hero__label">OVERVIEW</h2>
                  <p className="dewly-hero__overview-text">
                    듀리(dewly)는 광채 캡슐과 세라마이드, 히알루론산의 균형으로
                    <br />
                    탄탄한 수분 장벽을 채우는 데일리 스킨케어 브랜드입니다.
                  </p>
                  <p className="dewly-hero__overview-text">
                    불필요한 장식을 덜어내고 핵심 성분과 직관적인 시각 자료에 집중해,
                    <br />
                    제품의 실질적인 효능과 차별점이 한눈에 이해되도록 설계했습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="dewly-hero__visual">
            <img
              ref={heroImgRef}
              src="/icon/ritu-cream.svg"
              alt="dewly 수분 크림"
              className="dewly-hero__img"
              draggable={false}
            />
          </div>
        </div>
      </section>

      <section
        className="dewly-detail"
        aria-label="dewly detail"
        data-header-theme="espresso"
      >
        <div className="dewly-detail__inner">
          <div className="dewly-brand-guide">
            <h2 className="dewly-brand-guide__heading">BRAND GUIDE</h2>

            <div className="dewly-brand-guide__grid">
              <div className="dewly-brand-guide__left">
                <div className="dewly-brand-block">
                  <h3 className="dewly-brand-block__label">Naming</h3>
                  <p className="dewly-naming__text">
                    dewly(듀리)는{' '}
                    <strong>
                      이슬을 뜻하는 &lsquo;Dew&rsquo;와 자연스러운 상태를 담은
                      &lsquo;-ly&rsquo;가 결합된 이름
                    </strong>
                    입니다.
                    <br />
                    매일의 피부에 맑은 이슬 같은 수분감을 더해,
                    <br />
                    본연의 건강한 속광을 깨워준다는 의미를 담았습니다.
                  </p>
                </div>

                <div className="dewly-brand-block">
                  <h3 className="dewly-brand-block__label">Value</h3>
                  <ul className="dewly-values" aria-label="Brand Values">
                    {BRAND_VALUES.map((value) => (
                      <li key={value} className="dewly-values__circle">
                        <span>{value}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="dewly-values__caption">
                    믿을 수 있는 하루의 시작을 완성하는 브랜드입니다.
                  </p>
                </div>
              </div>

              <div className="dewly-brand-guide__right">
                <div className="dewly-brand-block dewly-brand-block--logo">
                  <h3 className="dewly-brand-block__label">Logo</h3>
                  <div className="dewly-logo-showcase">
                    <img
                      src="/icon/dewly.svg"
                      alt="dewly Logo Design"
                      className="dewly-logo-showcase__img"
                      draggable={false}
                    />

                    <p className="dewly-logo-showcase__caption">
                      부드러운 라운드 터미널과 이슬처럼 이어지는 곡선으로
                      <br />
                      맑은 수분 장벽과 편안한 데일리 감성을 담은 로고디자인
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="dewly-color-graphic">
            <h2 className="dewly-brand-guide__heading">BRAND GUIDE</h2>

            <div className="dewly-color-graphic__grid">
              <div className="dewly-brand-block">
                <h3 className="dewly-brand-block__label">
                  Brand Color &amp; Graphic
                </h3>

                <div
                  className="dewly-color-layout"
                  aria-label="Brand Color Palette"
                >
                  {BRAND_COLORS.map((hex) => (
                    <div
                      key={hex}
                      className="dewly-color-swatch"
                      title={`#FAF9F2 → ${hex}`}
                    >
                      <span
                        className="dewly-color-swatch__fill"
                        style={{
                          background: `linear-gradient(180deg, #FAF9F2 0%, ${hex} 58%, ${hex} 100%)`,
                        }}
                      />
                    </div>
                  ))}

                  {BRAND_GRAPHICS.map((graphic, index) => (
                    <div
                      key={graphic.src}
                      className={`dewly-graphic-box ${graphic.sizeClass}`}
                      style={{ gridRow: index + 1 }}
                    >
                      <img
                        src={graphic.src}
                        alt={graphic.alt}
                        className="dewly-graphic-box__img"
                        draggable={false}
                      />
                    </div>
                  ))}
                </div>

                <p className="dewly-color-graphic__caption">
                  아침 햇살을 머금은 이슬의 생기와 온화한 일상의 빛에서 영감을
                  얻었습니다.
                  <br />
                  피부에 부드럽게 스며드는 촉촉한 색감과 정돈된 시각적 균형으로
                  <br />
                  <strong>듀리만의 편안한 신뢰감과 건강한 광채의 무드</strong>
                  를 담아냈습니다.
                </p>
              </div>

              <div className="dewly-color-graphic__right">
                <div className="dewly-brand-block">
                  <h3 className="dewly-brand-block__label">Typography</h3>

                  <div className="dewly-typo-list">
                    <div className="dewly-typo-group">
                      <p className="dewly-typo-sample dewly-typo-sample--krona">
                        A gentle glow of moisture for every day
                      </p>
                      <div className="dewly-typo-meta">
                        <span className="dewly-typo-meta__role">
                          브랜드 영문 폰트
                        </span>
                        <span className="dewly-typo-meta__name">HanGulim</span>
                      </div>
                    </div>

                    <div className="dewly-typo-group">
                      <p className="dewly-typo-sample dewly-typo-sample--point">
                        A gentle glow of moisture for every day
                        <br />
                        1234567890
                      </p>
                      <div className="dewly-typo-meta">
                        <span className="dewly-typo-meta__role">
                          포인트 폰트
                        </span>
                        <span className="dewly-typo-meta__name">
                          Ghanachocolate
                        </span>
                      </div>
                    </div>

                    <div className="dewly-typo-group dewly-typo-group--ko">
                      <ul
                        className="dewly-typo-weights"
                        aria-label="SUIT Font Weights"
                      >
                        {SUIT_WEIGHTS.map((weight) => (
                          <li
                            key={weight}
                            className="dewly-typo-sample dewly-typo-sample--ko"
                            style={{ fontWeight: weight }}
                          >
                            매일의 피부를 채우는 맑은 수분 광채
                          </li>
                        ))}
                      </ul>

                      <div className="dewly-typo-meta">
                        <span className="dewly-typo-meta__role">한글 폰트</span>
                        <span className="dewly-typo-meta__name">SUIT</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="dewly-sky-flow">
        <section
          className="dewly-story"
          aria-label="Brand Story"
          data-header-theme="ivory"
        >
          <div className="dewly-story__left">
            <div className="dewly-story__content">
              <h2 className="dewly-story__heading">BRAND STORY</h2>

              <div className="dewly-story__body">
                <div className="dewly-story__lang dewly-story__lang--ko">
                  <p className="dewly-story__stanza">
                    아침 햇살이 창가에 맺힌 이슬을 비추듯,
                    <br />
                    피부 위에도 그런 맑고 투명한 온기가 남았으면 좋겠습니다.
                  </p>
                  <p className="dewly-story__stanza">
                    듀리는 화려한 수식어 대신 손끝에 닿는 촉촉한 감각으로
                    말합니다.
                    <br />
                    365일 흔들리지 않는 수분 장벽,
                    <br />
                    그리고 거울을 볼 때마다 느껴지는 은은한 속광.
                  </p>
                  <p className="dewly-story__stanza">
                    당신의 평범한 매일이 조금 더 촉촉하게 빛나도록,
                    <br />
                    듀리가 곁에 있겠습니다.
                  </p>
                </div>

                <div className="dewly-story__lang dewly-story__lang--en">
                  <p className="dewly-story__stanza">
                    Just as morning sunlight catches the dew by the window,
                    <br />
                    we wish that same clear, gentle warmth lingers on your skin.
                  </p>
                  <p className="dewly-story__stanza">
                    With an unwavering 365-day moisture barrier
                    <br />
                    and a subtle inner glow,
                  </p>
                  <p className="dewly-story__stanza">
                    dewly stays by your side
                    <br />
                    so every ordinary day shines a little brighter.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="dewly-story__right">
            <svg
              className="dewly-story__ring-svg"
              viewBox="0 0 420 420"
              aria-label="A gentle glow of moisture for every day"
            >
              <defs>
                <path
                  id={storyRingPathId}
                  d="M 210 58 A 152 152 0 1 1 209.9 58"
                />
              </defs>
              <text className="dewly-story__ring-text">
                <textPath
                  href={`#${storyRingPathId}`}
                  textLength="885"
                  lengthAdjust="spacing"
                >
                  A gentle glow of moisture for every day
                </textPath>
              </text>
            </svg>
          </div>
        </section>

        <section
          className="dewly-package"
          aria-label="Package Design"
          data-header-theme="cream"
        >
          <div className="dewly-package__inner">
            <div className="dewly-package__left">
              <div className="dewly-package__header">
                <h2 className="dewly-package__heading">PACKAGE DESIGN</h2>
                <p className="dewly-package__desc">
                  따뜻한 버터 옐로우와 크림 톤의 컬러 블로킹으로
                  <br />
                  부드러운 보습감을 표현하고,
                  <br />
                  딥 차콜 타이포그래피로 가독성을 높였습니다.
                  <br />
                  전면의 &lsquo;365+&rsquo; 숫자와 &lsquo;Capsule Formula&rsquo;
                  배지를 직관적으로 배치해
                  <br />
                  매일 채우는 수분 장벽과 핵심 제형을 한눈에 전달했습니다.
                  <br />
                  여기에 속이 비치는 투명한 옐로우 캡을 더해,
                  <br />
                  제품이 가진 맑은 이슬 같은 수분 무드를 패키지 전반에
                  녹여냈습니다.
                </p>
              </div>
            </div>

            <div className="dewly-package__visual">
              <div className="dewly-package__media">
                <img
                  src="/icon/dewly-package-graphic.svg"
                  alt="dewly 패키지 디자인 이미지"
                  className="dewly-package__feature-img"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </section>

        <section
          className="dewly-detail-showcase"
          aria-label="dewly Detail Page"
          data-header-theme="cream"
        >
          <div className="dewly-detail-showcase__inner">
            <div className="dewly-detail-showcase__grid">
              <div className="dewly-detail-showcase__left">
                <div className="dewly-detail-showcase__header">
                  <h3 className="dewly-detail-showcase__heading">
                    PC / MOBILE ver. Detail Page
                  </h3>
                  <p className="dewly-detail-showcase__desc">
                    매일 피부에 맑은 수분 장벽을 채우는 데일리 크림의 기준을
                    담은 상세페이지입니다. 브랜드 특유의 따뜻한 버터 옐로우
                    컬러와 위계 있는 정보 구조로 핵심 제형과 보습 신뢰감을
                    직관적으로 전달했습니다.
                  </p>
                </div>
              </div>

              <div className="dewly-detail-showcase__strips">
                <div className="dewly-detail-showcase__strip">
                  <img
                    src="/images/dewly01.jpg"
                    alt="dewly 상세페이지 01"
                    className="dewly-detail-showcase__strip-img"
                    draggable={false}
                  />
                </div>
                <div className="dewly-detail-showcase__strip">
                  <img
                    src="/images/dewly02.jpg"
                    alt="dewly 상세페이지 02"
                    className="dewly-detail-showcase__strip-img"
                    draggable={false}
                  />
                </div>
                <div className="dewly-detail-showcase__strip">
                  <img
                    src="/images/dewly03.jpg"
                    alt="dewly 상세페이지 03"
                    className="dewly-detail-showcase__strip-img"
                    draggable={false}
                  />
                </div>
                <div className="dewly-detail-showcase__strip">
                  <img
                    src="/images/dewly04.jpg"
                    alt="dewly 상세페이지 04"
                    className="dewly-detail-showcase__strip-img"
                    draggable={false}
                  />
                </div>
              </div>
            </div>

            <div
              ref={bottomActionsRef}
              className="dewly-bottom-actions"
              aria-label="RITU links"
            >
              <span data-magnetic-zone>
                <button
                  type="button"
                  className="dewly-hero__action"
                  onClick={onOpenPage}
                  data-magnetic-btn
                >
                  Detail
                  <svg
                    className="dewly-hero__action-arrow"
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 8h10m0 0-4-4m4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </span>
              <span data-magnetic-zone>
                <a
                  href={DEWLY_DESIGN_URL || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dewly-hero__action"
                  aria-disabled={!DEWLY_DESIGN_URL}
                  data-magnetic-btn
                >
                  Figma
                  <svg
                    className="dewly-hero__action-arrow"
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 8h10m0 0-4-4m4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
