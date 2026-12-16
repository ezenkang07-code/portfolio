import './AboutMePage.css'

interface AboutMePageProps {
  onBack: () => void
}

const EXPERIENCES = [
  { id: 'exp-1', title: 'Lorem ipsum dolor sit amet (2개월)', date: '2021. 06' },
  { id: 'exp-2', title: 'Consectetur adipiscing elit sed do', date: '2023. 12' },
  { id: 'exp-3', title: 'Eiusmod tempor incididunt ut labore', date: '2024. 03' },
  { id: 'exp-4', title: 'Dolore magna aliqua ut enim ad minim', date: '2024. 05' },
  { id: 'exp-5', title: 'Veniam quis nostrud exercitation ullamco', date: '2024. 09' },
  { id: 'exp-6', title: 'Laboris nisi ut aliquip ex ea commodo', date: '2024. 10' },
  { id: 'exp-7', title: 'Consequat duis aute irure dolor in', date: '2025. 02' },
  { id: 'exp-8', title: 'Reprehenderit in voluptate velit esse', date: '2025. 05' },
  { id: 'exp-9', title: 'Cillum dolore eu fugiat nulla pariatur', date: '2025. 09' },
]

const EDUCATIONS = [
  { id: 'edu-1', title: 'Lorem ipsum dolor sit amet', date: '2014. 02' },
  { id: 'edu-2', title: 'Consectetur adipiscing elit', date: '2018. 02' },
  { id: 'edu-3', title: 'Sed do eiusmod tempor incididunt', date: '2023. 02' },
]

export function AboutMePage({ onBack }: AboutMePageProps) {
  return (
    <section className="about-page" aria-label="About Me">
      <div className="about-page__topbar">
        <button type="button" className="about-page__back" onClick={onBack}>
          <span className="about-page__back-arrow" aria-hidden="true">←</span>
          <span>Back</span>
        </button>
      </div>

      <div className="about-grid">
        {/* Left Column: Photo Frame + Meta */}
        <div className="about-col about-col--left">
          <div className="about-photo-box">
            <div className="about-photo-box__frame">
              <img
                src="/images/about-me-img.jpg"
                alt="Jiyoon profile"
                className="about-photo-box__img"
                draggable={false}
              />
              {/* 8 selection handles */}
              <span className="about-handle about-handle--tl" />
              <span className="about-handle about-handle--tc" />
              <span className="about-handle about-handle--tr" />
              <span className="about-handle about-handle--ml" />
              <span className="about-handle about-handle--mr" />
              <span className="about-handle about-handle--bl" />
              <span className="about-handle about-handle--bc" />
              <span className="about-handle about-handle--br" />
              {/* Right connector handle */}
              <span className="about-handle-stem" />
              <span className="about-handle-circle" />
            </div>

            <div className="about-photo-meta">
              <span className="about-photo-meta__badge">2007.03.20</span>
              <div className="about-photo-meta__text">
                <p>
                  <strong>단순한 시선</strong>을 넘어 <strong>기억</strong>으로 남기는 디자이너{' '}
                  <strong>강지윤</strong>입니다.
                </p>
              </div>
            </div>

            <dl className="about-contact">
              <div className="about-contact__row">
                <dt className="about-contact__label">Call</dt>
                <dd className="about-contact__value">
                  <a href="tel:01056186545" className="about-contact__link">
                    010 5618 6545
                  </a>
                </dd>
              </div>
              <div className="about-contact__row">
                <dt className="about-contact__label">Email</dt>
                <dd className="about-contact__value">
                  <a href="mailto:ezenkang07@gmail.com" className="about-contact__link">
                    ezenkang07@gmail.com
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right Column: Experience, Education, Skills */}
        <div className="about-col about-col--right">
          <div className="about-section">
            <h3 className="about-heading">Experience</h3>
            <ul className="about-row-list">
              {EXPERIENCES.map((item) => (
                <li key={item.id} className="about-row-item">
                  <span className="about-row-item__title">{item.title}</span>
                  <span className="about-row-item__date">{item.date}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-section">
            <h3 className="about-heading">Education</h3>
            <ul className="about-row-list">
              {EDUCATIONS.map((item) => (
                <li key={item.id} className="about-row-item">
                  <span className="about-row-item__title">{item.title}</span>
                  <span className="about-row-item__date">{item.date}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-section">
            <h3 className="about-heading">Skills</h3>
            <p className="about-skills-text">
              Lorem, Ipsum, Dolor, Sit, Amet, Consectetur
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
