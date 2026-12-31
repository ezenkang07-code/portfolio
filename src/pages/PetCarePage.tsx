import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import './PetCarePage.css'

gsap.registerPlugin(ScrollTrigger)

interface PetCarePageProps {
  onBack: () => void
}

const PETCARE_SITE_URL = 'https://vibe-web-front-gamma.vercel.app/'

const PETCARE_TOOLS = [
  { src: '/icon/antigravity.svg', alt: 'Antigravity' },
  { src: '/icon/vs-code.svg', alt: 'VS Code' },
  { src: '/icon/chat-gpt.svg', alt: 'ChatGPT' },
  { src: '/icon/gemini.svg', alt: 'Gemini' },
]

// Paths extracted from /public/icon/petcare-kv.svg
const PAW_LEFT_PATH =
  'M162.702 770.359C154.107 732.426 172.972 691.209 211.099 682.57C249.227 673.931 284.015 702.993 292.609 740.926C301.204 778.859 282.34 820.077 244.212 828.715C206.084 837.354 171.297 808.292 162.702 770.359ZM83.3497 796.875C45.2219 805.513 26.3578 846.731 34.9524 884.664C43.5471 922.597 78.3347 951.659 116.463 943.02C154.59 934.382 173.454 893.164 164.86 855.231C156.265 817.298 121.477 788.236 83.3497 796.875ZM489.628 781.647C481.033 743.714 499.897 702.496 538.025 693.857C576.153 685.218 610.941 714.28 619.535 752.213C628.13 790.146 609.266 831.364 571.138 840.003C533.01 848.641 498.223 819.58 489.628 781.647ZM325.086 733.567C316.492 695.634 335.356 654.416 373.483 645.778C411.611 637.139 446.399 666.201 454.994 704.134C463.588 742.067 444.724 783.285 406.596 791.923C368.469 800.562 333.681 771.5 325.086 733.567ZM185.731 1098.05C174.022 1046.37 183.322 992.15 211.586 947.327C239.849 902.504 284.762 870.744 336.442 859.035C388.122 847.325 442.337 856.625 487.161 884.889C531.984 913.153 563.744 958.065 575.453 1009.75C582.709 1041.77 571.984 1070.39 552.749 1091.88C533.756 1113.09 506.236 1127.86 477.527 1134.36L327.808 1168.29C299.099 1174.79 267.9 1173.32 241.654 1162.37C214.999 1151.27 192.987 1130.07 185.731 1098.05Z'

const PAW_RIGHT_PATH =
  'M741.887 120.69C754.883 84.0313 792.847 59.2626 829.694 72.3258C866.541 85.3889 880.427 128.54 867.43 165.198C854.434 201.857 816.47 226.626 779.623 213.563C742.776 200.499 728.89 157.349 741.887 120.69ZM660.64 100.719C623.793 87.6559 585.828 112.425 572.832 149.083C559.836 185.742 573.721 228.893 610.568 241.956C647.415 255.019 685.38 230.25 698.376 193.592C711.372 156.933 697.487 113.782 660.64 100.719ZM1012.24 304.862C1025.23 268.203 1063.2 243.434 1100.04 256.498C1136.89 269.561 1150.78 312.711 1137.78 349.37C1124.78 386.029 1086.82 410.798 1049.97 397.734C1013.12 384.671 999.239 341.521 1012.24 304.862ZM898.816 176.325C911.813 139.667 949.777 114.898 986.624 127.961C1023.47 141.024 1037.36 184.175 1024.36 220.834C1011.36 257.492 973.4 282.261 936.553 269.198C899.705 256.135 885.82 212.984 898.816 176.325ZM586.319 410.013C604.025 360.068 640.847 319.203 688.683 296.408C736.52 273.612 791.453 270.753 841.397 288.459C891.341 306.166 932.206 342.987 955.002 390.824C977.798 438.66 980.657 493.593 962.951 543.537C951.979 574.484 927.626 592.949 899.882 600.849C872.498 608.629 841.343 606.417 813.598 596.581L668.909 545.285C641.164 535.449 615.573 517.543 599.236 494.263C582.632 470.64 575.348 440.959 586.319 410.013Z'

interface PawStep {
  side: 'left' | 'right'
  left: string
  top: string
  rotate: number
}

const PAW_STEPS: PawStep[] = [
  { side: 'left', left: '12%', top: '80%', rotate: 34 },
  { side: 'right', left: '31%', top: '73%', rotate: -6 },
  { side: 'left', left: '25%', top: '57%', rotate: -8 },
  { side: 'right', left: '46%', top: '49%', rotate: -38 },
  { side: 'left', left: '34%', top: '34%', rotate: 6 },
  { side: 'right', left: '56%', top: '26%', rotate: 4 },
  { side: 'left', left: '57%', top: '11%', rotate: 38 },
  { side: 'right', left: '78%', top: '6%', rotate: 2 },
]

function PetCareWebButton() {
  return (
    <span data-magnetic-zone>
      <a
        href={PETCARE_SITE_URL || undefined}
        target="_blank"
        rel="noopener noreferrer"
        className="petcare-hero__action"
        aria-disabled={!PETCARE_SITE_URL}
        data-magnetic-btn
      >
        Web
        <svg
          className="petcare-hero__action-arrow"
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

export function PetCarePage({ onBack: _onBack }: PetCarePageProps) {
  void _onBack
  const pageRef = useRef<HTMLDivElement>(null)
  const pawTrailRef = useRef<HTMLDivElement>(null)
  const heroActionsRef = useRef<HTMLDivElement>(null)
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
      // 0. KV Hero Entrance (keep pawTrailRef step animation untouched)
      const heroSection = pageEl.querySelector<HTMLElement>(
        '.petcare-hero-section',
      )
      if (heroSection) {
        const heroTitle = heroSection.querySelector('.petcare-hero__title')
        const heroSubtitle = heroSection.querySelector('.petcare-hero__subtitle')
        const heroActions = heroSection.querySelector('.petcare-hero__actions')
        const toolIcons = heroSection.querySelectorAll(
          '.petcare-hero__tool-icon',
        )
        const heroCols = heroSection.querySelectorAll(
          '.petcare-hero__col, .petcare-hero__overview',
        )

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
      }

      // 1. Brand Story
      const storySection = pageEl.querySelector<HTMLElement>('.petcare-story')
      if (storySection) {
        const heading = storySection.querySelector('.petcare-story__heading')
        const stanzas = storySection.querySelectorAll('.petcare-story__stanza')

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
                trigger: '.petcare-story__body',
                start: 'top 60%',
                once: true,
              },
            },
          )
        }
      }

      // 2. Filter & Price Graph Service Section
      const filterSection = pageEl.querySelector<HTMLElement>(
        '.petcare-filter',
      )
      if (filterSection) {
        const heading = filterSection.querySelector('.petcare-filter__heading')
        const rows = filterSection.querySelectorAll('.petcare-filter__grid')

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
                trigger: filterSection,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }

        rows.forEach((row) => {
          const isReverse = row.classList.contains(
            'petcare-filter__grid--reverse',
          )
          const media = row.querySelector('.petcare-filter__media')
          const copyParas = row.querySelectorAll('.petcare-filter__copy p')

          if (media) {
            gsap.fromTo(
              media,
              {
                x: isReverse ? 36 : -36,
                scale: 0.94,
                opacity: 0,
              },
              {
                x: 0,
                scale: 1,
                opacity: 1,
                duration: 0.88,
                delay: 0.1,
                ease: 'power3.out',
                clearProps: 'opacity,scale',
                scrollTrigger: {
                  trigger: row,
                  start: 'top 60%',
                  once: true,
                },
                onComplete: () => {
                  if (window.innerWidth > 820) {
                    gsap.to(media, {
                      y: -9,
                      duration: isReverse ? 3.3 : 2.9,
                      repeat: -1,
                      yoyo: true,
                      ease: 'sine.inOut',
                    })
                  }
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
                delay: 0.16,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: row,
                  start: 'top 60%',
                  once: true,
                },
              },
            )
          }
        })
      }

      // 3. Coupang Partners & Pet Tour Sections
      const coupangSection = pageEl.querySelector<HTMLElement>(
        '.petcare-coupang',
      )
      if (coupangSection) {
        const heading = coupangSection.querySelector('.petcare-coupang__heading')
        const media = coupangSection.querySelector('.petcare-coupang__media')
        const copyParas = coupangSection.querySelectorAll(
          '.petcare-coupang__copy p',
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
      }

      const tourSection = pageEl.querySelector<HTMLElement>('.petcare-tour')
      if (tourSection) {
        const media = tourSection.querySelector('.petcare-filter__media')
        const copyParas = tourSection.querySelectorAll(
          '.petcare-filter__copy p',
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
              delay: 0.1,
              ease: 'power3.out',
              clearProps: 'opacity,scale',
              scrollTrigger: {
                trigger: tourSection,
                start: 'top 60%',
                once: true,
              },
              onComplete: () => {
                gsap.to(media, {
                  y: -9,
                  duration: 3.1,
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
              delay: 0.16,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: tourSection,
                start: 'top 60%',
                once: true,
              },
            },
          )
        }

        const openapiWrap = tourSection.querySelector('.petcare-tour__openapi')
        if (openapiWrap) {
          gsap.fromTo(
            openapiWrap,
            { y: 28, scale: 0.94, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              delay: 0.24,
              ease: 'power3.out',
              clearProps: 'opacity,scale',
              scrollTrigger: {
                trigger: tourSection,
                start: 'top 60%',
                once: true,
              },
              onComplete: () => {
                gsap.to(openapiWrap, {
                  y: -7,
                  duration: 3.3,
                  repeat: -1,
                  yoyo: true,
                  ease: 'sine.inOut',
                })
              },
            },
          )
        }
      }

      // 3.5. Vibe Coding Prompts Section
      const vibeSection = pageEl.querySelector<HTMLElement>('.petcare-vibe')
      if (vibeSection) {
        const copyParas = vibeSection.querySelectorAll('.petcare-vibe__copy p')
        const cards = vibeSection.querySelectorAll('.petcare-vibe__card')

        if (copyParas.length > 0) {
          gsap.fromTo(
            copyParas,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: vibeSection,
                start: 'top 60%',
                once: true,
              },
            },
          )
        }

        if (cards.length > 0) {
          cards.forEach((card, index) => {
            const floatEl = card.querySelector('.petcare-vibe__float')
            gsap.fromTo(
              card,
              { y: 34, scale: 0.94, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.85,
                delay: 0.1 + index * 0.12,
                ease: 'power3.out',
                clearProps: 'y,scale,opacity',
                scrollTrigger: {
                  trigger: vibeSection,
                  start: 'top 60%',
                  once: true,
                },
              },
            )

            if (floatEl) {
              gsap.to(floatEl, {
                y: index % 2 === 0 ? -11 : 11,
                duration: 2.6 + index * 0.35,
                delay: index * 0.25,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
              })
            }
          })
        }
      }

      // 4. Detail Mockup & Bottom Actions
      const detailSection = pageEl.querySelector<HTMLElement>('.petcare-detail')
      if (detailSection) {
        const desc = detailSection.querySelector('.petcare-detail__desc')
        const mockupImg = detailSection.querySelector(
          '.petcare-detail__mockup-img',
        )
        const bottomActions = detailSection.querySelector(
          '.petcare-bottom-actions',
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
                  start: 'top 85%',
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
                trigger: '.petcare-detail-mockup',
                start: 'top 90%',
                once: true,
              },
            },
          )
        }

        if (bottomActions) {
          gsap.fromTo(
            bottomActions,
            { y: 18 },
            {
              y: 0,
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: '.petcare-detail-mockup',
                start: 'top 92%',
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
    const trailEl = pawTrailRef.current
    if (!trailEl) return

    const stepEls = Array.from(
      trailEl.querySelectorAll<HTMLElement>('.petcare-paw-step'),
    )
    if (stepEls.length === 0) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stepEls.forEach((el) => {
        el.style.opacity = '0.88'
      })
      return
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 821px)', () => {
        const tl = gsap.timeline()

        stepEls.forEach((stepEl, index) => {
          const startTime = index * 0.32
          tl.fromTo(
            stepEl,
            { opacity: 0, scale: 0.72 },
            {
              opacity: 0.9,
              scale: 1,
              duration: 0.28,
              ease: 'back.out(1.7)',
            },
            startTime,
          )
        })
      })

      mm.add('(max-width: 820px)', () => {
        const topDownSteps = [...stepEls].reverse()
        topDownSteps.forEach((stepEl, i) => {
          const origIdx = stepEls.length - 1 - i
          gsap.set(stepEl, {
            opacity: 0,
            scale: 0.72,
            rotation: PAW_STEPS[origIdx].rotate + 180,
          })
        })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: trailEl,
            start: 'top 78%',
            once: true,
          },
        })

        topDownSteps.forEach((stepEl, index) => {
          tl.to(
            stepEl,
            {
              opacity: 0.9,
              scale: 1,
              duration: 0.28,
              ease: 'back.out(1.7)',
            },
            index * 0.24,
          )
        })
      })
    }, trailEl)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <div ref={pageRef} className="petcare-page">
      <section
        className="petcare-hero-section"
        aria-label="Pet Care +"
        data-header-theme="slate-blue"
      >
        <div className="petcare-page__topbar" aria-hidden="true" />

        <div className="petcare-hero">
          <div className="petcare-hero__info">
            <div className="petcare-hero__header">
              <h1 className="petcare-hero__title">
                PetCare
                <span className="petcare-hero__title-plus">+</span>
              </h1>
              <p className="petcare-hero__subtitle">반려동물 맞춤형 통합 큐레이션</p>
              <div
                ref={heroActionsRef}
                className="petcare-hero__actions"
                aria-label="PetCare+ links"
              >
                <PetCareWebButton />
              </div>
            </div>

            <div className="petcare-hero__footer">
              <div className="petcare-hero__tools" aria-label="사용 툴">
                {PETCARE_TOOLS.map((tool) => (
                  <img
                    key={tool.src}
                    src={tool.src}
                    alt={tool.alt}
                    className="petcare-hero__tool-icon"
                    draggable={false}
                  />
                ))}
              </div>

              <div className="petcare-hero__bottom">
                <div className="petcare-hero__col petcare-hero__col--date">
                  <div className="petcare-hero__date-group">
                    <h2 className="petcare-hero__label">DATE</h2>
                    <p className="petcare-hero__meta">2026.11</p>
                  </div>
                </div>

                <div className="petcare-hero__overview">
                  <h2 className="petcare-hero__label">OVERVIEW</h2>
                  <p className="petcare-hero__overview-text">
                    번거로운 최저가 검색과 여행지 탐색을 간편하게 해결해 주는
                    <br />
                    반려동물 맞춤형 통합 큐레이션 웹서비스입니다.
                  </p>
                  <p className="petcare-hero__overview-text">
                    실시간 가격 비교와 엄선된 동반 여행지 탭을 통해
                    <br />
                    누구나 편리하게 반려동물과의 일상을 계획할 수 있도록 설계했습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="petcare-hero__visual" aria-hidden="true">
            <div ref={pawTrailRef} className="petcare-paw-trail">
              {PAW_STEPS.map((step, index) => {
                const isLeft = step.side === 'left'
                return (
                  <div
                    key={`${step.side}-${index}`}
                    className="petcare-paw-step"
                    style={{
                      left: step.left,
                      top: step.top,
                      transform: `rotate(${step.rotate}deg)`,
                    }}
                  >
                    <svg
                      className="petcare-paw-step__svg"
                      viewBox={isLeft ? '25 635 605 550' : '565 60 585 555'}
                      fill="none"
                    >
                      <path
                        d={isLeft ? PAW_LEFT_PATH : PAW_RIGHT_PATH}
                        fill="#f8fafc"
                      />
                    </svg>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        className="petcare-story"
        aria-label="Brand Story"
        data-header-theme="slate-blue"
      >
        <div className="petcare-story__inner">
          <div className="petcare-story__content">
            <h2 className="petcare-story__heading">BRAND STORY</h2>

            <div className="petcare-story__body">
              <p className="petcare-story__stanza">
                반려동물을 위한 가장 좋은 선택과 즐거운 추억을
                <br />
                고민하는 보호자의 마음에서 출발했습니다.
              </p>
              <p className="petcare-story__stanza">
                여기저기 흩어진 최저가 정보와 동반 여행지 코스를 깔끔하게 정리해,
                <br />
                번거로운 검색 대신 온전한 교감에 집중할 수 있게 합니다.
              </p>
              <p className="petcare-story__stanza">
                일상의 알뜰한 케어부터 주말의 특별한 나들이까지,
                <br />
                반려동물과의 모든 순간이 편안하도록 돕습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="petcare-filter"
        aria-label="PetCare+ Filter Search"
        data-header-theme="charcoal"
      >
        <div className="petcare-filter__inner">
          <h2 className="petcare-filter__heading">SERVICE</h2>

          <div className="petcare-filter__rows">
            <div className="petcare-filter__grid">
              <div className="petcare-filter__media petcare-filter__media--zoom">
                <div className="petcare-filter__zoom-wrap">
                  <img
                    src="/images/petcare-img01.jpg"
                    alt="PetCare+ 품종 및 연령 상세 조건 필터 검색 화면"
                    className="petcare-filter__img"
                    draggable={false}
                  />
                  <svg
                    className="petcare-filter__zoom-svg"
                    viewBox="0 0 600 340"
                    fill="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <clipPath id="petcare-filter-zoom-clip">
                        <circle cx="340" cy="218" r="118" />
                      </clipPath>
                    </defs>

                    <circle
                      cx="108"
                      cy="134"
                      r="46"
                      className="petcare-filter__zoom-dashed"
                    />
                    <line
                      x1="146"
                      y1="154"
                      x2="226"
                      y2="184"
                      className="petcare-filter__zoom-dashed"
                    />

                    <circle cx="340" cy="218" r="118" fill="#ffffff" />
                    <g clipPath="url(#petcare-filter-zoom-clip)">
                      <image
                        href="/images/petcare-img01.jpg"
                        x="150"
                        y="-88"
                        width="1440"
                        height="422"
                        preserveAspectRatio="xMidYMid slice"
                      />
                    </g>
                    <circle
                      cx="340"
                      cy="218"
                      r="118"
                      className="petcare-filter__zoom-dashed"
                    />
                  </svg>
                </div>
              </div>

              <div className="petcare-filter__copy">
                <p>
                  반려동물의 품종과 연령, 크기 등{' '}
                  <strong>상세 조건을 직관적인 필터로 세분화</strong>하여
                  <br />
                  원하는 상품과 정보를 빠르고 정확하게 검색할 수 있도록
                  설계했습니다.
                </p>
                <p>
                  복잡한 목록을 일일이 탐색하지 않아도, 우리 아이의 특성에 꼭
                  맞는
                  <br />
                  <strong>맞춤형 큐레이션 결과를 한눈에 확인</strong>할 수
                  있습니다.
                </p>
              </div>
            </div>

            <div className="petcare-filter__grid petcare-filter__grid--reverse">
              <div className="petcare-filter__copy">
                <p>
                  최근 2주간의{' '}
                  <strong>
                    최저가 가격 변동 추이를 직관적인 그래프로 시각화
                  </strong>
                  하여
                  <br />
                  번거로운 비교 없이 한눈에 가격 흐름을 파악할 수 있도록
                  구성했습니다.
                </p>
                <p>
                  일자별 최저가 변화를 손쉽게 확인하고, 가장 합리적인 시점에
                  <br />
                  반려동물 용품을 스마트하게 구매할 수 있습니다.
                </p>
              </div>

              <div className="petcare-filter__media">
                <img
                  src="/images/petcare-img02.jpg"
                  alt="PetCare+ 최근 2주간 최저가 가격 비교 그래프 화면"
                  className="petcare-filter__img"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="petcare-coupang"
        aria-label="PetCare+ Coupang Partners API"
        data-header-theme="charcoal"
      >
        <div className="petcare-coupang__inner">
          <h2 className="petcare-coupang__heading">Data</h2>

          <div className="petcare-coupang__media">
            <img
              src="/images/petcare-coupang.jpg"
              alt="PetCare+ 쿠팡 파트너스 API 연동 상품 화면"
              className="petcare-filter__img petcare-coupang__img"
              draggable={false}
            />
          </div>

          <div className="petcare-coupang__copy">
            <p>
              <strong>쿠팡 파트너스 API를 생성·연동</strong>하여 추천 상품
              정보를 실시간으로 불러오고,
              <br />
              연동된 쿠팡 상품을 구매하면{' '}
              <strong>일정 비율의 리워드를 적립받는 수익 구조</strong>를
              구축했습니다.
            </p>
          </div>
        </div>
      </section>

      <section
        className="petcare-tour"
        aria-label="PetCare+ Pet-Friendly Travel"
        data-header-theme="charcoal"
      >
        <div className="petcare-tour__inner">
          <div className="petcare-filter__grid">
            <div className="petcare-filter__media">
              <img
                src="/images/petcare-tour.jpg"
                alt="PetCare+ 한국관광공사 데이터 기반 반려동물 동반여행지 탭 화면"
                className="petcare-filter__img"
                draggable={false}
              />
            </div>

            <div className="petcare-tour__right">
              <div className="petcare-filter__copy">
                <p>
                  <strong>한국관광콘텐츠랩의 오픈 API를 활용</strong>하여 전국
                  각지의 반려동물 동반 가능 시설과
                  <br />
                  상세한 이용 정보를 담은 <strong>동반여행지 탭을 구성</strong>
                  했습니다.
                </p>
                <p>
                  사계절 내내 반려동물과 함께 방문할 수 있는 숙소·카페·명소를
                  <br />
                  쉽고 빠르게 탐색하며 편리하게 여행을 계획할 수 있습니다.
                </p>
              </div>

              <div className="petcare-tour__openapi">
                <img
                  src="/images/petcare-openapi.jpg"
                  alt="PetCare+ 한국관광콘텐츠랩 오픈 API 연동 화면"
                  className="petcare-filter__img petcare-tour__openapi-img"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="petcare-vibe"
        aria-label="PetCare+ Vibe Coding Prompts"
        data-header-theme="charcoal"
      >
        <div className="petcare-vibe__inner">
          <div className="petcare-vibe__stage">
            <div className="petcare-vibe__left">
              <div className="petcare-vibe__card petcare-vibe__card--1">
                <div className="petcare-vibe__float">
                  <div className="petcare-vibe__prompt">
                    <div className="petcare-vibe__prompt-body">
                      <p>
                        방문자 수, 구글 애널리틱스, 네이버 애널리틱스 같은 기능이
                        필요합니다.
                        <br />
                        PC /mobail, 기종, 아이피, 중복아이피면 횟수는 1개로
                        취급, 어떤 경로를 통해서 접속했는지가 필요합니다.
                        <br />
                        관리자 페이지에 해당 기능을 추가해주세요.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="petcare-vibe__copy">
              <p>
                기획부터 기능 구현까지{' '}
                <strong>바이브 코딩(Vibe Coding)</strong>을 활용하여,
                <br />
                필요한 기능과 동작 방식을 직접 프롬프트로 구체화하며 사이트를
                완성했습니다.
              </p>
              <p>
                방문자 통계·트래킹, 쿠팡 파트너스 상품 연동, SEO 메타 태그 관리
                등
                <br />
                실제 서비스 운영에 필요한 기능들을 단계별 프롬프트로 설계하고
                테스트하며 구현했습니다.
              </p>
            </div>

            <div className="petcare-vibe__right">
              <div className="petcare-vibe__card petcare-vibe__card--2">
                <div className="petcare-vibe__float">
                  <div className="petcare-vibe__prompt">
                    <div className="petcare-vibe__prompt-body">
                      <p>
                        1. head 영역 관리
                        <br />- 메타 태그(구글, 네이버, 사이트 등록 한 규칙)등이
                        있어요.
                      </p>
                      <p>
                        2. body 영역 관리
                        <br />- 코드 수정, 구글 네이버 서치콘솔 등록
                      </p>
                      <p>
                        위의 기능을 추가하고 작동이 되고있는지 직접 테스트까지
                        하고 기능을 만들어줬으면 좋겠어.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="petcare-vibe__card petcare-vibe__card--3">
                <div className="petcare-vibe__float">
                  <div className="petcare-vibe__prompt">
                    <div className="petcare-vibe__prompt-body">
                      <p className="petcare-vibe__code">
                        &lt;iframe
                        <br />
                        src=&quot;
                        <span className="petcare-vibe__code-url">
                          https://coupa.ng/example123
                        </span>
                        &quot; width=&quot;120&quot;
                        <br />
                        height=&quot;240&quot; frameborder=&quot;0&quot;
                        <br />
                        scrolling=&quot;no&quot;
                        <br />
                        referrerpolicy=&quot;unsafe-url&quot;&gt;
                        <br />
                        &lt;/iframe&gt;
                      </p>
                      <p>
                        현재 이렇게 쿠팡에서 상품 정보를 받아오고 있어. 상품을
                        추가할 때에는 해당 방식으로 변경을 해줬으면 좋겠어.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="petcare-detail"
        aria-label="PetCare+ prototype overview"
        data-header-theme="charcoal"
      >
        <div className="petcare-detail__inner">
          <p className="petcare-detail__desc">
            주제 선정과 서비스 방향성 기획을 바탕으로, AI 도구를 활용해 UI
            디자인 및 프론트엔드 코드를 생성하고,
            <br />
            직접 검수·수정 및 배포까지 완료한 프로토타입 프로젝트입니다.
          </p>

          <div className="petcare-detail-mockup">
            <img
              src="/images/petcare-ios.png"
              alt="PetCare+ 웹 및 모바일 반응형 목업"
              className="petcare-detail__mockup-img"
              draggable={false}
            />
          </div>

          <div
            ref={bottomActionsRef}
            className="petcare-bottom-actions"
            aria-label="PetCare+ bottom links"
          >
            <PetCareWebButton />
          </div>
        </div>
      </section>
    </div>
  )
}
