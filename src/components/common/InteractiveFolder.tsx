import type { FolderPalette } from '../../data/heroFolders'
import './InteractiveFolder.css'

type PaperVariant = 'about' | 'fitcalc' | 'petcare'

interface InteractiveFolderProps {
  palette: FolderPalette
  previewImages?: string[]
  paperVariant?: PaperVariant
}

function getPreviewLayoutClass(count: number, index: number): string {
  if (count === 1) return 'interactive-folder__paper--single'
  if (count >= 3) {
    return `interactive-folder__paper--trio interactive-folder__paper--trio-${index}`
  }
  return `interactive-folder__paper--pair-${index}`
}

export function InteractiveFolder({
  palette,
  previewImages,
  paperVariant,
}: InteractiveFolderProps) {
  const hasPreviews = Boolean(previewImages && previewImages.length > 0)
  const isTrio = (previewImages?.length ?? 0) >= 3

  return (
    <span
      className={`interactive-folder${isTrio ? ' interactive-folder--trio' : ''}`}
      aria-hidden="true"
      style={{
        ['--folder-filter' as string]: palette.filter,
        ['--folder-cavity-top' as string]: palette.cavityTop,
        ['--folder-cavity-bottom' as string]: palette.cavityBottom,
      }}
    >
      {/* Back layer: exact folder-icon.svg tinted */}
      <img
        src="/icon/folder-icon.svg"
        alt=""
        className="interactive-folder__back"
        draggable={false}
      />

      {/* Inner cavity mask when opened */}
      <span className="interactive-folder__cavity" />

      {/* Middle layer: white file, printed miniature sheet, or preview photo cards */}
      {paperVariant === 'about' ? (
        <span className="interactive-folder__paper interactive-folder__paper--about">
          <span className="about-paper-mini">
            <span className="about-paper-mini__top-bar" />
            <span className="about-paper-mini__grid">
              <span className="about-paper-mini__photo-wrap">
                <img
                  src="/images/about-me-img.jpg"
                  alt=""
                  className="about-paper-mini__photo"
                  draggable={false}
                />
              </span>
              <span className="about-paper-mini__profile">
                <span className="about-paper-mini__h1">Profile</span>
                <span className="about-paper-mini__line about-paper-mini__line--bold" />
                <span className="about-paper-mini__line about-paper-mini__line--short" />
              </span>
              <span className="about-paper-mini__cell">
                <span className="about-paper-mini__h2">Character</span>
                <span className="about-paper-mini__line" />
                <span className="about-paper-mini__line about-paper-mini__line--short" />
              </span>
              <span className="about-paper-mini__cell">
                <span className="about-paper-mini__h2">Experience</span>
                <span className="about-paper-mini__line" />
                <span className="about-paper-mini__line about-paper-mini__line--short" />
              </span>
              <span className="about-paper-mini__cell about-paper-mini__cell--identity">
                <span className="about-paper-mini__name">강지윤</span>
                <span className="about-paper-mini__line about-paper-mini__line--short" />
              </span>
              <span className="about-paper-mini__cell">
                <span className="about-paper-mini__h2">Tools</span>
                <span className="about-paper-mini__dots">
                  <span className="about-paper-mini__dot" />
                  <span className="about-paper-mini__dot" />
                  <span className="about-paper-mini__dot" />
                  <span className="about-paper-mini__dot" />
                </span>
              </span>
              <span className="about-paper-mini__cell">
                <span className="about-paper-mini__h2">Education</span>
                <span className="about-paper-mini__line" />
              </span>
            </span>
          </span>
        </span>
      ) : paperVariant === 'fitcalc' ? (
        <span className="interactive-folder__paper interactive-folder__paper--about interactive-folder__paper--fitcalc">
          <span className="kv-paper-mini kv-paper-mini--fitcalc">
            <span className="kv-paper-mini__nav">
              <span className="kv-paper-mini__brand kv-paper-mini__brand--fitcalc">
                FITCALC
              </span>
              <span className="kv-paper-mini__nav-dots">
                <span />
                <span />
                <span />
              </span>
            </span>
            <span className="kv-paper-mini__fitcalc-body">
              <span className="kv-paper-mini__left">
                <span className="kv-paper-mini__eyebrow">
                  <span className="kv-paper-mini__eyebrow-dot" />
                  HEALTH TOOLS
                </span>
                <span className="kv-paper-mini__title">
                  건강한 하루의 시작,
                  <br />
                  FITCALC
                </span>
                <span className="kv-paper-mini__sub">
                  나에게 필요한 건강 정보를 쉽고 빠르게
                </span>
                <span className="kv-paper-mini__btn kv-paper-mini__btn--mint">
                  계산기 둘러보기 →
                </span>
              </span>
              <span className="kv-paper-mini__snapshot">
                <span className="kv-paper-mini__snap-top">
                  <span>DAILY SNAPSHOT</span>
                  <span className="kv-paper-mini__snap-tag">예시</span>
                </span>
                <span className="kv-paper-mini__snap-stats">
                  <span className="kv-paper-mini__stat">
                    <small>BMR</small>
                    <b>1,593</b>
                  </span>
                  <span className="kv-paper-mini__stat">
                    <small>TDEE</small>
                    <b>2,468</b>
                  </span>
                </span>
                <span className="kv-paper-mini__bars">
                  <span style={{ height: '42%' }} />
                  <span style={{ height: '68%' }} />
                  <span style={{ height: '55%' }} />
                  <span style={{ height: '88%' }} />
                  <span style={{ height: '64%' }} />
                  <span style={{ height: '92%' }} />
                  <span style={{ height: '74%' }} />
                </span>
              </span>
            </span>
          </span>
        </span>
      ) : paperVariant === 'petcare' ? (
        <span className="interactive-folder__paper interactive-folder__paper--about interactive-folder__paper--petcare">
          <span className="kv-paper-mini kv-paper-mini--petcare">
            <span className="kv-paper-mini__nav kv-paper-mini__nav--petcare">
              <span className="kv-paper-mini__brand kv-paper-mini__brand--petcare">
                PetCare<span className="kv-paper-mini__plus">+</span>
              </span>
              <span className="kv-paper-mini__nav-dots">
                <span />
                <span />
                <span />
              </span>
            </span>
            <span className="kv-paper-mini__petcare-banner">
              <img
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=400&q=70"
                alt=""
                className="kv-paper-mini__banner-bg"
                draggable={false}
              />
              <span className="kv-paper-mini__banner-scrim" />
              <span className="kv-paper-mini__banner-copy">
                <span className="kv-paper-mini__badge">이달의 추천 기획전</span>
                <span className="kv-paper-mini__title kv-paper-mini__title--light">
                  봄맞이 반려동물
                  <br />
                  면역력 UP 케어전
                </span>
                <span className="kv-paper-mini__sub kv-paper-mini__sub--light">
                  최대 45% 로켓와우 특별 할인
                </span>
                <span className="kv-paper-mini__btn kv-paper-mini__btn--white">
                  기획전 상품 둘러보기
                </span>
              </span>
            </span>
          </span>
        </span>
      ) : hasPreviews ? (
        previewImages!.map((src, index) => {
          const layoutClass = getPreviewLayoutClass(previewImages!.length, index)

          return (
            <span
              key={src}
              className={`interactive-folder__paper interactive-folder__paper--preview ${layoutClass}`}
            >
              <img
                src={src}
                alt=""
                className="interactive-folder__preview"
                draggable={false}
              />
            </span>
          )
        })
      ) : (
        <span className="interactive-folder__paper" />
      )}

      {/* Front layer: bottom flap of the exact same folder-icon.svg */}
      <span className="interactive-folder__front">
        <img
          src="/icon/folder-icon.svg"
          alt=""
          className="interactive-folder__front-img"
          draggable={false}
        />
      </span>
    </span>
  )
}
