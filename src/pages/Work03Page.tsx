import { useRef } from 'react'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import { useWorkScrollAnimations } from '../hooks/useWorkScrollAnimations'
import './Work03Page.css'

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

  useWorkScrollAnimations(pageRef)
  useMagneticButtons(heroActionsRef)
  useMagneticButtons(bottomActionsRef)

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
                    SIPD는 Sip + Desire에서 시작된 이름입니다.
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
                  SIPD만의 경쾌한 에너지와 풍미를 시각적으로 담아냈습니다.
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
