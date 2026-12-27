import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import { useWorkScrollAnimations } from '../hooks/useWorkScrollAnimations'
import './PetCarePage.css'

interface PetCarePageProps {
  onBack: () => void
}

const PETCARE_SITE_URL = 'https://vibe-web-front-gamma.vercel.app/'

const PETCARE_TOOLS = [
  { src: '/icon/antigravity.svg', alt: 'Antigravity' },
  { src: '/icon/vs-code.svg', alt: 'VS Code' },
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

  useWorkScrollAnimations(pageRef)
  useMagneticButtons(heroActionsRef)
  useMagneticButtons(bottomActionsRef)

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
              <p className="petcare-hero__subtitle">Lorem ipsum dolor sit amet</p>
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
                        fill="#111111"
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
        className="petcare-detail"
        aria-label="PetCare+ prototype overview"
        data-header-theme="slate-blue"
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
