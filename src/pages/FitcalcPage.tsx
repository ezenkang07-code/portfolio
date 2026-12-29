import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import './FitcalcPage.css'

gsap.registerPlugin(ScrollTrigger)

const FITCALC_FORMULA_CARDS = [
  {
    num: '01',
    title: '일일 총 에너지 소비량 (TDEE)',
    desc: '기초대사량(BMR)에 활동 계수를 반영해 하루 동안 실제로 소모하는 총 에너지를 산출합니다.',
  },
  {
    num: '02',
    title: '목표별 일일 권장 칼로리',
    desc: '감량·유지·증량 등 설정한 목표에 맞춰 하루에 섭취해야 할 최적의 칼로리 기준을 제시합니다.',
  },
  {
    num: '03',
    title: '탄·단·지(매크로) 권장 섭취량',
    desc: '목표 칼로리를 기반으로 탄수화물·단백질·지방의 균형 잡힌 일일 권장 섭취량(g)을 계산합니다.',
  },
  {
    num: '04',
    title: '목표 체중 도달 예상 기간',
    desc: '일일 칼로리 차이를 바탕으로 목표 체중까지 도달하는 데 걸리는 예상 기간을 안내합니다.',
  },
] as const

interface FitcalcPageProps {
  onBack: () => void
}

const FITCALC_SITE_URL = 'https://ad-site-nu.vercel.app/index.html'

const FITCALC_TOOLS = [
  { src: '/icon/antigravity.svg', alt: 'Antigravity' },
  { src: '/icon/vs-code.svg', alt: 'VS Code' },
  { src: '/icon/chat-gpt.svg', alt: 'ChatGPT' },
  { src: '/icon/gemini.svg', alt: 'Gemini' },
]

const FITCALC_SERVICE_CARDS = [
  {
    src: '/images/fitcalc-service01.png',
    alt: '빠르고 간편한 계산 - 필요한 건강 수치 빠른 확인',
    cardClass: 'fitcalc-service__card--1',
  },
  {
    src: '/images/fitcalc-service02.png',
    alt: '직관적인 결과 - 숫자와 그래프로 제공되는 계산 결과',
    cardClass: 'fitcalc-service__card--2',
  },
  {
    src: '/images/fitcalc-service03.png',
    alt: '일상 속 건강 관리 - 건강한 생활 습관 계획 지원',
    cardClass: 'fitcalc-service__card--3',
  },
]

const SERVICE_FLOAT_CONFIGS = [
  { y: -8, x: 3, rotation: 1.2, duration: 3.1, delay: 0 },
  { y: -9, x: -3, rotation: -1.1, duration: 3.4, delay: 0.6 },
  { y: -7, x: 3, rotation: 1.0, duration: 2.9, delay: 1.2 },
]

function FitcalcWebButton() {
  return (
    <span data-magnetic-zone>
      <a
        href={FITCALC_SITE_URL || undefined}
        target="_blank"
        rel="noopener noreferrer"
        className="fitcalc-hero__action"
        aria-disabled={!FITCALC_SITE_URL}
        data-magnetic-btn
      >
        Web
        <svg
          className="fitcalc-hero__action-arrow"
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
  )
}

export function FitcalcPage({ onBack: _onBack }: FitcalcPageProps) {
  void _onBack
  const pageRef = useRef<HTMLDivElement>(null)
  const heroImgRef = useRef<HTMLImageElement>(null)
  const heroActionsRef = useRef<HTMLDivElement>(null)
  const serviceStackRef = useRef<HTMLDivElement>(null)
  const bottomActionsRef = useRef<HTMLDivElement>(null)

  useMagneticButtons(heroActionsRef)
  useMagneticButtons(bottomActionsRef)

  useEffect(() => {
    const pageEl = pageRef.current
    if (!pageEl) return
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
      const fragment = document.createDocumentFragment()

      el.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = (node.textContent ?? '').replace(/\s+/g, ' ')
          for (const ch of text) {
            const span = document.createElement('span')
            span.textContent = ch === ' ' ? '\u00A0' : ch
            span.setAttribute('aria-hidden', 'true')
            span.style.display = 'inline-block'
            span.style.opacity = '0'
            fragment.appendChild(span)
            chars.push(span)
          }
        } else {
          fragment.appendChild(node.cloneNode(true))
        }
      })

      el.replaceChildren(fragment)
      return chars
    }

    const ctx = gsap.context(() => {
      // 0. KV Hero Entrance (keep heroImgRef floating animation untouched)
      const heroSection = pageEl.querySelector<HTMLElement>(
        '.fitcalc-hero-section',
      )
      if (heroSection) {
        const heroTitle = heroSection.querySelector('.fitcalc-hero__title')
        const heroSubtitle = heroSection.querySelector('.fitcalc-hero__subtitle')
        const heroActions = heroSection.querySelector('.fitcalc-hero__actions')
        const toolIcons = heroSection.querySelectorAll(
          '.fitcalc-hero__tool-icon',
        )
        const heroCols = heroSection.querySelectorAll(
          '.fitcalc-hero__col, .fitcalc-hero__overview',
        )
        const heroVisual = heroSection.querySelector('.fitcalc-hero__visual')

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

      // 1. Brand Story
      const storySection = pageEl.querySelector<HTMLElement>('.fitcalc-story')
      if (storySection) {
        const heading = storySection.querySelector('.fitcalc-story__heading')
        const stanzas = storySection.querySelectorAll('.fitcalc-story__stanza')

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
                start: 'top 58%',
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
                trigger: '.fitcalc-story__body',
                start: 'top 60%',
                once: true,
              },
            },
          )
        }
      }

      // 2. Service (keep .fitcalc-service__img floating animation untouched)
      const serviceSection = pageEl.querySelector<HTMLElement>(
        '.fitcalc-service',
      )
      if (serviceSection) {
        const headerEls = serviceSection.querySelectorAll(
          '.fitcalc-service__heading, .fitcalc-service__desc',
        )
        const cards = serviceSection.querySelectorAll('.fitcalc-service__card')

        if (headerEls.length > 0) {
          gsap.fromTo(
            headerEls,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: serviceSection,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }

        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 44, scale: 0.92, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              stagger: 0.14,
              delay: 0.1,
              ease: 'back.out(1.3)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.fitcalc-service__stack',
                start: 'top 60%',
                once: true,
              },
            },
          )
        }
      }

      // 2.2. Weight Change Analyzer (Service sub-section)
      const analyzerSection = pageEl.querySelector<HTMLElement>(
        '.fitcalc-service__analyzer',
      )
      if (analyzerSection) {
        const media = analyzerSection.querySelector(
          '.fitcalc-service__analyzer-media',
        )
        const copyParas = analyzerSection.querySelectorAll(
          '.fitcalc-service__analyzer-copy p',
        )

        if (media) {
          gsap.fromTo(
            media,
            { x: -36, scale: 0.94, opacity: 0 },
            {
              x: 0,
              scale: 1,
              opacity: 1,
              duration: 0.88,
              ease: 'power3.out',
              clearProps: 'opacity,scale',
              scrollTrigger: {
                trigger: analyzerSection,
                start: 'top 60%',
                once: true,
              },
              onComplete: () => {
                gsap.to(media, {
                  y: -9,
                  duration: 3.2,
                  repeat: -1,
                  yoyo: true,
                  ease: 'sine.inOut',
                })
              },
            },
          )
        }

        if (copyParas.length > 0) {
          gsap.fromTo(
            copyParas,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.12,
              delay: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: analyzerSection,
                start: 'top 60%',
                once: true,
              },
            },
          )
        }
      }

      // 2.5. Data (Coupang Partners API) Section
      const coupangSection = pageEl.querySelector<HTMLElement>(
        '.fitcalc-coupang',
      )
      if (coupangSection) {
        const heading = coupangSection.querySelector('.fitcalc-coupang__heading')
        const media = coupangSection.querySelector('.fitcalc-coupang__media')
        const copyParas = coupangSection.querySelectorAll(
          '.fitcalc-coupang__copy p',
        )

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
                trigger: coupangSection,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }

        if (media) {
          gsap.fromTo(
            media,
            { y: 36, scale: 0.94, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.88,
              ease: 'power3.out',
              clearProps: 'opacity,scale',
              scrollTrigger: {
                trigger: coupangSection,
                start: 'top 60%',
                once: true,
              },
              onComplete: () => {
                gsap.to(media, {
                  y: -9,
                  duration: 3.2,
                  repeat: -1,
                  yoyo: true,
                  ease: 'sine.inOut',
                })
              },
            },
          )
        }

        if (copyParas.length > 0) {
          gsap.fromTo(
            copyParas,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.12,
              delay: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: coupangSection,
                start: 'top 60%',
                once: true,
              },
            },
          )
        }
        const formulaLead = coupangSection.querySelector('.fitcalc-formula__lead')
        const formulaCards = coupangSection.querySelectorAll(
          '.fitcalc-formula__card',
        )

        if (formulaLead) {
          gsap.fromTo(
            formulaLead,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.fitcalc-formula',
                start: 'top 60%',
                once: true,
              },
            },
          )
        }

        if (formulaCards.length > 0) {
          gsap.fromTo(
            formulaCards,
            { x: 28, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.1,
              delay: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.fitcalc-formula__list',
                start: 'top 60%',
                once: true,
              },
            },
          )
        }
      }

      // 3. Detail Mockup & Bottom Actions
      const detailSection = pageEl.querySelector<HTMLElement>('.fitcalc-detail')
      if (detailSection) {
        const desc = detailSection.querySelector('.fitcalc-detail__desc')
        const mockupImg = detailSection.querySelector(
          '.fitcalc-detail__mockup-img',
        )
        const bottomActions = detailSection.querySelector(
          '.fitcalc-bottom-actions',
        )

        if (desc) {
          const chars = splitTextIntoChars(desc)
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
                  trigger: detailSection,
                  start: 'top 60%',
                  once: true,
                },
              },
            )
          }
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
                trigger: '.fitcalc-detail-mockup',
                start: 'top 60%',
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
      restorers.forEach((restore) => restore())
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

  useEffect(() => {
    const stackEl = serviceStackRef.current
    if (!stackEl) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cardImgs = Array.from(
      stackEl.querySelectorAll<HTMLImageElement>('.fitcalc-service__img'),
    )
    if (cardImgs.length === 0) return

    const ctx = gsap.context(() => {
      cardImgs.forEach((img, index) => {
        const cfg =
          SERVICE_FLOAT_CONFIGS[index % SERVICE_FLOAT_CONFIGS.length]
        gsap.to(img, {
          y: cfg.y,
          x: cfg.x,
          rotation: cfg.rotation,
          duration: cfg.duration,
          delay: cfg.delay,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })
    }, stackEl)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <div ref={pageRef} className="fitcalc-page">
      <section
        className="fitcalc-hero-section"
        aria-label="FITCALC"
        data-header-theme="mint"
      >
        <div className="fitcalc-page__topbar" aria-hidden="true" />

        <div className="fitcalc-hero">
          <div className="fitcalc-hero__info">
            <div className="fitcalc-hero__header">
              <h1 className="fitcalc-hero__title">FITCALC</h1>
              <p className="fitcalc-hero__subtitle">건강 지표 계산기</p>
              <div
                ref={heroActionsRef}
                className="fitcalc-hero__actions"
                aria-label="FITCALC links"
              >
                <FitcalcWebButton />
              </div>
            </div>

            <div className="fitcalc-hero__footer">
              <div className="fitcalc-hero__tools" aria-label="사용 툴">
                {FITCALC_TOOLS.map((tool) => (
                  <img
                    key={tool.src}
                    src={tool.src}
                    alt={tool.alt}
                    className="fitcalc-hero__tool-icon"
                    draggable={false}
                  />
                ))}
              </div>

              <div className="fitcalc-hero__bottom">
                <div className="fitcalc-hero__col fitcalc-hero__col--date">
                  <div className="fitcalc-hero__date-group">
                    <h2 className="fitcalc-hero__label">DATE</h2>
                    <p className="fitcalc-hero__meta">2026.11</p>
                  </div>
                </div>

                <div className="fitcalc-hero__overview">
                  <h2 className="fitcalc-hero__label">OVERVIEW</h2>
                  <p className="fitcalc-hero__overview-text">
                    복잡한 건강 계산을 간편하게 해결해 주는
                    <br />
                    올인원 건강 지표 계산기 웹서비스입니다.
                  </p>
                  <p className="fitcalc-hero__overview-text">
                    10종의 맞춤형 계산기와 직관적인 데이터 시각화를 통해
                    <br />
                    누구나 쉽게 일상 속 건강을 관리할 수 있도록 설계했습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="fitcalc-hero__visual">
            <img
              ref={heroImgRef}
              src="/images/fitcalc-kv.png"
              alt="FITCALC 데일리 스냅샷 UI 미리보기"
              className="fitcalc-hero__img"
              draggable={false}
            />
          </div>
        </div>
      </section>

      <section
        className="fitcalc-story"
        aria-label="Brand Story"
        data-header-theme="mint"
      >
        <div className="fitcalc-story__inner">
          <div className="fitcalc-story__content">
            <h2 className="fitcalc-story__heading">BRAND STORY</h2>

            <div className="fitcalc-story__body">
              <p className="fitcalc-story__stanza">
                FITCALC는{' '}
                <strong>
                  복잡한 건강·영양 계산을
                  <br />
                  누구나 쉽게 확인하는 웹 서비스
                </strong>
                입니다.
              </p>
              <p className="fitcalc-story__stanza">
                BMI, 기초대사량(BMR), 하루 권장 칼로리(TDEE)를
                <br />
                몇 번의 입력만으로 직관적인 숫자와 그래프로 보여줍니다.
              </p>
              <p className="fitcalc-story__stanza">
                불필요한 정보는 덜어내고 꼭 필요한 결과와 가이드만 깔끔하게 담아,
                <br />
                건강한 하루의 시작을 돕습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="fitcalc-service"
        aria-label="SERVICE"
        data-header-theme="mint"
      >
        <div className="fitcalc-service__inner">
          <div className="fitcalc-service__header">
            <h2 className="fitcalc-service__heading">SERVICE</h2>
            <p className="fitcalc-service__desc">
              복잡한 과정 없이 몇 가지 정보만 입력하면
              <br />
              필요한 건강 수치를 빠르게 확인할 수 있으며,
              <br />
              <strong>계산 결과를 숫자와 그래프로 직관적으로 제공</strong>해
              <br />
              누구나 쉽게 이해하고 건강한 생활 습관을 계획하는 데 참고할 수 있습니다.
            </p>
          </div>

          <div ref={serviceStackRef} className="fitcalc-service__stack">
            {FITCALC_SERVICE_CARDS.map((card) => (
              <div
                key={card.src}
                className={`fitcalc-service__card ${card.cardClass}`}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  className="fitcalc-service__img"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="fitcalc-service__analyzer">
          <div className="fitcalc-service__analyzer-media">
            <img
              src="/images/fitcalc-carculator-img.jpg"
              alt="FITCALC 체중변화 분석기 화면"
              className="fitcalc-service__analyzer-img"
              draggable={false}
            />
          </div>

          <div className="fitcalc-service__analyzer-copy">
            <p>
              <strong>체중변화 분석기</strong>는 단발성 수치 계산에 그치는 다른
              계산기들과 달리,
              <br />
              사용자의{' '}
              <strong>체중 변화를 꾸준히 분석하고 기록·관리할 수 있는 기능</strong>
              에 초점을 맞췄습니다.
            </p>
            <p>
              날짜별 체중 흐름을 한눈에 파악하며 목표 대비 변화 추이를
              지속적으로 추적할 수 있어,
              <br />
              체계적인 건강 관리와 동기 부여에 실질적인 도움을 줍니다.
            </p>
          </div>
        </div>
      </section>

      <section
        className="fitcalc-coupang"
        aria-label="FITCALC Coupang Partners API"
        data-header-theme="mint"
      >
        <div className="fitcalc-coupang__inner">
          <h2 className="fitcalc-coupang__heading">Data</h2>

          <div className="fitcalc-coupang__media">
            <img
              src="/images/fitcalc-coupang.jpg"
              alt="FITCALC 쿠팡 파트너스 API 연동 상품 화면"
              className="fitcalc-coupang__img"
              draggable={false}
            />
          </div>

          <div className="fitcalc-coupang__copy">
            <p>
              <strong>쿠팡 파트너스 API를 생성·연동</strong>하여 추천 상품
              정보를 실시간으로 불러오고,
              <br />
              연동된 쿠팡 상품을 구매하면{' '}
              <strong>일정 비율의 리워드를 적립받는 수익 구조</strong>를
              구축했습니다.
            </p>
          </div>

          <div className="fitcalc-formula">
            <div className="fitcalc-formula__lead">
              <span className="fitcalc-formula__badge">
                Mifflin-St Jeor Formula
              </span>
              <p className="fitcalc-formula__desc">
                기초대사량 산출에 널리 활용되는{' '}
                <strong>Mifflin-St Jeor 공식</strong>을 기반으로 신체 조건과
                활동량을 반영해 일상적인 건강 관리에 필요한 4가지 핵심 지표를
                계산할 수 있도록 구성했습니다.
              </p>
            </div>

            <div className="fitcalc-formula__list">
              {FITCALC_FORMULA_CARDS.map((item) => (
                <article key={item.num} className="fitcalc-formula__card">
                  <span className="fitcalc-formula__num">{item.num}</span>
                  <div className="fitcalc-formula__content">
                    <h3 className="fitcalc-formula__title">{item.title}</h3>
                    <p className="fitcalc-formula__text">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="fitcalc-detail"
        aria-label="FITCALC prototype overview"
        data-header-theme="mint"
      >
        <div className="fitcalc-detail__inner">
          <p className="fitcalc-detail__desc">
            주제 선정과 서비스 방향성 기획을 바탕으로, AI 도구를 활용해 UI
            디자인 및 프론트엔드 코드를 생성하고,
            <br />
            직접 검수·수정 및 배포까지 완료한 프로토타입 프로젝트입니다.
          </p>

          <div className="fitcalc-detail-mockup">
            <img
              src="/images/fitcalc-ios.png"
              alt="FITCALC 웹 및 모바일 반응형 목업"
              className="fitcalc-detail__mockup-img"
              draggable={false}
            />
          </div>

          <div
            ref={bottomActionsRef}
            className="fitcalc-bottom-actions"
            aria-label="FITCALC bottom links"
          >
            <FitcalcWebButton />
          </div>
        </div>
      </section>
    </div>
  )
}
