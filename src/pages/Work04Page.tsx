import { useEffect, useId, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import './Work04Page.css'

gsap.registerPlugin(ScrollTrigger)

interface Work04PageProps {
  onBack: () => void
  onOpenPage?: () => void
}

const RITU_DESIGN_URL = 'https://www.figma.com/design/aq98wtc2Qh2bHdHe2lFvtl/%EC%83%81%EC%84%B8%ED%8E%98%EC%9D%B4%EC%A7%80?node-id=0-1&t=Y7lpheRyh2sUEVeo-1'

const RITU_TOOLS = [
  { src: '/icon/figma.svg', alt: 'Figma' },
  { src: '/icon/gemini.svg', alt: 'Gemini' },
  { src: '/icon/chat-gpt.svg', alt: 'ChatGPT' },
]

const RITU_LOGO_PATH =
  'M0 0H116.455C134.033 0 149.268 1.85547 162.158 5.56641C175.049 9.17969 185.742 14.4531 194.238 21.3867C202.734 28.3203 209.033 36.7676 213.135 46.7285C217.334 56.6895 219.434 67.9688 219.434 80.5664C219.434 89.0625 218.408 97.168 216.357 104.883C214.307 112.5 211.133 119.531 206.836 125.977C202.637 132.422 197.314 138.184 190.869 143.262C184.424 148.242 176.855 152.393 168.164 155.713L217.969 228.955H161.133L118.066 163.916H116.748L46.4355 163.77V228.955H0V0ZM117.627 123.633C126.416 123.633 134.082 122.607 140.625 120.557C147.266 118.506 152.783 115.625 157.178 111.914C161.67 108.203 164.99 103.711 167.139 98.4375C169.385 93.0664 170.508 87.1094 170.508 80.5664C170.508 67.7734 166.113 57.9102 157.324 50.9766C148.535 43.9453 135.303 40.4297 117.627 40.4297H46.4355V123.633H117.627ZM268.652 0H315.381V228.955H268.652V0ZM443.701 40.7227H359.18V0H574.658V40.7227H490.137V228.955H443.701V40.7227ZM615.674 0H662.109V126.123C662.109 136.475 663.525 145.703 666.357 153.809C669.189 161.816 673.389 168.604 678.955 174.17C684.619 179.736 691.602 183.984 699.902 186.914C708.203 189.746 717.871 191.162 728.906 191.162C739.844 191.162 749.463 189.746 757.764 186.914C766.162 183.984 773.145 179.736 778.711 174.17C784.375 168.604 788.623 161.816 791.455 153.809C794.287 145.703 795.703 136.475 795.703 126.123V0H842.139V131.689C842.139 146.729 839.6 160.4 834.521 172.705C829.443 185.01 822.07 195.557 812.402 204.346C802.734 213.135 790.869 219.922 776.807 224.707C762.842 229.492 746.875 231.885 728.906 231.885C710.938 231.885 694.922 229.492 680.859 224.707C666.895 219.922 655.078 213.135 645.41 204.346C635.742 195.557 628.369 185.01 623.291 172.705C618.213 160.4 615.674 146.729 615.674 131.689V0Z'

const BRAND_VALUES = ['IN-HOUSE CRAFT', 'DAILY RITUAL', 'HONEST STANDARD']

const BRAND_COLORS = ['#7DD3FC', '#38BDF8', '#0284C7']

const BRAND_GRAPHICS = [
  {
    src: '/icon/ritu-icon01.svg',
    alt: 'RITU Probiotic Capsules Motif',
    sizeClass: 'work04-graphic-box--primary',
  },
  {
    src: '/icon/ritu-icon02.svg',
    alt: 'RITU Moisture Sphere Motif',
    sizeClass: 'work04-graphic-box--secondary',
  },
]

const PRETENDARD_WEIGHTS = [400, 500, 600, 700, 800]

const PACKAGE_BUBBLES = [
  'work04-package__bubble--1',
  'work04-package__bubble--3',
  'work04-package__bubble--4',
  'work04-package__bubble--5',
]

export function Work04Page({ onBack: _onBack, onOpenPage }: Work04PageProps) {
  void _onBack
  const pageRef = useRef<HTMLDivElement>(null)
  const heroImgRef = useRef<HTMLImageElement>(null)
  const heroActionsRef = useRef<HTMLDivElement>(null)
  const bottomActionsRef = useRef<HTMLDivElement>(null)
  const logoZoomClipId = useId()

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
        '.work04-hero-section',
      )
      if (heroSection) {
        const heroTitle = heroSection.querySelector('.work04-hero__title')
        const heroSubtitle = heroSection.querySelector('.work04-hero__subtitle')
        const heroActions = heroSection.querySelector('.work04-hero__actions')
        const toolIcons = heroSection.querySelectorAll('.work04-hero__tool-icon')
        const heroCols = heroSection.querySelectorAll(
          '.work04-hero__col, .work04-hero__overview',
        )
        const heroVisual = heroSection.querySelector('.work04-hero__visual')

        const heroTl = gsap.timeline({ delay: 0.08 })

        const titleEls = [heroTitle, heroSubtitle].filter(Boolean)
        if (titleEls.length > 0) {
          heroTl.fromTo(
            titleEls,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.08,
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
            0.14,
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
      const brandGuide = pageEl.querySelector<HTMLElement>(
        '.work04-brand-guide',
      )
      if (brandGuide) {
        const heading = brandGuide.querySelector('.work04-brand-guide__heading')
        const labels = brandGuide.querySelectorAll('.work04-brand-block__label')
        const namingText = brandGuide.querySelector('.work04-naming__text')
        const valueCircles = brandGuide.querySelectorAll(
          '.work04-values__circle',
        )
        const valueCaption = brandGuide.querySelector('.work04-values__caption')
        const logoSvg = brandGuide.querySelector('.work04-logo-showcase__svg')
        const logoCaption = brandGuide.querySelector(
          '.work04-logo-showcase__caption',
        )

        const guideTextTargets = [
          heading,
          ...Array.from(labels),
          namingText,
        ].filter(Boolean)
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
                trigger: '.work04-values',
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
                trigger: '.work04-values',
                start: 'top 85%',
                once: true,
              },
            },
          )
        }

        if (logoSvg) {
          gsap.fromTo(
            logoSvg,
            { y: 28, scale: 0.86, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              delay: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work04-logo-showcase',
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
                trigger: '.work04-logo-showcase',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }
      }

      // 2. Brand Color & Graphic + Typography
      const colorGraphic = pageEl.querySelector<HTMLElement>(
        '.work04-color-graphic',
      )
      if (colorGraphic) {
        const heading = colorGraphic.querySelector('.work04-brand-guide__heading')
        const labels = colorGraphic.querySelectorAll('.work04-brand-block__label')
        const swatches = colorGraphic.querySelectorAll('.work04-color-swatch')
        const graphics = colorGraphic.querySelectorAll('.work04-graphic-box')
        const caption = colorGraphic.querySelector(
          '.work04-color-graphic__caption',
        )
        const typoGroups = colorGraphic.querySelectorAll('.work04-typo-group')
        const typoWeights = colorGraphic.querySelectorAll(
          '.work04-typo-weights li',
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
                trigger: '.work04-color-layout',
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
                trigger: '.work04-color-layout',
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
                trigger: '.work04-typo-list',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

        if (typoWeights.length > 0) {
          gsap.fromTo(
            typoWeights,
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
                trigger: '.work04-typo-weights',
                start: 'top 86%',
                once: true,
              },
            },
          )
        }
      }

      // 3. Brand Story (keep .work04-story__ring-svg rotation untouched)
      const storySection = pageEl.querySelector<HTMLElement>('.work04-story')
      if (storySection) {
        const heading = storySection.querySelector('.work04-story__heading')
        const stanzas = storySection.querySelectorAll('.work04-story__stanza')
        const ringWrap = storySection.querySelector('.work04-story__right')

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
                trigger: '.work04-story__body',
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
      const packageSection = pageEl.querySelector<HTMLElement>(
        '.work04-package',
      )
      if (packageSection) {
        const textEls = packageSection.querySelectorAll(
          '.work04-package__heading, .work04-package__desc',
        )
        const featureImg = packageSection.querySelector(
          '.work04-package__feature-img',
        )
        const bubbles = packageSection.querySelectorAll(
          '.work04-package__bubble',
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

        if (bubbles.length > 0) {
          gsap.fromTo(
            bubbles,
            { scale: 0.4, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.65,
              stagger: 0.09,
              delay: 0.25,
              ease: 'back.out(1.8)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: packageSection,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }
      }

      // 5. Detail Page Showcase & Bottom Actions
      const showcaseSection = pageEl.querySelector<HTMLElement>(
        '.work04-detail-showcase',
      )
      if (showcaseSection) {
        const headerEls = showcaseSection.querySelectorAll(
          '.work04-detail-showcase__heading, .work04-detail-showcase__desc',
        )
        const strips = showcaseSection.querySelectorAll(
          '.work04-detail-showcase__strip',
        )
        const bottomActions = showcaseSection.querySelector(
          '.work04-bottom-actions',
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
                trigger: '.work04-detail-showcase__strips',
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
    <div ref={pageRef} className="work04-page">
      <section className="work04-hero-section" aria-label="work 04">
        <div className="work04-page__topbar" aria-hidden="true" />

        <div className="work04-hero">
          <div className="work04-hero__info">
            <div className="work04-hero__header">
              <h1 className="work04-hero__title">RITU</h1>
              <p className="work04-hero__subtitle">
                매일의 건강한 아침 루틴을 설계하는 브랜드 리추(RITU)
              </p>
              <div
                ref={heroActionsRef}
                className="work04-hero__actions"
                aria-label="RITU links"
              >
                <span data-magnetic-zone>
                  <button
                    type="button"
                    className="work04-hero__action"
                    onClick={onOpenPage}
                    data-magnetic-btn
                  >
                    Detail
                    <svg
                      className="work04-hero__action-arrow"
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
                    href={RITU_DESIGN_URL || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work04-hero__action"
                    aria-disabled={!RITU_DESIGN_URL}
                    data-magnetic-btn
                  >
                    Figma
                    <svg
                      className="work04-hero__action-arrow"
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

            <div className="work04-hero__footer">
              <div className="work04-hero__tools" aria-label="사용 툴">
                {RITU_TOOLS.map((tool) => (
                  <img
                    key={tool.src}
                    src={tool.src}
                    alt={tool.alt}
                    className="work04-hero__tool-icon"
                    draggable={false}
                  />
                ))}
              </div>

              <div className="work04-hero__bottom">
                <div className="work04-hero__col work04-hero__col--date">
                  <div className="work04-hero__date-group">
                    <h2 className="work04-hero__label">DATE</h2>
                    <p className="work04-hero__meta">2026.12</p>
                  </div>

                  <div className="work04-hero__date-group">
                    <p className="work04-hero__meta">100% (Personal Project)</p>
                  </div>
                </div>

                <div className="work04-hero__overview">
                  <h2 className="work04-hero__label">OVERVIEW</h2>
                  <p className="work04-hero__overview-text">
                    리추(RITU)는 바쁜 일상 속에서도 꾸준히 이어갈 수 있는
                    <br />
                    건강한 아침 습관을 제안하는 데일리 헬스케어 브랜드입니다.
                  </p>
                  <p className="work04-hero__overview-text">
                    과장된 수식어 대신 탄탄한 제조 기준과 정돈된 정보 구조를 통해,
                    <br />
                    소비자에게 믿고 선택할 수 있는 브랜드의 진정성과 직관적인 신뢰감이 전달되도록 구성했습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="work04-hero__visual">
            <img
              ref={heroImgRef}
              src="/images/probiotics.png"
              alt="RITU 생유산균 프로바이오틱스"
              className="work04-hero__img"
              draggable={false}
            />
          </div>
        </div>
      </section>

      <section className="work04-detail" aria-label="work 04 detail">
        <div className="work04-detail__inner">
          <div className="work04-brand-guide">
            <h2 className="work04-brand-guide__heading">BRAND GUIDE</h2>

            <div className="work04-brand-guide__grid">
              <div className="work04-brand-guide__left">
                <div className="work04-brand-block">
                  <h3 className="work04-brand-block__label">Naming</h3>
                  <p className="work04-naming__text">
                    RITU(리추)는{' '}
                    <strong>
                      매일의 습관을 뜻하는 ‘Ritual(리추얼)’에서 탄생한 이름
                    </strong>
                    입니다.
                    <br />
                    매일 아침 마주하는 시간을 건강한 루틴으로 채워,
                    <br />
                    하루의 시작을 긍정적으로 변화시킨다는 의미를 담았습니다.
                  </p>
                </div>

                <div className="work04-brand-block">
                  <h3 className="work04-brand-block__label">Value</h3>
                  <ul className="work04-values" aria-label="Brand Values">
                    {BRAND_VALUES.map((value) => (
                      <li key={value} className="work04-values__circle">
                        <span>{value}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="work04-values__caption">
                    믿을 수 있는 하루의 시작을 완성하는 브랜드입니다.
                  </p>
                </div>
              </div>

              <div className="work04-brand-guide__right">
                <div className="work04-brand-block work04-brand-block--logo">
                  <h3 className="work04-brand-block__label">Logo</h3>
                  <div className="work04-logo-showcase">
                    <svg
                      className="work04-logo-showcase__svg"
                      viewBox="0 0 860 485"
                      fill="none"
                      aria-label="RITU Logo Design"
                    >
                      <defs>
                        <clipPath id={logoZoomClipId}>
                          <circle cx="696" cy="345" r="110" />
                        </clipPath>
                      </defs>

                      {/* Main wordmark */}
                      <g transform="translate(219.25 20) scale(0.5)">
                        <path d={RITU_LOGO_PATH} fill="#F0F9FF" />
                      </g>

                      {/* Dashed highlight circle on U and diagonal connector */}
                      <circle
                        cx="601.25"
                        cy="105"
                        r="42"
                        className="work04-logo-dashed-accent"
                      />
                      <line
                        x1="616.7"
                        y1="144.1"
                        x2="655.6"
                        y2="242.7"
                        className="work04-logo-dashed-accent"
                      />

                      {/* Gridded wordmark */}
                      <g transform="translate(46 293) scale(0.45)">
                        <line x1="-24" y1="0" x2="866" y2="0" className="work04-logo-grid-line" />
                        <line x1="-24" y1="40.7" x2="866" y2="40.7" className="work04-logo-grid-line" />
                        <line x1="-24" y1="123.6" x2="866" y2="123.6" className="work04-logo-grid-line" />
                        <line x1="-24" y1="163.8" x2="866" y2="163.8" className="work04-logo-grid-line" />
                        <line x1="-24" y1="231.9" x2="866" y2="231.9" className="work04-logo-grid-line" />

                        <line x1="0" y1="-24" x2="0" y2="256" className="work04-logo-grid-line" />
                        <line x1="46.4" y1="-24" x2="46.4" y2="256" className="work04-logo-grid-line" />
                        <line x1="219.4" y1="-24" x2="219.4" y2="256" className="work04-logo-grid-line" />
                        <line x1="268.7" y1="-24" x2="268.7" y2="256" className="work04-logo-grid-line" />
                        <line x1="315.4" y1="-24" x2="315.4" y2="256" className="work04-logo-grid-line" />
                        <line x1="359.2" y1="-24" x2="359.2" y2="256" className="work04-logo-grid-line" />
                        <line x1="443.7" y1="-24" x2="443.7" y2="256" className="work04-logo-grid-line" />
                        <line x1="490.1" y1="-24" x2="490.1" y2="256" className="work04-logo-grid-line" />
                        <line x1="574.7" y1="-24" x2="574.7" y2="256" className="work04-logo-grid-line" />
                        <line x1="615.7" y1="-24" x2="615.7" y2="256" className="work04-logo-grid-line" />
                        <line x1="662.1" y1="-24" x2="662.1" y2="256" className="work04-logo-grid-line" />
                        <line x1="795.7" y1="-24" x2="795.7" y2="256" className="work04-logo-grid-line" />
                        <line x1="842.1" y1="-24" x2="842.1" y2="256" className="work04-logo-grid-line" />

                        <path d={RITU_LOGO_PATH} fill="#F0F9FF" fillOpacity="0.38" />
                      </g>

                      {/* Zoomed curve detail */}
                      <g clipPath={`url(#${logoZoomClipId})`}>
                        <g transform="translate(-400.2 93.7) scale(1.42)">
                          <path d={RITU_LOGO_PATH} fill="#F0F9FF" />
                        </g>
                      </g>
                      <circle
                        cx="696"
                        cy="345"
                        r="110"
                        className="work04-logo-dashed-accent"
                      />
                    </svg>

                    <p className="work04-logo-showcase__caption">
                      정돈된 비례와 부드러운 곡선의 균형으로 리추만의 담백한
                      정체성을 표현한 로고디자인
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="work04-color-graphic">
            <h2 className="work04-brand-guide__heading">BRAND GUIDE</h2>

            <div className="work04-color-graphic__grid">
              <div className="work04-brand-block">
                <h3 className="work04-brand-block__label">
                  Brand Color &amp; Graphic
                </h3>

                <div
                  className="work04-color-layout"
                  aria-label="Brand Color Palette"
                >
                  {BRAND_COLORS.map((hex) => (
                    <div
                      key={hex}
                      className="work04-color-swatch"
                      title={`#F0F9FF → ${hex}`}
                    >
                      <span
                        className="work04-color-swatch__fill"
                        style={{
                          background: `linear-gradient(180deg, #F0F9FF 0%, ${hex} 58%, ${hex} 100%)`,
                        }}
                      />
                    </div>
                  ))}

                  {BRAND_GRAPHICS.map((graphic, index) => (
                    <div
                      key={graphic.src}
                      className={`work04-graphic-box ${graphic.sizeClass}`}
                      style={{ gridRow: index + 1 }}
                    >
                      <img
                        src={graphic.src}
                        alt={graphic.alt}
                        className="work04-graphic-box__img"
                        draggable={false}
                      />
                    </div>
                  ))}
                </div>

                <p className="work04-color-graphic__caption">
                  아침의 맑은 공기와 차분한 리듬에서 영감을 얻은 컬러 팔레트를
                  적용했습니다.
                  <br />
                  은은하게 이어지는 색감과 정돈된 그래픽 모티프로
                  <br />
                  <strong>리추만의 신뢰감과 감각적인 무드</strong>를 담았습니다.
                </p>
              </div>

              <div className="work04-color-graphic__right">
                <div className="work04-brand-block">
                  <h3 className="work04-brand-block__label">Typography</h3>

                  <div className="work04-typo-list">
                    <div className="work04-typo-group">
                      <p className="work04-typo-sample work04-typo-sample--krona">
                        A calm morning ritual for a brighter day
                      </p>
                      <div className="work04-typo-meta">
                        <span className="work04-typo-meta__role">
                          브랜드 영문 폰트
                        </span>
                        <span className="work04-typo-meta__name">Krona One</span>
                      </div>
                    </div>

                    <div className="work04-typo-group">
                      <p className="work04-typo-sample work04-typo-sample--point">
                        A calm morning ritual for a brighter day
                        <br />
                        더 맑은 하루를 여는 차분한 아침 루틴
                      </p>
                      <div className="work04-typo-meta">
                        <span className="work04-typo-meta__role">
                          포인트 폰트
                        </span>
                        <span className="work04-typo-meta__name">
                          GangwonEduSaeeum
                        </span>
                      </div>
                    </div>

                    <div className="work04-typo-group work04-typo-group--ko">
                      <ul
                        className="work04-typo-weights"
                        aria-label="Pretendard Font Weights"
                      >
                        {PRETENDARD_WEIGHTS.map((weight) => (
                          <li
                            key={weight}
                            className="work04-typo-sample work04-typo-sample--ko"
                            style={{ fontWeight: weight }}
                          >
                            더 맑은 하루를 여는 차분한 아침 루틴
                          </li>
                        ))}
                      </ul>

                      <div className="work04-typo-meta">
                        <span className="work04-typo-meta__role">한글 폰트</span>
                        <span className="work04-typo-meta__name">Pretendard</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="work04-sky-flow">
        <section className="work04-story" aria-label="Brand Story">
          <div className="work04-story__left">
            <div className="work04-story__content">
              <h2 className="work04-story__heading">BRAND STORY</h2>

              <div className="work04-story__body">
                <div className="work04-story__lang work04-story__lang--ko">
                  <p className="work04-story__stanza">
                    어쩌면 우린,
                    <br />
                    매일 입에 넣고 마주하는 것들의 기준을 쉽게 넘기고 있을지 모릅니다.
                  </p>
                  <p className="work04-story__stanza">
                    <strong>
                      리추는 기획부터 국내 자체 제작까지 직접 챙기며
                      <br />
                      눈앞의 화려함보다 본질과 완성도에 집중
                    </strong>
                    해
                    <br />
                    믿고 이어갈 수 있는 아침 습관을 만드는 브랜드입니다.
                  </p>
                  <p className="work04-story__stanza">
                    보이지 않는 곳까지 정직하게 다듬어진 기준이
                    <br />
                    당신의 하루를 단단하게 지탱하길 바랍니다.
                  </p>
                </div>

                <div className="work04-story__lang work04-story__lang--en">
                  <p className="work04-story__stanza">
                    Maybe we are,
                    <br />
                    Easily passing by the standards of what we take in every day.
                  </p>
                  <p className="work04-story__stanza">
                    RITU is a brand that builds trustworthy morning habits,
                    <br />
                    Taking charge from planning to domestic in-house production
                    <br />
                    And focusing on essence and completeness over showiness.
                  </p>
                  <p className="work04-story__stanza">
                    I hope standards shaped honestly even where unseen
                    <br />
                    Firmly support your day.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="work04-story__right">
            <svg
              className="work04-story__ring-svg"
              viewBox="0 0 420 420"
              aria-label="A calm morning ritual for a brighter day"
            >
              <defs>
                <path
                  id={storyRingPathId}
                  d="M 210 58 A 152 152 0 1 1 209.9 58"
                />
              </defs>
              <text className="work04-story__ring-text">
                <textPath
                  href={`#${storyRingPathId}`}
                  textLength="885"
                  lengthAdjust="spacing"
                >
                  A calm morning ritual for a brighter day
                </textPath>
              </text>
            </svg>
          </div>
        </section>

        <section className="work04-package" aria-label="Package Design">
          <div className="work04-package__inner">
            <div className="work04-package__left">
              <div className="work04-package__header">
                <h2 className="work04-package__heading">PACKAGE DESIGN</h2>
                <p className="work04-package__desc">
                  리추가 추구하는 담백하고 정돈된 기준을 담은 패키지 디자인입니다.
                  <br />
                  군더더기 없는 레이아웃과 절제된 컬러 배색을 중심으로 설계했으며,
                  <br />
                  매일 아침 마주하는 순간에도 부담 없이 스며들도록
                  <br />
                  일관된 브랜드 무드와 실용적인 가독성을 함께 담아냈습니다.
                </p>
              </div>
            </div>

            <div className="work04-package__visual">
              <div className="work04-package__media">
                <img
                  src="/images/ritu-package03.png"
                  alt="RITU 패키지 디자인 이미지"
                  className="work04-package__feature-img"
                  draggable={false}
                />
                {PACKAGE_BUBBLES.map((posClass) => (
                  <img
                    key={posClass}
                    src="/icon/ritu-icon02.svg"
                    alt=""
                    aria-hidden="true"
                    className={`work04-package__bubble ${posClass}`}
                    draggable={false}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="work04-detail-showcase" aria-label="RITU Detail Page">
          <div className="work04-detail-showcase__inner">
            <div className="work04-detail-showcase__grid">
              <div className="work04-detail-showcase__left">
                <div className="work04-detail-showcase__header">
                  <h3 className="work04-detail-showcase__heading">
                    PC / MOBILE ver. Detail Page
                  </h3>
                  <p className="work04-detail-showcase__desc">
                    매일 아침 가볍게 챙기는 데일리 유산균의 기준을 담은
                    상세페이지입니다. 브랜드 특유의 청량한 스카이블루 컬러와 위계
                    있는 정보 구조로 핵심 특장점과 신뢰감을 직관적으로
                    전달했습니다.
                  </p>
                </div>
              </div>

              <div className="work04-detail-showcase__strips">
                <div className="work04-detail-showcase__strip">
                  <img
                    src="/images/RITU-img-01.jpg"
                    alt="RITU 상세페이지 01"
                    className="work04-detail-showcase__strip-img"
                    draggable={false}
                  />
                </div>
                <div className="work04-detail-showcase__strip">
                  <img
                    src="/images/RITU-img-02.jpg"
                    alt="RITU 상세페이지 02"
                    className="work04-detail-showcase__strip-img work04-detail-showcase__strip-img--trim-top"
                    draggable={false}
                  />
                </div>
                <div className="work04-detail-showcase__strip">
                  <img
                    src="/images/RITU-img-03.jpg"
                    alt="RITU 상세페이지 03"
                    className="work04-detail-showcase__strip-img"
                    draggable={false}
                  />
                </div>
                <div className="work04-detail-showcase__strip">
                  <img
                    src="/images/RITU-img-04.jpg"
                    alt="RITU 상세페이지 04"
                    className="work04-detail-showcase__strip-img"
                    draggable={false}
                  />
                </div>
              </div>
            </div>

            <div
              ref={bottomActionsRef}
              className="work04-bottom-actions"
              aria-label="RITU links"
            >
              <span data-magnetic-zone>
                <button
                  type="button"
                  className="work04-hero__action"
                  onClick={onOpenPage}
                  data-magnetic-btn
                >
                  Detail
                  <svg
                    className="work04-hero__action-arrow"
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
                  href={RITU_DESIGN_URL || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work04-hero__action"
                  aria-disabled={!RITU_DESIGN_URL}
                  data-magnetic-btn
                >
                  Figma
                  <svg
                    className="work04-hero__action-arrow"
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
