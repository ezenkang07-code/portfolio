import { useEffect, useId, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import './Work01Page.css'

gsap.registerPlugin(ScrollTrigger)

interface Work01PageProps {
  onBack: () => void
}

const MELLOWAY_SITE_URL = ''
const MELLOWAY_DESIGN_URL = ''
const MELLOWAY_PLAN_URL = ''

const MELLOWAY_TOOLS = [
  { src: '/icon/figma.svg', alt: 'Figma' },
  { src: '/icon/chat-gpt.svg', alt: 'ChatGPT' },
  { src: '/icon/gemini.svg', alt: 'Gemini' },
  { src: '/icon/vs-code.svg', alt: 'VS Code' },
  { src: '/icon/antigravity.svg', alt: 'Antigravity' },
  { src: '/icon/git-hub.svg', alt: 'GitHub' },
]

const BRAND_VALUES = ['Freedom', 'Together', 'Possibility']

const BRAND_COLORS = ['#F7F8FC', '#C2E4FC', '#85C9F9', '#2B8CE6']

const TYPO_WEIGHTS = [300, 400, 500, 600]

const MELLOWAY_FLEET = [
  { src: '/images/Urban-Escape-img.png', alt: 'MELLOWAY Urban Escape' },
  { src: '/images/Adventure-Van-side.png', alt: 'MELLOWAY Adventure Van' },
  { src: '/images/Retro-Home-side.png', alt: 'MELLOWAY Retro Home' },
  { src: '/images/Grand-Cruiser-side.png', alt: 'MELLOWAY Grand Cruiser' },
]

export function Work01Page({ onBack: _onBack }: Work01PageProps) {
  void _onBack
  const pageRef = useRef<HTMLDivElement>(null)
  const heroActionsRef = useRef<HTMLDivElement>(null)
  const bottomActionsRef = useRef<HTMLDivElement>(null)
  const storyRingPathId = useId()

  useMagneticButtons(heroActionsRef)
  useMagneticButtons(bottomActionsRef)

  useEffect(() => {
    const pageEl = pageRef.current
    if (!pageEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // 0. KV Hero Entrance (no continuous floating on MELLOWAY KV image)
      const heroSection = pageEl.querySelector<HTMLElement>(
        '.work01-hero-section',
      )
      if (heroSection) {
        const heroTitle = heroSection.querySelector('.work01-hero__title')
        const heroSubtitle = heroSection.querySelector('.work01-hero__subtitle')
        const heroActions = heroSection.querySelector('.work01-hero__actions')
        const toolIcons = heroSection.querySelectorAll('.work01-hero__tool-icon')
        const heroCols = heroSection.querySelectorAll(
          '.work01-hero__col, .work01-hero__overview',
        )
        const heroVisual = heroSection.querySelector('.work01-hero__visual')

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
            { y: 40, scale: 0.9, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.92,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.12,
          )
        }
      }

      // 1. Brand Guide: Naming, Value, Logo
      const brandGuide = pageEl.querySelector<HTMLElement>(
        '.work01-brand-guide',
      )
      if (brandGuide) {
        const heading = brandGuide.querySelector('.work01-brand-guide__heading')
        const labels = brandGuide.querySelectorAll('.work01-brand-block__label')
        const namingText = brandGuide.querySelector('.work01-naming__text')
        const valueCircles = brandGuide.querySelectorAll(
          '.work01-values__circle',
        )
        const valueCaption = brandGuide.querySelector('.work01-values__caption')
        const logoImg = brandGuide.querySelector('.work01-logo-showcase__img')
        const logoCaption = brandGuide.querySelector(
          '.work01-logo-showcase__caption',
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
                trigger: '.work01-values',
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
                trigger: '.work01-values',
                start: 'top 85%',
                once: true,
              },
            },
          )
        }

        if (logoImg) {
          gsap.fromTo(
            logoImg,
            { y: 28, scale: 0.84, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              delay: 0.12,
              ease: 'back.out(1.4)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work01-logo-showcase',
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
                trigger: '.work01-logo-showcase',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }
      }

      // 2. Brand Color & Typography
      const colorGraphic = pageEl.querySelector<HTMLElement>(
        '.work01-color-graphic',
      )
      if (colorGraphic) {
        const heading = colorGraphic.querySelector('.work01-brand-guide__heading')
        const labels = colorGraphic.querySelectorAll('.work01-brand-block__label')
        const swatches = colorGraphic.querySelectorAll('.work01-color-swatch')
        const caption = colorGraphic.querySelector(
          '.work01-color-graphic__caption',
        )
        const typoGroups = colorGraphic.querySelectorAll('.work01-typo-group')
        const typoWeights = colorGraphic.querySelectorAll(
          '.work01-typo-weights li',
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
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work01-color-layout',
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
                trigger: '.work01-typo-list',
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
                trigger: '.work01-typo-weights',
                start: 'top 86%',
                once: true,
              },
            },
          )
        }
      }

      // 3. Fleet 4 Campervans
      const fleetItems = pageEl.querySelectorAll('.work01-fleet__item')
      if (fleetItems.length > 0) {
        gsap.fromTo(
          fleetItems,
          { x: 42, y: 20, scale: 0.94, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.82,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.work01-fleet',
              start: 'top 84%',
              once: true,
            },
          },
        )
      }

      // 4. Brand Story (keep earth + circular ring rotation untouched)
      const storySection = pageEl.querySelector<HTMLElement>('.work01-story')
      if (storySection) {
        const heading = storySection.querySelector('.work01-story__heading')
        const stanzas = storySection.querySelectorAll('.work01-story__stanza')
        const ringWrap = storySection.querySelector('.work01-story__right')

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
                trigger: '.work01-story__body',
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

      // 5. Service (Package & Event zigzag)
      const serviceSection = pageEl.querySelector<HTMLElement>(
        '.work01-service',
      )
      if (serviceSection) {
        const heading = serviceSection.querySelector('.work01-service__heading')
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
                trigger: serviceSection,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        const packageRow = serviceSection.querySelector(
          '.work01-service__row--package',
        )
        if (packageRow) {
          const media = packageRow.querySelector('.work01-service__media-col')
          const text = packageRow.querySelector('.work01-service__text-col')
          if (media) {
            gsap.fromTo(
              media,
              { x: -40, scale: 0.94, opacity: 0 },
              {
                x: 0,
                scale: 1,
                opacity: 1,
                duration: 0.88,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: packageRow,
                  start: 'top 82%',
                  once: true,
                },
              },
            )
          }
          if (text) {
            gsap.fromTo(
              text,
              { y: 32, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.82,
                delay: 0.14,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: packageRow,
                  start: 'top 82%',
                  once: true,
                },
              },
            )
          }
        }

        const eventRow = serviceSection.querySelector(
          '.work01-service__row--event',
        )
        if (eventRow) {
          const text = eventRow.querySelector('.work01-service__text-col')
          const media = eventRow.querySelector('.work01-service__media-col')
          if (text) {
            gsap.fromTo(
              text,
              { y: 32, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.82,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: eventRow,
                  start: 'top 82%',
                  once: true,
                },
              },
            )
          }
          if (media) {
            gsap.fromTo(
              media,
              { x: 40, scale: 0.94, opacity: 0 },
              {
                x: 0,
                scale: 1,
                opacity: 1,
                duration: 0.88,
                delay: 0.14,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: eventRow,
                  start: 'top 82%',
                  once: true,
                },
              },
            )
          }
        }
      }

      // 6. Mockup & Bottom Actions
      const mockupSection = pageEl.querySelector<HTMLElement>('.work01-mockup')
      if (mockupSection) {
        const mockupImg = mockupSection.querySelector('.work01-mockup__image')
        const bottomActions = mockupSection.querySelector(
          '.work01-bottom-actions',
        )

        if (mockupImg) {
          gsap.fromTo(
            mockupImg,
            { y: 52, scale: 0.93, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.92,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: mockupSection,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        if (bottomActions) {
          gsap.fromTo(
            bottomActions,
            { y: 30, scale: 0.94, opacity: 0 },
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

  return (
    <div ref={pageRef} className="work01-page">
      <section
        className="work01-hero-section"
        aria-label="work 01"
        data-header-theme="light"
      >
        <div className="work01-hero-bg" aria-hidden="true" />

        <div className="work01-hero-inner">
          <div className="work01-page__topbar" aria-hidden="true" />

          <div className="work01-hero">
            <div className="work01-hero__info">
              <div className="work01-hero__header">
                <h1 className="work01-hero__title">MELLOWAY</h1>
                <p className="work01-hero__subtitle">
                  여행의 흐름을 부드럽게 여는 캠핑카 브랜드 멜로웨이
                </p>
                <div
                  ref={heroActionsRef}
                  className="work01-hero__actions"
                  aria-label="MELLOWAY links"
                >
                  {[
                    { label: 'Web', url: MELLOWAY_SITE_URL },
                    { label: 'Figma', url: MELLOWAY_DESIGN_URL },
                    { label: 'Proposal', url: MELLOWAY_PLAN_URL },
                  ].map(({ label, url }) => (
                    <span key={label} data-magnetic-zone>
                      <a
                        href={url || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work01-hero__action"
                        aria-disabled={!url}
                        data-magnetic-btn
                      >
                        {label}
                        <svg
                          className="work01-hero__action-arrow"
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
                  ))}
                </div>
              </div>

              <div className="work01-hero__footer">
                <div className="work01-hero__tools" aria-label="사용 툴">
                  {MELLOWAY_TOOLS.map((tool) => (
                    <img
                      key={tool.src}
                      src={tool.src}
                      alt={tool.alt}
                      className="work01-hero__tool-icon"
                      draggable={false}
                    />
                  ))}
                </div>

                <div className="work01-hero__bottom">
                  <div className="work01-hero__col work01-hero__col--date">
                    <div className="work01-hero__date-group">
                      <h2 className="work01-hero__label">DATE</h2>
                      <p className="work01-hero__meta">2026.11 - 2026.12</p>
                    </div>

                    <div className="work01-hero__date-group">
                      <p className="work01-hero__meta">Team (40%)</p>
                    </div>
                  </div>

                  <div className="work01-hero__overview">
                    <h2 className="work01-hero__label">OVERVIEW</h2>
                    <p className="work01-hero__overview-text">
                      멜로웨이는 길 위의 자유와 포근한 휴식이 자연스럽게 이어지도록
                      <br />
                      복잡한 준비 과정은 덜어낸 캠핑카·장비 렌탈 프랜차이즈입니다.
                    </p>
                    <p className="work01-hero__overview-text">
                      전국 11개 지점에서 출발해 차량과 장비, 나만의 속도로 흐르는 여정 속에서
                      <br />
                      머무는 곳마다 아늑한 쉼표가 되는 경험을 온전히 담았습니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="work01-hero__visual">
              <img
                src="/images/melloway-kv-img.png"
                alt="MELLOWAY 웹 및 모바일 목업"
                className="work01-hero__img"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="work01-detail"
        aria-label="work 01 detail"
        data-header-theme="melloway-dark"
      >
        <div className="work01-detail__inner">
          <div className="work01-brand-guide">
            <h2 className="work01-brand-guide__heading">BRAND GUIDE</h2>

            <div className="work01-brand-guide__grid">
              <div className="work01-brand-guide__left">
                <div className="work01-brand-block">
                  <h3 className="work01-brand-block__label">Naming</h3>
                  <p className="work01-naming__text">
                    MELLOWAY는{' '}
                    <strong>
                      부드럽고 편안함을 뜻하는 &lsquo;Mellow&rsquo;와 길·여정을
                      의미하는 &lsquo;Way&rsquo;의 합성어
                    </strong>
                    입니다.
                    <br />
                    복잡한 준비 없이 누구나 가볍고 여유롭게 떠나는 캠핑카 여행의
                    본질을 담았습니다.
                    <br />
                    일상의 속도를 잠시 늦추고, 부드럽게 이어지는 나만의 휴식의
                    길을 제안합니다.
                  </p>
                </div>

                <div className="work01-brand-block">
                  <h3 className="work01-brand-block__label">Value</h3>
                  <ul className="work01-values" aria-label="Brand Values">
                    {BRAND_VALUES.map((value) => (
                      <li key={value} className="work01-values__circle">
                        <span>{value}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="work01-values__caption">
                    길 위에서 만나는 편안한 휴식과 새로운 여정을 제안하는
                    브랜드입니다.
                  </p>
                </div>
              </div>

              <div className="work01-brand-guide__right">
                <div className="work01-brand-block work01-brand-block--logo">
                  <h3 className="work01-brand-block__label">Logo</h3>
                  <div className="work01-logo-showcase">
                    <img
                      src="/images/melloway-logo.jpg"
                      alt="MELLOWAY Logo Design"
                      className="work01-logo-showcase__img"
                      draggable={false}
                    />
                    <p className="work01-logo-showcase__caption">
                      각진 곳 없이 둥글게 다듬어진 타이포그래피로 일상 속 가볍고
                      포근한 캠핑 경험을 표현한 로고디자인
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="work01-color-graphic">
            <h2 className="work01-brand-guide__heading">BRAND GUIDE</h2>

            <div className="work01-color-graphic__grid">
              <div className="work01-brand-block work01-color-graphic__left">
                <h3 className="work01-brand-block__label">Brand Color</h3>

                <div className="work01-color-content">
                  <div
                    className="work01-color-layout"
                    aria-label="Brand Color Palette"
                  >
                    {BRAND_COLORS.map((hex) => (
                      <div
                        key={hex}
                        className="work01-color-swatch"
                        title={hex}
                      >
                        <span
                          className="work01-color-swatch__fill"
                          style={{ backgroundColor: hex }}
                        />
                      </div>
                    ))}
                  </div>

                  <p className="work01-color-graphic__caption">
                    일상과 자연의 경계를 잇는 맑고 차분한 쿨 톤 컬러 팔레트를
                    적용했습니다.
                    <br />
                    시각적 부담을 덜어낸 깨끗하고 선명한 색감의 조화로,{' '}
                    <strong>
                      멜로웨이가 지향하는
                      <br />
                      누구나 부담 없이 떠나는 여유로운 흐름을 표현
                    </strong>
                    했습니다.
                  </p>
                </div>
              </div>

              <div className="work01-color-graphic__right">
                <div className="work01-brand-block">
                  <h3 className="work01-brand-block__label">Typography</h3>

                  <div className="work01-typo-list">
                    <div className="work01-typo-group">
                      <p className="work01-typo-sample work01-typo-sample--en">
                        SLOW DOWN, FOLLOW THE MELLOW WAY.
                      </p>
                      <div className="work01-typo-meta">
                        <span className="work01-typo-meta__role">
                          브랜드 영문 폰트
                        </span>
                        <span className="work01-typo-meta__name">
                          Bagel Fat One
                        </span>
                      </div>
                    </div>

                    <div className="work01-typo-group work01-typo-group--ko">
                      <ul
                        className="work01-typo-weights"
                        aria-label="Pretendard Font Weights"
                      >
                        {TYPO_WEIGHTS.map((weight) => (
                          <li
                            key={weight}
                            className="work01-typo-sample work01-typo-sample--ko"
                            style={{ fontWeight: weight }}
                          >
                            속도를 늦추면 비로소 보이는 나만의 길
                          </li>
                        ))}
                      </ul>

                      <div className="work01-typo-meta">
                        <span className="work01-typo-meta__role">한글 폰트</span>
                        <span className="work01-typo-meta__name">
                          Pretendard
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="work01-fleet" aria-label="MELLOWAY Fleet">
            <div className="work01-fleet__grid">
              {MELLOWAY_FLEET.map((van) => (
                <div key={van.src} className="work01-fleet__item">
                  <img
                    src={van.src}
                    alt={van.alt}
                    className="work01-fleet__img"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div
        className="work01-blue-flow"
        aria-label="MELLOWAY story showcase"
        data-header-theme="light"
      >
        <section className="work01-story" aria-label="Brand Story">
          <div className="work01-story__left">
            <div className="work01-story__content">
              <h2 className="work01-story__heading">BRAND STORY</h2>

              <div className="work01-story__body">
                <div className="work01-story__lang work01-story__lang--ko">
                  <p className="work01-story__stanza">
                    우리는 가끔,
                    <br />
                    하루의 속도에 쫓겨 나를 돌보는 방식을 잊고 지냅니다.
                  </p>
                  <p className="work01-story__stanza">
                    멜로웨이는 기획부터 국내 자체 제작까지 꼼꼼하게 챙기며
                    <br />
                    <strong>자극적인 화려함 대신 본질과 편안함에 집중</strong>
                    합니다.
                    <br />
                    당신의 일상이 조금 더 부드럽고 단단하게 흐르도록 돕는
                    브랜드입니다.
                  </p>
                  <p className="work01-story__stanza">
                    보이지 않는 과정까지 정직하게 담아낸 기준이
                    <br />
                    당신이 나아가는 모든 길에 기분 좋은 여유가 되기를 바랍니다.
                  </p>
                </div>

                <div className="work01-story__lang work01-story__lang--en">
                  <p className="work01-story__stanza">
                    Sometimes,
                    <br />
                    We forget how to care for ourselves while chasing the pace
                    of the day.
                  </p>
                  <p className="work01-story__stanza">
                    Melloway takes charge from planning to domestic in-house
                    production,
                    <br />
                    Focusing on essence and comfort over fleeting showiness.
                    <br />
                    We are a brand that helps your daily life flow a little
                    softer and stronger.
                  </p>
                  <p className="work01-story__stanza">
                    May our standards, shaped honestly even where unseen,
                    <br />
                    Become a pleasant ease on every path you take.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="work01-story__right">
            <div className="work01-story__orbit">
              <img
                src="/icon/earth.svg"
                alt="MELLOWAY 지구 아이콘"
                className="work01-story__earth"
                draggable={false}
              />
              <svg
                className="work01-story__ring-svg"
                viewBox="0 0 500 500"
                aria-label="일상을 잠시 멈추고, 새로운 내일을 향해 달려요. 여행의 길이 넓어질수록, 가능성도 커지니까. 길 위에서 시작되는 가장 자유로운 나의 시간."
              >
                <defs>
                  <path
                    id={storyRingPathId}
                    d="M 250 40 A 210 210 0 1 1 249.9 40"
                  />
                </defs>
                <text className="work01-story__ring-text">
                  <textPath href={`#${storyRingPathId}`} startOffset="0%">
                    일상을 잠시 멈추고, 새로운 내일을 향해 달려요.
                  </textPath>
                </text>
                <text className="work01-story__ring-text">
                  <textPath href={`#${storyRingPathId}`} startOffset="36%">
                    여행의 길이 넓어질수록, 가능성도 커지니까.
                  </textPath>
                </text>
                <text className="work01-story__ring-text">
                  <textPath href={`#${storyRingPathId}`} startOffset="68%">
                    길 위에서 시작되는 가장 자유로운 나의 시간.
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </section>

        <section className="work01-service" aria-label="SERVICE">
          <div className="work01-service__inner">
            <h2 className="work01-service__heading">SERVICE</h2>

            <div className="work01-service__rows">
              {/* Row 1: Package (Left: Image, Right: Title + Description) */}
              <div className="work01-service__row work01-service__row--package">
                <div className="work01-service__media-col">
                  <img
                    src="/images/melloway-service-package.png"
                    alt="MELLOWAY 맞춤형 패키지"
                    className="work01-service__img"
                    draggable={false}
                  />
                </div>

                <div className="work01-service__text-col">
                  <h3 className="work01-service__subheading">Package</h3>
                  <div className="work01-service__desc">
                    <p>
                      커플, 가족, 반려견까지 함께하는 동행인과 여행의 스타일에
                      맞춰
                      <br />
                      최적의 차량과 필수 장비를 한 번에 제안하는
                      <br />
                      멜로웨이만의 맞춤형 패키지 서비스입니다.
                    </p>
                    <p>
                      번거로운 준비나 장비 고민 없이,
                      <br />
                      원하는 패키지 하나만 선택해 가장 편안하고 온전한 휴식을
                      시작해 보세요.
                    </p>
                  </div>
                </div>
              </div>

              {/* Row 2: Event (Left: Title + Description, Right: Image) */}
              <div className="work01-service__row work01-service__row--event">
                <div className="work01-service__text-col">
                  <h3 className="work01-service__subheading">Event</h3>
                  <div className="work01-service__desc">
                    <p>
                      맞춤형 할인 프로모션부터 매월 업데이트되는 차박 루트
                      가이드까지,
                      <br />
                      여행의 부담은 낮추고 즐거움은 높이는
                      <br />
                      멜로웨이의 상시 혜택과 콘텐츠를 만나보세요.
                    </p>
                  </div>
                </div>

                <div className="work01-service__media-col">
                  <img
                    src="/images/melloway-event.png"
                    alt="MELLOWAY 상시 혜택 및 이벤트"
                    className="work01-service__img"
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="work01-mockup" aria-label="MELLOWAY Mockup">
          <div className="work01-mockup__inner">
            <div className="work01-mockup__stage">
              <img
                src="/images/melloway-ios.png"
                alt="MELLOWAY 모바일 및 웹 목업"
                className="work01-mockup__image"
                draggable={false}
              />
            </div>

            <div
              ref={bottomActionsRef}
              className="work01-bottom-actions"
              aria-label="MELLOWAY links"
            >
              {[
                { label: 'Web', url: MELLOWAY_SITE_URL },
                { label: 'Figma', url: MELLOWAY_DESIGN_URL },
                { label: 'Proposal', url: MELLOWAY_PLAN_URL },
              ].map(({ label, url }) => (
                <span key={label} data-magnetic-zone>
                  <a
                    href={url || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work01-hero__action"
                    aria-disabled={!url}
                    data-magnetic-btn
                  >
                    {label}
                    <svg
                      className="work01-hero__action-arrow"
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
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
