import './RituDetailPage.css'

interface DewlyDetailPageProps {
  onBack: () => void
}

const DEWLY_DETAIL_IMAGES = [
  { src: '/images/dewly01.jpg', alt: '듀리 상세페이지 01' },
  { src: '/images/dewly02.jpg', alt: '듀리 상세페이지 02' },
  { src: '/images/dewly03.jpg', alt: '듀리 상세페이지 03' },
  { src: '/images/dewly04.jpg', alt: '듀리 상세페이지 04' },
]

export function DewlyDetailPage({ onBack }: DewlyDetailPageProps) {
  return (
    <div className="ritu-detail-viewer">
      <div className="ritu-detail-viewer__inner">
        <aside className="ritu-detail-viewer__aside" aria-label="dewly Logo">
          <img
            src="/icon/dewly.svg"
            alt="듀리 로고"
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

        <div className="ritu-detail-viewer__stream" aria-label="dewly 상세페이지">
          <div className="ritu-detail-viewer__images">
            {DEWLY_DETAIL_IMAGES.map((image) => (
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
