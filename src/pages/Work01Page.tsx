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

// TODO: 준비중 안내 해제 시 false로 변경하세요.
const IS_MELLOWAY_COMING_SOON = true

export function Work01Page({ onBack: _onBack }: Work01PageProps) {
  void _onBack
  const heroActionsRef = useRef<HTMLDivElement>(null)
  const visualImgRef = useRef<HTMLImageElement>(null)
  const visualShadowRef = useRef<HTMLDivElement>(null)

  useMagneticButtons(heroActionsRef)

  useEffect(() => {
    const imgEl = visualImgRef.current
    const shadowEl = visualShadowRef.current
    if (!imgEl) return

    const ctx = gsap.context(() => {
      gsap.from(imgEl, {
        x: 42,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        clearProps: 'opacity',
      })

      gsap.to(imgEl, {
        x: -28,
        y: -5,
        rotation: -0.8,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.9,
      })

      if (shadowEl) {
        gsap.from(shadowEl, {
          x: 42,
          opacity: 0,
          duration: 1.0,
          ease: 'power3.out',
          clearProps: 'opacity',
        })

        gsap.to(shadowEl, {
          x: -28,
          scaleX: 0.94,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.9,
        })
      }
    }, imgEl)

    return () => {
      ctx.revert()
    }
  }, [])

  if (IS_MELLOWAY_COMING_SOON) {
    return (
      <div className="work01-page">
        <section
          className="work01-coming-soon"
          aria-label="MELLOWAY 준비중"
          data-header-theme="light"
        >
          <div className="work01-coming-soon__inner">
            <h1 className="work01-coming-soon__title">MELLOWAY</h1>
            <p className="work01-coming-soon__message">
              현재 페이지 준비중입니다.
            </p>
          </div>
        </section>
      </div>
    )
  }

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

            <div className="work01-hero__visual">
              <img
                ref={visualImgRef}
                src="/images/Urban-Escape-img.png"
                alt="MELLOWAY Urban Escape"
                className="work01-hero__img"
                draggable={false}
              />
              <div
                ref={visualShadowRef}
                className="work01-hero__shadow"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
