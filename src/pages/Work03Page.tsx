import './Work03Page.css'

interface Work03PageProps {
  onBack: () => void
}

const SIPD_PROJECT_URL = 'https://sipd-beer.vercel.app/'

const BEER_BOTTLES = [
  {
    src: '/images/beer-apple.png',
    alt: 'SIPD 사과 크래프트 맥주',
  },
  {
    src: '/images/beer-lemon.png',
    alt: 'SIPD 레몬 크래프트 맥주',
  },
  {
    src: '/images/beer-berry.png',
    alt: 'SIPD 베리 크래프트 맥주',
  },
]

export function Work03Page({ onBack: _onBack }: Work03PageProps) {
  void _onBack

  return (
    <div className="work03-page">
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
            </div>

            <div className="work03-hero__bottom">
              <div className="work03-hero__col work03-hero__col--date">
                <div className="work03-hero__date-group">
                  <h2 className="work03-hero__label">DATE</h2>
                  <p className="work03-hero__meta">2026.09 - 2026.10</p>
                </div>

                <a
                  href={SIPD_PROJECT_URL || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work03-hero__shortcut"
                  aria-disabled={!SIPD_PROJECT_URL}
                >
                  <span>바로가기</span>
                  <svg
                    className="work03-hero__shortcut-arrow"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 10L10 4M10 4H5M10 4V9"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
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
        data-header-theme="charcoal"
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
                  <div
                    className="work03-brand-guide__placeholder work03-brand-guide__placeholder--value"
                    aria-hidden="true"
                  />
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
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="work03-color-graphic">
            <h2 className="work03-brand-guide__heading">BRAND GUIDE</h2>

            <div className="work03-color-graphic__grid">
              <div className="work03-brand-block">
                <h3 className="work03-brand-block__label">Brand Color</h3>
                <div
                  className="work03-brand-guide__placeholder work03-brand-guide__placeholder--color"
                  aria-hidden="true"
                />
              </div>

              <div className="work03-brand-block">
                <h3 className="work03-brand-block__label">Typography</h3>
                <div
                  className="work03-brand-guide__placeholder work03-brand-guide__placeholder--typography"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
