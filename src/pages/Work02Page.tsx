import './Work02Page.css'

interface Work02PageProps {
  onBack: () => void
}

export function Work02Page({ onBack }: Work02PageProps) {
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
    </div>
  )
}
