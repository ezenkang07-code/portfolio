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

      <div className="about-bento">
        {/* Row 1: Editorial Top Strip */}
        <div className="about-cell about-cell--top-left about-line-bottom about-line-right">
          <span className="about-strip-label">KANG JIYOON</span>
        </div>

        <div
          className="about-cell about-cell--top-mid about-line-bottom about-line-right"
          aria-hidden="true"
        />

        <div className="about-cell about-cell--top-right about-line-bottom">
          <span className="about-strip-label">DESIGN PORTFOLIO</span>
        </div>

        {/* Left Column Rows 2-3: Portrait */}
        <div className="about-cell about-cell--photo about-line-bottom about-line-right">
          <img
            src="/images/about-me-img.jpg"
            alt="강지윤 프로필 사진"
            className="about-photo-box__img"
            draggable={false}
          />
        </div>

        {/* Right Row 2 (Cols 2-3): Profile */}
        <div className="about-cell about-cell--profile">
          <h1 className="about-profile-heading">Profile</h1>
          <p className="about-profile-copy">
            <strong>단순한 시선</strong>을 넘어 <strong>기억</strong>으로 남기는 디자이너{' '}
            <strong>강지윤</strong>입니다.
          </p>
        </div>

        {/* Right Row 3 Col 2: Character */}
        <div className="about-cell about-cell--character about-line-top about-line-bottom about-line-right">
          <h2 className="about-section-heading">Character</h2>
          <p className="about-body-copy">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
            <br />
            Sed do eiusmod tempor incididunt ut labore et dolore
          </p>
        </div>

        {/* Right Row 3 Col 3: Experience */}
        <div className="about-cell about-cell--experience about-line-top about-line-bottom">
          <h2 className="about-section-heading">Experience</h2>
          <ul className="about-timeline-list">
            {EXPERIENCES.map((item) => (
              <li key={item.id} className="about-timeline-item">
                <span className="about-timeline-item__date">{item.date}</span>
                <span className="about-timeline-item__title">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Row Col 1: Name, Birth, Contact */}
        <div className="about-cell about-cell--identity about-line-right">
          <div className="about-identity-header">
            <span className="about-identity-name">강지윤</span>
            <span className="about-identity-birth">2007. 03. 20</span>
          </div>

          <dl className="about-contact">
            <div className="about-contact__row">
              <dt className="about-contact__label">Phone.</dt>
              <dd className="about-contact__value">
                <a href="tel:01056186545" className="about-contact__link">
                  010 5618 6545
                </a>
              </dd>
            </div>
            <div className="about-contact__row">
              <dt className="about-contact__label">Email.</dt>
              <dd className="about-contact__value">
                <a
                  href="mailto:ezenkang07@gmail.com"
                  className="about-contact__link"
                >
                  ezenkang07@gmail.com
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Bottom Row Col 2: Tools */}
        <div className="about-cell about-cell--tools about-line-right">
          <h2 className="about-section-heading">Tools</h2>
          <p className="about-body-copy">
            Lorem, Ipsum, Dolor, Sit, Amet, Consectetur
          </p>
        </div>

        {/* Bottom Row Col 3: Education */}
        <div className="about-cell about-cell--education">
          <h2 className="about-section-heading">Education</h2>
          <ul className="about-timeline-list">
            {EDUCATIONS.map((item) => (
              <li key={item.id} className="about-timeline-item">
                <span className="about-timeline-item__date">{item.date}</span>
                <span className="about-timeline-item__title">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
