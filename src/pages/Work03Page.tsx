import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import './Work03Page.css'

gsap.registerPlugin(ScrollTrigger)

interface Work03PageProps {
  onBack: () => void
}

const SIPD_SITE_URL = 'https://sipd-beer.vercel.app/'
const SIPD_DESIGN_URL = 'https://www.figma.com/design/Xjbhqr91a9CpUTtFszsgs8/%EB%9E%9C%EB%94%A9%ED%8E%98%EC%9D%B4%EC%A7%80?node-id=26-2&t=fsyLhqsMKCBpgffj-1'

const BEER_BOTTLES = [
  {
    src: '/images/beer-apple.png',
    alt: 'SIPD 사과 크래프트 맥주',
    packageClassName: 'work03-package__bottle--apple',
  },
  {
    src: '/images/beer-lemon.png',
    alt: 'SIPD 레몬 크래프트 맥주',
    packageClassName: 'work03-package__bottle--lemon',
  },
  {
    src: '/images/beer-berry.png',
    alt: 'SIPD 베리 크래프트 맥주',
    packageClassName: 'work03-package__bottle--berry',
  },
]

const BRAND_VALUES = [
  'SLOW FERMENTATION',
  'PURE INGREDIENTS',
  'MASTERFUL CRAFT',
]

const SPOQA_FONT_WEIGHTS = [400, 500, 600]

const SIPD_TOOLS = [
  { src: '/icon/figma.svg', alt: 'Figma' },
  { src: '/icon/gemini.svg', alt: 'Gemini' },
  { src: '/icon/vs-code.svg', alt: 'VS Code' },
  { src: '/icon/chat-gpt.svg', alt: 'ChatGPT' },
  { src: '/icon/antigravity.svg', alt: 'Antigravity' },
  { src: '/icon/git-hub.svg', alt: 'GitHub' },
]

const BRAND_COLORS = [
  {
    name: 'SIPD Cream',
    hex: '#FBF8EC',
    background: '#FBF8EC',
  },
  {
    name: 'SIPD Red',
    hex: '#E53C30',
    background: 'linear-gradient(180deg, #FBF8EC 0%, #E53C30 100%)',
  },
  {
    name: 'SIPD Teal',
    hex: '#15A5B6',
    background: 'linear-gradient(180deg, #FBF8EC 0%, #15A5B6 100%)',
  },
]

const BRAND_GRAPHICS = [
  {
    src: '/icon/sipd-icon03.svg',
    alt: 'SIPD Graphic 03',
    row: 1,
  },
  {
    src: '/icon/sipd-icon04.svg',
    alt: 'SIPD Graphic 04',
    row: 2,
  },
  {
    src: '/icon/sipd-icon05.svg',
    alt: 'SIPD Graphic 05',
    row: 3,
  },
]

export function Work03Page({ onBack: _onBack }: Work03PageProps) {
  void _onBack
  const pageRef = useRef<HTMLDivElement>(null)
  const heroActionsRef = useRef<HTMLDivElement>(null)
  const bottomActionsRef = useRef<HTMLDivElement>(null)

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
      // 0. KV Hero Entrance
      const heroSection = pageEl.querySelector<HTMLElement>(
        '.work03-hero-section',
      )
      if (heroSection) {
        const heroTitle = heroSection.querySelector('.work03-hero__title')
        const heroSubtitle = heroSection.querySelector('.work03-hero__subtitle')
        const heroActions = heroSection.querySelector('.work03-hero__actions')
        const toolIcons = heroSection.querySelectorAll('.work03-hero__tool-icon')
        const heroCols = heroSection.querySelectorAll(
          '.work03-hero__col, .work03-hero__overview',
        )
        const bottles = heroSection.querySelectorAll('.work03-bottle-row__item')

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

        if (bottles.length > 0) {
          heroTl.fromTo(
            bottles,
            { y: 56, scale: 0.9, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              stagger: 0.12,
              ease: 'back.out(1.3)',
              clearProps: 'transform,opacity',
            },
            0.14,
          )
        }
      }

      // 1. Brand Guide: Naming, Value, Logo
      const brandGuide = pageEl.querySelector<HTMLElement>(
        '.work03-brand-guide',
      )
      if (brandGuide) {
        const heading = brandGuide.querySelector('.work03-brand-guide__heading')
        const labels = brandGuide.querySelectorAll('.work03-brand-block__label')
        const namingText = brandGuide.querySelector('.work03-naming__text')
        const valueCircles = brandGuide.querySelectorAll(
          '.work03-values__circle',
        )
        const valueCaption = brandGuide.querySelector('.work03-values__caption')
        const logoImg = brandGuide.querySelector('.work03-logo__image')
        const logoCaption = brandGuide.querySelector('.work03-logo__caption')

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
                trigger: '.work03-values',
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
                trigger: '.work03-values',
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
                trigger: '.work03-brand-block--logo',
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
                trigger: '.work03-brand-block--logo',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }
      }

      // 2. Brand Color & Graphic + Typography
      const colorGraphic = pageEl.querySelector<HTMLElement>(
        '.work03-color-graphic',
      )
      if (colorGraphic) {
        const heading = colorGraphic.querySelector('.work03-brand-guide__heading')
        const labels = colorGraphic.querySelectorAll('.work03-brand-block__label')
        const swatches = colorGraphic.querySelectorAll('.work03-color-swatch')
        const graphics = colorGraphic.querySelectorAll('.work03-graphic-box')
        const caption = colorGraphic.querySelector(
          '.work03-color-graphic__caption',
        )
        const typoGroups = colorGraphic.querySelectorAll(
          '.work03-typography__group',
        )
        const typoWeights = colorGraphic.querySelectorAll(
          '.work03-typography__weights li',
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
                trigger: '.work03-color-layout',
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
              duration: 0.8,
              stagger: 0.1,
              delay: 0.14,
              ease: 'back.out(1.4)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work03-color-layout',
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
                trigger: '.work03-typography',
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
                trigger: '.work03-typography__weights',
                start: 'top 86%',
                once: true,
              },
            },
          )
        }
      }

      // 3. Brand Story
      const storySection = pageEl.querySelector<HTMLElement>('.work03-story')
      if (storySection) {
        const heading = storySection.querySelector('.work03-story__heading')
        const stanzas = storySection.querySelectorAll('.work03-story__stanza')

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
                trigger: '.work03-story__body',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }
      }

      // 4. Package Design, Mockup & Bottom Actions
      const packageSection = pageEl.querySelector<HTMLElement>(
        '.work03-package',
      )
      if (packageSection) {
        const textEls = packageSection.querySelectorAll(
          '.work03-package__heading, .work03-package__desc',
        )
        const packageBottles = packageSection.querySelectorAll(
          '.work03-package__bottle',
        )
        const mockupImg = packageSection.querySelector('.work03-mockup__image')
        const bottomActions = packageSection.querySelector(
          '.work03-bottom-actions',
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

        if (packageBottles.length > 0) {
          gsap.fromTo(
            packageBottles,
            { y: 56, scale: 0.9, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              stagger: 0.12,
              delay: 0.12,
              ease: 'back.out(1.35)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work03-package__visual',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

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
                trigger: '.work03-mockup__stage',
                start: 'top 84%',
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
    <div ref={pageRef} className="work03-page">
      <section
        className="work03-hero-section"
        aria-label="work 03"
        data-header-theme="charcoal"
      >
        <div className="work03-page__topbar" aria-hidden="true" />

        <div className="work03-hero">
          <div className="work03-hero__info">
            <div className="work03-hero__header">
              <h1 className="work03-hero__title">SIPD</h1>
              <p className="work03-hero__subtitle">
                한 모금의 여유, 크래프트 맥주 SIPD
              </p>
              <div
                ref={heroActionsRef}
                className="work03-hero__actions"
                aria-label="SIPD links"
              >
                <span data-magnetic-zone>
                  <a
                    href={SIPD_SITE_URL || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work03-hero__action"
                    aria-disabled={!SIPD_SITE_URL}
                    data-magnetic-btn
                  >
                    Web
                    <svg
                      className="work03-hero__action-arrow"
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
                <span data-magnetic-zone>
                  <a
                    href={SIPD_DESIGN_URL || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work03-hero__action"
                    aria-disabled={!SIPD_DESIGN_URL}
                    data-magnetic-btn
                  >
                    Figma
                    <svg
                      className="work03-hero__action-arrow"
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

            <div className="work03-hero__footer">
              <div className="work03-hero__tools" aria-label="사용 툴">
                {SIPD_TOOLS.map((tool) => (
                  <img
                    key={tool.src}
                    src={tool.src}
                    alt={tool.alt}
                    className="work03-hero__tool-icon"
                    draggable={false}
                  />
                ))}
              </div>

              <div className="work03-hero__bottom">
                <div className="work03-hero__col work03-hero__col--date">
                  <div className="work03-hero__date-group">
                    <h2 className="work03-hero__label">DATE</h2>
                    <p className="work03-hero__meta">2026.09 - 2026.10</p>
                  </div>

                  <div className="work03-hero__date-group">
                    <p className="work03-hero__meta">100% (Personal Project)</p>
                  </div>
                </div>

                <div className="work03-hero__overview">
                  <h2 className="work03-hero__label">OVERVIEW</h2>
                  <p className="work03-hero__overview-text">
                    SIPD는 바쁜 일상 속에서도 자신만의 속도로 즐길 수 있는
                    <br />
                    감각적인 취향과 여유를 제안하는 크래프트 맥주 브랜드입니다.
                  </p>
                  <p className="work03-hero__overview-text">
                    복잡한 설명 대신 정제된 비주얼과 직관적인 레이아웃을 통해,
                    <br />
                    브랜드가 가진 개성과 한 모금의 깊은 여운이 온전히 전달되도록
                    구성했습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="work03-hero__visual">
            <div
              className="work03-bottle-row"
              role="group"
              aria-label="SIPD 맥주 세 가지 맛"
            >
              {BEER_BOTTLES.map((bottle) => (
                <div
                  key={bottle.src}
                  className="work03-bottle-row__item"
                >
                  <img
                    src={bottle.src}
                    alt={bottle.alt}
                    className="work03-bottle-row__image"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="work03-detail"
        aria-label="work 03 brand guide"
        data-header-theme="graphite"
      >
        <div className="work03-detail__inner">
          <div className="work03-brand-guide">
            <h2 className="work03-brand-guide__heading">BRAND GUIDE</h2>

            <div className="work03-brand-guide__grid">
              <div className="work03-brand-guide__left">
                <div className="work03-brand-block">
                  <h3 className="work03-brand-block__label">Naming</h3>
                  <p className="work03-naming__text">
                    SIPD는 <strong>Sip + Desire에서 시작된 이름</strong>입니다.
                    <br />
                    한 모금의 SIP, 그리고 지금 이 순간 내가 원하는 기분과 감각,
                    DESIRE.
                    <br />
                    SIPD는 단순히 갈증을 해소하는 선택을 넘어, 내 마음의 리듬을
                    고르고
                    <br />
                    하루의 분위기를 바꾸는 작은 순간이 될 수 있다고 믿습니다.
                  </p>
                </div>

                <div className="work03-brand-block">
                  <h3 className="work03-brand-block__label">Value</h3>
                  <div className="work03-values-content">
                    <ul className="work03-values" aria-label="Brand Values">
                      {BRAND_VALUES.map((value) => (
                        <li key={value} className="work03-values__circle">
                          <span>{value}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="work03-values__caption">
                      본질에 충실한 세 가지 원칙으로 깊이 있는 한 모금을 완성합니다.
                    </p>
                  </div>
                </div>
              </div>

              <div className="work03-brand-guide__right">
                <div className="work03-brand-block work03-brand-block--logo">
                  <h3 className="work03-brand-block__label">Logo</h3>
                  <div
                    className="work03-brand-guide__placeholder work03-brand-guide__placeholder--logo"
                  >
                    <img
                      src="/icon/sipd-logo.svg"
                      alt="SIPD 로고"
                      className="work03-logo__image"
                      draggable={false}
                    />
                    <p className="work03-logo__caption">
                      군더더기 없는 볼드한 타이포그래피와 밀도 있는 자간을 통해
                      SIPD만의 강렬하고 직관적인 인상을 표현했습니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="work03-color-graphic">
            <h2 className="work03-brand-guide__heading">BRAND GUIDE</h2>

            <div className="work03-color-graphic__grid">
              <div className="work03-brand-block">
                <h3 className="work03-brand-block__label">
                  Brand Color &amp; Graphic
                </h3>
                <div className="work03-color-layout">
                  <div
                    className="work03-color-swatches"
                    aria-label="SIPD Brand Colors"
                  >
                    {BRAND_COLORS.map((color) => (
                      <div
                        key={color.name}
                        className="work03-color-swatch"
                        title={color.hex}
                      >
                        <span
                          className="work03-color-swatch__fill"
                          style={{ background: color.background }}
                        />
                      </div>
                    ))}
                  </div>

                  <div
                    className="work03-graphic-grid"
                    aria-label="SIPD Brand Graphics"
                  >
                    {BRAND_GRAPHICS.map((graphic) => (
                      <div
                        key={graphic.src}
                        className="work03-graphic-box"
                        style={{
                          gridRow: graphic.row,
                        }}
                      >
                        <img
                          src={graphic.src}
                          alt={graphic.alt}
                          className="work03-graphic-box__img"
                          draggable={false}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <p className="work03-color-graphic__caption">
                  부드러운 크림과 선명한 레드, 청량한 블루의 조화로 브랜드의
                  생동감을 표현했습니다.
                  <br />
                  입체적으로 이어지는 색감과 감각적인 보틀 그래픽으로
                  <br />
                  <strong>SIPD만의 경쾌한 에너지와 풍미</strong>를 시각적으로
                  담아냈습니다.
                </p>
              </div>

              <div className="work03-brand-block">
                <h3 className="work03-brand-block__label">Typography</h3>
                <div
                  className="work03-brand-guide__placeholder work03-brand-guide__placeholder--typography"
                >
                  <div className="work03-typography">
                    <div className="work03-typography__group">
                      <p className="work03-typography__sample work03-typography__sample--english">
                        What do you Desire?
                      </p>
                      <div className="work03-typography__meta">
                        <span className="work03-typography__role">
                          브랜드 영문 폰트
                        </span>
                        <span className="work03-typography__name">
                          Dela Gothic One
                        </span>
                      </div>
                    </div>

                    <div className="work03-typography__group">
                      <ul
                        className="work03-typography__weights"
                        aria-label="Spoqa Han Sans Neo Font Weights"
                      >
                        {SPOQA_FONT_WEIGHTS.map((weight) => (
                          <li
                            key={weight}
                            className="work03-typography__sample work03-typography__sample--korean"
                            style={{ fontWeight: weight }}
                          >
                            당신의 갈망이 향하는 끝
                          </li>
                        ))}
                      </ul>
                      <div className="work03-typography__meta">
                        <span className="work03-typography__role">
                          한글 폰트
                        </span>
                        <span className="work03-typography__name">
                          Spoqa Han Sans Neo
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="work03-story-flow">
        <section
          className="work03-story"
          aria-label="Brand Story"
          data-header-theme="light"
        >
          <div className="work03-story__left">
            <div className="work03-story__content">
              <h2 className="work03-story__heading">BRAND STORY</h2>
              <div className="work03-story__body">
                <div className="work03-story__lang work03-story__lang--ko">
                  <p className="work03-story__stanza">
                    우리는 서두르지 않습니다.
                    <br />
                    좋은 맛에는 반드시 시간이 필요하니까요.
                  </p>
                  <p className="work03-story__stanza">
                    불필요한 것은 덜어내고, 본연의 재료만 남겼습니다.
                    <br />
                    오직 느린 발효와 정교한 크래프트만이
                    <br />
                    한 모금의 깊은 차이를 만든다고 믿습니다.
                  </p>
                  <p className="work03-story__stanza">
                    유행을 따르기보다 취향을 선명하게.
                    <br />
                    SIPD는 당신이 원하는 맛의 기준입니다.
                  </p>
                </div>

                <div className="work03-story__lang work03-story__lang--en">
                  <p className="work03-story__stanza">
                    We do not rush.
                    <br />
                    Because great flavor always takes time.
                  </p>
                  <p className="work03-story__stanza">
                    We strip away the unnecessary and keep only pure ingredients.
                    <br />
                    We believe only slow fermentation and masterful craft
                    <br />
                    create a profound difference in every sip.
                  </p>
                  <p className="work03-story__stanza">
                    Define your taste rather than chase trends.
                    <br />
                    SIPD is the standard of flavor you desire.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="work03-package"
          aria-label="Package Design"
          data-header-theme="light"
        >
          <div className="work03-package__inner">
            <div className="work03-package__left">
              <div className="work03-package__header">
                <h2 className="work03-package__heading">PACKAGE DESIGN</h2>
                <p className="work03-package__desc">
                  세 가지 과일의 풍미를 선명한 컬러와 직관적인 일러스트로 시각화해,
                  <br />
                  마시기 전부터 고유의 맛과 향을 자연스럽게 연상할 수 있도록 설계했습니다.
                  <br />
                  취향을 선택하는 즐거움과 SIPD만의 대담한 아이덴티티를 보틀 전반에 녹여냈습니다.
                </p>
              </div>
            </div>

            <div className="work03-package__visual">
              <div className="work03-package__media">
                {BEER_BOTTLES.map((bottle) => (
                  <img
                    key={bottle.src}
                    src={bottle.src}
                    alt={bottle.alt}
                    className={`work03-package__bottle ${bottle.packageClassName}`}
                    draggable={false}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="work03-mockup__stage">
            <img
              src="/images/sipd-ios.png"
              alt="SIPD 모바일 및 웹 목업"
              className="work03-mockup__image"
              draggable={false}
            />
          </div>

          <div
            ref={bottomActionsRef}
            className="work03-bottom-actions"
            aria-label="SIPD links"
          >
            <span data-magnetic-zone>
              <a
                href={SIPD_SITE_URL || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="work03-hero__action"
                aria-disabled={!SIPD_SITE_URL}
                data-magnetic-btn
              >
                Web
                <svg
                  className="work03-hero__action-arrow"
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
            <span data-magnetic-zone>
              <a
                href={SIPD_DESIGN_URL || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="work03-hero__action"
                aria-disabled={!SIPD_DESIGN_URL}
                data-magnetic-btn
              >
                Figma
                <svg
                  className="work03-hero__action-arrow"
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
        </section>
      </div>
    </div>
  )
}
