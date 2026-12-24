import './RituDetailPage.css'

interface RituDetailPageProps {
  onBack: () => void
}

const RITU_DETAIL_IMAGES = [
  { src: '/images/RITU-img-01.jpg', alt: '리추 상세페이지 01' },
  { src: '/images/RITU-img-02.jpg', alt: '리추 상세페이지 02' },
  { src: '/images/RITU-img-03.jpg', alt: '리추 상세페이지 03' },
  { src: '/images/RITU-img-04.jpg', alt: '리추 상세페이지 04' },
]

export function RituDetailPage({ onBack }: RituDetailPageProps) {
  return (
    <div className="ritu-detail-viewer">
      <div className="ritu-detail-viewer__inner">
        <aside className="ritu-detail-viewer__aside" aria-label="RITU Logo">
          <img
            src="/icon/RITU-logo.svg"
            alt="리추 로고"
            className="ritu-detail-viewer__logo"
            draggable={false}
          />
          <button
            type="button"
            className="ritu-detail-viewer__back"
            onClick={onBack}
          >
            ← Back
          </button>
        </aside>

        <div className="ritu-detail-viewer__stream" aria-label="RITU 상세페이지">
          <div className="ritu-detail-viewer__images">
            {RITU_DETAIL_IMAGES.map((image) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                className="ritu-detail-viewer__img"
                draggable={false}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
