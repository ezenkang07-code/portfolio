import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Work04Page.css'

interface Work04PageProps {
  onBack: () => void
}

const BRAND_VALUES = ['IN-HOUSE CRAFT', 'DAILY RITUAL', 'HONEST STANDARD']

export function Work04Page({ onBack }: Work04PageProps) {
  const heroImgRef = useRef<HTMLImageElement>(null)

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
    <div className="work04-page">
      <section className="work04-hero-section" aria-label="work 04">
        <div className="work04-page__topbar">
          <button type="button" className="work04-page__back" onClick={onBack}>
            ← Back
          </button>
        </div>

        <div className="work04-hero">
          <div className="work04-hero__info">
            <div className="work04-hero__header">
              <h1 className="work04-hero__title">RITU</h1>
              <p className="work04-hero__subtitle">
                매일의 건강한
                <br />
                아침 루틴을 설계하는 브랜드
                <br />
                리추(RITU)
              </p>
              <span className="work04-hero__rule" aria-hidden="true" />
              <p className="work04-hero__meta">2026.12</p>
            </div>

            <div className="work04-hero__overview">
              <h2 className="work04-hero__overview-title">OVERVIEW</h2>
              <p className="work04-hero__overview-text">
                리추(RITU)는 바쁜 일상 속에서도 꾸준히 이어갈 수 있는 건강한
                아침 습관을 제안하는 데일리 헬스케어 브랜드입니다.
              </p>
              <p className="work04-hero__overview-text">
                과장된 수식어 대신 탄탄한 제조 기준과 정돈된 정보 구조를 통해,
                소비자에게 믿고 선택할 수 있는 브랜드의 진정성과 직관적인
                신뢰감이 전달되도록 구성했습니다.
              </p>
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
                    RITU(리추)는 매일의 습관을 뜻하는 ‘Ritual(리추얼)’에서
                    탄생한 이름입니다.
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
                <div className="work04-brand-block">
                  <h3 className="work04-brand-block__label">Logo</h3>
                  <div className="work04-logo-slot">
                    <img
                      src="/icon/RITU.svg"
                      alt="RITU Logo"
                      className="work04-logo__img"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
