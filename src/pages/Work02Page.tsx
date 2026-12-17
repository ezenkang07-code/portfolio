import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Work02Page.css'

interface Work02PageProps {
  onBack: () => void
}

const BRAND_VALUES = [
  'Sacred Solitude',
  'Organic Alignment',
  'Earthen Craft',
  'Mindful Nourishment',
]

const TEMENOS_LOGO_PATH =
  'M38.6992 107.1V5.09961C37.1992 5.09961 34.0992 5.39961 29.3992 5.99961L-0.000781059 9.7496V2.0996H87.5992V9.7496L58.1992 5.99961C53.4992 5.39961 50.3992 5.09961 48.8992 5.09961V107.1H38.6992ZM111.965 107.1V2.0996H157.715V9.44961L131.465 5.99961C126.865 5.39961 123.765 5.09961 122.165 5.09961V50.8496C123.465 50.8496 126.565 50.6996 131.465 50.3996L156.065 48.8996V55.7996L131.465 54.2996C126.565 53.9996 123.465 53.8496 122.165 53.8496V104.1C123.965 104.1 127.115 103.8 131.615 103.2L158.165 99.7496V107.1H111.965ZM288.452 2.0996V107.1H278.252V10.7996H277.352L241.052 80.3996H236.402L195.152 19.0496H194.252L197.552 107.1H187.352L191.102 -0.000397682H194.102L241.352 70.1996H242.252L277.652 2.0996H288.452ZM327.443 107.1V2.0996H373.193V9.44961L346.943 5.99961C342.343 5.39961 339.243 5.09961 337.643 5.09961V50.8496C338.943 50.8496 342.043 50.6996 346.943 50.3996L371.543 48.8996V55.7996L346.943 54.2996C342.043 53.9996 338.943 53.8496 337.643 53.8496V104.1C339.443 104.1 342.593 103.8 347.093 103.2L373.643 99.7496V107.1H327.443ZM402.83 107.1L406.58 -0.000397682H408.38L483.83 91.1996H484.73L481.43 2.0996H491.63L487.88 109.2H486.08L410.63 17.9996H409.73L413.03 107.1H402.83ZM520.92 54.5996C520.92 46.8996 522.27 39.7496 524.97 33.1496C527.77 26.4496 531.62 20.6496 536.52 15.7496C541.52 10.7496 547.32 6.8996 553.92 4.1996C560.62 1.3996 567.82 -0.000397682 575.52 -0.000397682C583.22 -0.000397682 590.37 1.3996 596.97 4.1996C603.67 6.8996 609.47 10.7496 614.37 15.7496C619.37 20.6496 623.22 26.4496 625.92 33.1496C628.72 39.7496 630.12 46.8996 630.12 54.5996C630.12 62.2996 628.72 69.4996 625.92 76.1996C623.22 82.7996 619.37 88.5996 614.37 93.5996C609.47 98.4996 603.67 102.35 596.97 105.15C590.37 107.85 583.22 109.2 575.52 109.2C567.82 109.2 560.62 107.85 553.92 105.15C547.32 102.35 541.52 98.4996 536.52 93.5996C531.62 88.5996 527.77 82.7996 524.97 76.1996C522.27 69.4996 520.92 62.2996 520.92 54.5996ZM532.32 54.5996C532.32 64.7996 534.12 73.7496 537.72 81.4496C541.32 89.0496 546.37 94.9996 552.87 99.2996C559.37 103.5 566.92 105.6 575.52 105.6C584.12 105.6 591.67 103.5 598.17 99.2996C604.67 94.9996 609.72 88.9996 613.32 81.2996C616.92 73.5996 618.72 64.6996 618.72 54.5996C618.72 44.4996 616.92 35.6496 613.32 28.0496C609.72 20.3496 604.67 14.3496 598.17 10.0496C591.67 5.7496 584.12 3.5996 575.52 3.5996C566.92 3.5996 559.37 5.7496 552.87 10.0496C546.47 14.2496 541.42 20.1996 537.72 27.8996C534.12 35.4996 532.32 44.3996 532.32 54.5996ZM652.424 103.8L653.324 94.7996H654.224C658.124 98.1996 662.524 100.85 667.424 102.75C672.324 104.65 677.174 105.6 681.974 105.6C688.774 105.6 694.274 103.75 698.474 100.05C702.674 96.2496 704.774 91.1996 704.774 84.8996C704.774 81.3996 703.974 78.1496 702.374 75.1496C700.874 72.1496 698.324 69.0996 694.724 65.9996C691.224 62.8996 686.374 59.5496 680.174 55.9496C675.874 53.4496 671.774 50.8496 667.874 48.1496C663.974 45.3496 660.774 42.1496 658.274 38.5496C655.774 34.8496 654.524 30.4496 654.524 25.3496C654.524 17.7496 657.274 11.6496 662.774 7.0496C668.274 2.3496 675.524 -0.000397682 684.524 -0.000397682C688.524 -0.000397682 692.824 0.449603 697.424 1.3496C702.024 2.1496 705.574 3.19961 708.074 4.49961L707.324 12.8996H706.424C700.724 6.6996 693.424 3.5996 684.524 3.5996C678.124 3.5996 672.974 5.2496 669.074 8.54961C665.174 11.7496 663.224 16.0996 663.224 21.5996C663.224 25.6996 664.274 29.2496 666.374 32.2496C668.574 35.1496 671.374 37.7996 674.774 40.1996C678.174 42.4996 681.824 44.7496 685.724 46.9496C690.224 49.5496 694.574 52.2996 698.774 55.1996C703.074 58.0996 706.574 61.5996 709.274 65.6996C712.074 69.6996 713.474 74.7496 713.474 80.8496C713.474 86.4496 712.174 91.3996 709.574 95.6996C706.974 99.8996 703.274 103.2 698.474 105.6C693.774 108 688.274 109.2 681.974 109.2C677.974 109.2 673.274 108.7 667.874 107.7C662.474 106.7 657.324 105.4 652.424 103.8Z'

const LOGO_GRID_X = [
  0, 87.6, 112, 158.2, 187.4, 288.5, 327.4, 373.6, 402.8, 491.6, 520.9, 630.1,
  652.4, 713.5,
]

const LOGO_GRID_Y = [0, 54, 109]

type MarqueeSlot =
  | { kind: 'image'; src: string }
  | { kind: 'text' }

const HOUSE_TOP_SLOTS: MarqueeSlot[] = [
  { kind: 'image', src: '/images/slide01.jpg' },
  { kind: 'image', src: '/images/slide05.jpg' },
  { kind: 'image', src: '/images/slide03.jpg' },
  { kind: 'text' },
  { kind: 'image', src: '/images/slide09.jpg' },
  { kind: 'image', src: '/images/slide07.jpg' },
  { kind: 'image', src: '/images/slide11.jpg' },
]

const HOUSE_BOTTOM_SLOTS: MarqueeSlot[] = [
  { kind: 'image', src: '/images/slide04.jpg' },
  { kind: 'text' },
  { kind: 'image', src: '/images/slide02.jpg' },
  { kind: 'image', src: '/images/slide08.jpg' },
  { kind: 'image', src: '/images/slide06.jpg' },
  { kind: 'image', src: '/images/slide12.jpg' },
  { kind: 'image', src: '/images/slide10.jpg' },
]

function HouseTextBlock({ variant = 'bottom' }: { variant?: 'top' | 'bottom' }) {
  return (
    <div className="work02-marquee__text-box">
      {variant === 'top' ? (
        <>
          <p>
            TEMENOS는 바쁘게 흘러가는 시간 속에서 잠시 멈춰 서서, 내면의 호흡과
            고요한 균형을 되찾는 프라이빗 웰니스 성소입니다.
          </p>
          <p>
            바람에 스치는 나뭇잎 결, 차분한 돌의 질감, 창가에 머무는 부드러운
            그림자까지 모든 요소가 불필요한 자극을 덜어내어 오롯한 평온을 건넵니다.
          </p>
          <p>
            오직 자연의 속삭임과 고요한 휴식만이 남는 이 공간에서, 말보다 깊은
            여운과 온전한 숨 고르기가 머무는 시간을 경험해 보세요.
          </p>
        </>
      ) : (
        <>
          <p>
            TEMENOS는 단순한 숙박 공간이 아니라, 일상의 소음에서 벗어나 온전한 쉼과
            감각의 회복을 마주하는 프라이빗 웰니스 성소입니다.
          </p>
          <p>
            숲과 자연석, 은은한 빛이 어우러지는 정제된 여백 속에서 머무는 모든
            순간이 깊은 사색과 평온한 기억으로 스며듭니다.
          </p>
          <p>
            &ldquo;Nothing More Than the Whispering Green&rdquo;이라는 슬로건 아래,
            오직 자연의 속삭임과 고요한 휴식만이 남는 시간을 제안합니다.
          </p>
        </>
      )}
    </div>
  )
}

const BRAND_COLORS = ['#89A164', '#6A5746', '#3A2C1F', '#20201D']

const TYPO_WEIGHTS = [300, 400, 500, 600, 700]

export function Work02Page({ onBack }: Work02PageProps) {
  const topTrackRef = useRef<HTMLDivElement>(null)
  const bottomTrackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const textFullyVisible = { top: false, bottom: false }

    const syncTextVisibility = () => {
      const activeRow = textFullyVisible.top
        ? 'top'
        : textFullyVisible.bottom
          ? 'bottom'
          : null

      const topTrack = topTrackRef.current
      const bottomTrack = bottomTrackRef.current

      topTrack
        ?.querySelectorAll<HTMLElement>('.work02-marquee__text-box')
        .forEach((box) => {
          box.style.opacity = activeRow === 'bottom' ? '0' : '1'
        })

      bottomTrack
        ?.querySelectorAll<HTMLElement>('.work02-marquee__text-box')
        .forEach((box) => {
          box.style.opacity = activeRow === 'top' ? '0' : '1'
        })
    }

    const setupRowMarquee = (
      trackEl: HTMLDivElement | null,
      direction: 'left' | 'right',
      row: 'top' | 'bottom',
    ) => {
      if (!trackEl) return () => {}

      const marqueeSpeed = 6
      const loopDistance = trackEl.scrollWidth / 2
      const tween = gsap.fromTo(
        trackEl,
        { xPercent: direction === 'right' ? -50 : 0 },
        {
          xPercent: direction === 'right' ? 0 : -50,
          duration: loopDistance / marqueeSpeed,
          ease: 'none',
          repeat: -1,
        },
      )

      const textBoxes = Array.from(
        trackEl.querySelectorAll<HTMLElement>('.work02-marquee__text-box'),
      )
      const enteredFully = new WeakSet<Element>()
      const exitedAfterFull = new WeakSet<Element>()

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.98) {
              if (
                !enteredFully.has(entry.target) &&
                !exitedAfterFull.has(entry.target)
              ) {
                enteredFully.add(entry.target)
                textFullyVisible[row] = true
                syncTextVisibility()
              }
            } else if (
              enteredFully.has(entry.target) &&
              entry.intersectionRatio < 0.98
            ) {
              enteredFully.delete(entry.target)
              exitedAfterFull.add(entry.target)
              textFullyVisible[row] = Array.from(textBoxes).some((box) =>
                enteredFully.has(box),
              )
              syncTextVisibility()
            } else if (!entry.isIntersecting) {
              enteredFully.delete(entry.target)
              exitedAfterFull.delete(entry.target)
            }
          })
        },
        { threshold: [0, 0.98] },
      )

      textBoxes.forEach((box) => observer.observe(box))

      return () => {
        observer.disconnect()
        gsap.killTweensOf(tween)
        tween.kill()
      }
    }

    const cleanupTop = setupRowMarquee(topTrackRef.current, 'right', 'top')
    const cleanupBottom = setupRowMarquee(bottomTrackRef.current, 'left', 'bottom')

    return () => {
      cleanupTop()
      cleanupBottom()
    }
  }, [])
  return (
    <div className="work02-page">
      <section
        className="work02-hero-section"
        aria-label="work 02"
        data-header-theme="charcoal"
      >
        <div className="work02-hero-bg" aria-hidden="true" />
        <div className="work02-hero-scrim" aria-hidden="true" />

        <div className="work02-hero-inner">
          <div className="work02-page__topbar">
            <button type="button" className="work02-page__back" onClick={onBack}>
              ← Back
            </button>
          </div>

          <div className="work02-hero">
            <div className="work02-hero__info">
              <div className="work02-hero__header">
                <h1 className="work02-hero__title">TEMENOS</h1>
                <p className="work02-hero__subtitle">
                  프라이빗 웰니스 하우스
                  <br />
                  테메노스
                </p>
                <span className="work02-hero__rule" aria-hidden="true" />
                <p className="work02-hero__meta">2026.11 - 2026.12</p>
              </div>

              <div className="work02-hero__overview">
                <h2 className="work02-hero__overview-title">OVERVIEW</h2>
                <p className="work02-hero__overview-text">
                  테메노스는 숲과 자연석, 은은한 빛이 어우러지는 공간 속에서
                  <br />
                  온전한 쉼과 감각의 회복을 제안하는
                  <br />
                  프라이빗 웰니스 부티크 리조트입니다.
                </p>
                <p className="work02-hero__overview-text">
                  HOUSE와 SHALA, CELLAR와 객실로 이어지는
                  <br />
                  차분한 흐름 속에서 자연의 온기와 고요한 여백을
                  <br />
                  온전히 경험할 수 있도록 설계했습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="work02-detail"
        aria-label="work 02 detail"
        data-header-theme="olive"
      >
        <div className="work02-detail__inner">
          <div className="work02-brand-guide">
            <h2 className="work02-brand-guide__heading">BRAND GUIDE</h2>

            <div className="work02-brand-guide__grid">
              <div className="work02-brand-guide__left">
                <div className="work02-brand-block">
                  <h3 className="work02-brand-block__label">Naming</h3>
                  <p className="work02-naming__text">
                    TEMENOS(테메노스)는 고대 그리스어 ‘성역’에서 비롯된
                    이름으로,
                    <br />
                    자연의 리듬과 고요한 여백이 머무는 특별한 웰니스 공간을
                    뜻합니다.
                    <br />
                    숲과 빛, 정제된 건축이 어우러진 곳에서 깊은 사색과 회복의
                    시간을 전합니다.
                  </p>
                </div>

                <div className="work02-brand-block">
                  <h3 className="work02-brand-block__label">Value</h3>
                  <ul className="work02-values" aria-label="Brand Values">
                    {BRAND_VALUES.map((value) => (
                      <li key={value} className="work02-values__circle">
                        <span>{value}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="work02-values__caption">
                    자연의 고요함 속에서 온전한 쉼과 균형을 전하는 브랜드입니다.
                  </p>
                </div>
              </div>

              <div className="work02-brand-guide__right">
                <div className="work02-brand-block work02-brand-block--logo">
                  <h3 className="work02-brand-block__label">Logo</h3>
                  <div className="work02-logo-showcase">
                    <svg
                      className="work02-logo-grid-svg"
                      viewBox="-44 -36 802 182"
                      fill="none"
                      aria-label="TEMENOS Logo Grid"
                    >
                      {LOGO_GRID_Y.map((y) => (
                        <line
                          key={`y-${y}`}
                          x1="-44"
                          y1={y}
                          x2="758"
                          y2={y}
                          className="work02-logo-grid-line"
                        />
                      ))}
                      {LOGO_GRID_X.map((x) => (
                        <line
                          key={`x-${x}`}
                          x1={x}
                          y1="-36"
                          x2={x}
                          y2="146"
                          className="work02-logo-grid-line"
                        />
                      ))}
                      <path d={TEMENOS_LOGO_PATH} fill="#20201D" />
                    </svg>
                    <p className="work02-logo-showcase__caption">
                      일정한 비례감이 주는 단단한 안정감으로 공간의 균형을
                      잡았습니다.
                      <br />
                      군더더기 없는 선의 흐름 속에 고요하고 편안한 휴식의 순간을
                      담았습니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="work02-color-graphic">
            <h2 className="work02-brand-guide__heading">BRAND GUIDE</h2>

            <div className="work02-color-graphic__grid">
              <div className="work02-brand-block work02-color-graphic__left">
                <h3 className="work02-brand-block__label">Brand Color</h3>

                <div className="work02-color-content">
                  <div
                    className="work02-color-layout"
                    aria-label="Brand Color Palette"
                  >
                    {BRAND_COLORS.map((hex) => (
                      <div
                        key={hex}
                        className="work02-color-swatch"
                        title={hex}
                      >
                        <span
                          className="work02-color-swatch__fill"
                          style={{ backgroundColor: hex }}
                        />
                      </div>
                    ))}
                  </div>

                  <p className="work02-color-graphic__caption">
                    숲과 자연석의 감각을 담은 차분한 웜 어스 컬러 팔레트를
                    적용했습니다.
                    <br />
                    자극을 덜어낸 은은하고 깊은 색감의 조화로, 테메노스가 지향하는
                    <br />
                    고요한 여운과 온전한 휴식을 표현했습니다.
                  </p>
                </div>
              </div>

              <div className="work02-color-graphic__right">
                <div className="work02-brand-block">
                  <h3 className="work02-brand-block__label">Typography</h3>

                  <div className="work02-typo-list">
                    <div className="work02-typo-group">
                      <p className="work02-typo-sample work02-typo-sample--en">
                        Nothing More Than the Whispering Green.
                      </p>
                      <div className="work02-typo-meta">
                        <span className="work02-typo-meta__role">
                          브랜드 영문 폰트
                        </span>
                        <span className="work02-typo-meta__name">Aboreto</span>
                      </div>
                    </div>

                    <div className="work02-typo-group work02-typo-group--ko">
                      <ul
                        className="work02-typo-weights"
                        aria-label="Pretendard Font Weights"
                      >
                        {TYPO_WEIGHTS.map((weight) => (
                          <li
                            key={weight}
                            className="work02-typo-sample work02-typo-sample--ko"
                            style={{ fontWeight: weight }}
                          >
                            오직 속삭이는 초록만이 머무는 곳
                          </li>
                        ))}
                      </ul>

                      <div className="work02-typo-meta">
                        <span className="work02-typo-meta__role">한글 폰트</span>
                        <span className="work02-typo-meta__name">
                          Pretendard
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

      <section
        className="work02-house"
        aria-label="THE HOUSE"
        data-header-theme="light"
      >
        <div className="work02-house__inner">
          <h2 className="work02-house__heading">THE HOUSE</h2>
        </div>

        <div className="work02-marquee">
          <div className="work02-marquee__row">
            <div ref={topTrackRef} className="work02-marquee__track">
              {[...HOUSE_TOP_SLOTS, ...HOUSE_TOP_SLOTS].map((slot, idx) => (
                <div key={`top-${idx}`} className="work02-marquee__item">
                  {slot.kind === 'text' ? (
                    <HouseTextBlock variant="top" />
                  ) : (
                    <div className="work02-marquee__frame">
                      <img
                        src={slot.src}
                        alt=""
                        className="work02-marquee__img"
                        draggable={false}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="work02-marquee__row">
            <div ref={bottomTrackRef} className="work02-marquee__track">
              {[...HOUSE_BOTTOM_SLOTS, ...HOUSE_BOTTOM_SLOTS].map(
                (slot, idx) => (
                  <div key={`bottom-${idx}`} className="work02-marquee__item">
                    {slot.kind === 'text' ? (
                      <HouseTextBlock />
                    ) : (
                      <div className="work02-marquee__frame">
                        <img
                          src={slot.src}
                          alt=""
                          className="work02-marquee__img"
                          draggable={false}
                        />
                      </div>
                    )}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
