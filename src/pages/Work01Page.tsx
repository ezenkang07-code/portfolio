import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import './Work01Page.css'

interface Work01PageProps {
  onBack: () => void
}

const MELLOWAY_SITE_URL = ''
const MELLOWAY_DESIGN_URL = ''
const MELLOWAY_PLAN_URL = ''

const HERO_VANS = [
  { src: '/images/Grand-Cruiser-side.png', alt: 'MELLOWAY Grand Cruiser' },
  { src: '/images/Retro-Home-side.png', alt: 'MELLOWAY Retro Home' },
  { src: '/images/Adventure-Van-side.png', alt: 'MELLOWAY Adventure Van' },
  { src: '/images/Urban-Escape-img.png', alt: 'MELLOWAY Urban Escape' },
]

export function Work01Page({ onBack: _onBack }: Work01PageProps) {
  void _onBack
  const heroActionsRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)

  useMagneticButtons(heroActionsRef)

  useEffect(() => {
    const visualEl = visualRef.current
    if (!visualEl) return

    const vans = Array.from(
      visualEl.querySelectorAll<HTMLElement>('.work01-hero__img'),
    )
    const offsets = [
      { y: -14, x: 6, rotation: 2.2, duration: 2.4 },
      { y: 12, x: -6, rotation: -2, duration: 2.7 },
      { y: -12, x: -5, rotation: 1.8, duration: 2.5 },
      { y: 14, x: 6, rotation: -2.2, duration: 2.8 },
    ]

    const ctx = gsap.context(() => {
      vans.forEach((van, index) => {
        const config = offsets[index % offsets.length]
        gsap.to(van, {
          y: config.y,
          x: config.x,
          rotation: config.rotation,
          duration: config.duration,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })
    }, visualEl)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <div className="work01-page">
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
                    { label: 'Design', url: MELLOWAY_DESIGN_URL },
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

              <div className="work01-hero__bottom">
                <div className="work01-hero__col work01-hero__col--date">
                  <div className="work01-hero__date-group">
                    <h2 className="work01-hero__label">DATE</h2>
                    <p className="work01-hero__meta">2026.11 - 2026.12</p>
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

            <div ref={visualRef} className="work01-hero__visual">
              {HERO_VANS.map((van) => (
                <div key={van.src} className="work01-hero__van">
                  <img
                    src={van.src}
                    alt={van.alt}
                    className="work01-hero__img"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
