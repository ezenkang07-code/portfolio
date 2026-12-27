import { useRef } from 'react'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import './BlogPerformanceSection.css'

// 네이버 블로그 바로가기 링크를 아래에 입력해 주세요.
const BLOG_URL = 'https://blog.naver.com/eomandahn77'

export function BlogPerformanceSection() {
  const actionsRef = useRef<HTMLDivElement>(null)
  useMagneticButtons(actionsRef)
  return (
    <section
      className="blog-section"
      aria-label="SNS Content Marketing Performance"
    >
      <div className="blog-section__inner">
        <div className="blog-section__showcase">
          <div className="blog-section__copy">
            <div className="blog-section__heading">
              <h2 className="blog-section__title">CONTENT PERFORMANCE</h2>
              <p className="blog-section__subtitle">
                트렌드 키워드 기반의 네이버 블로그 운영 및 유입 데이터 분석
              </p>
            </div>

            <div className="blog-section__intro">
              <p>
                타깃이 관심 가질 만한 트렌드 키워드를 발굴해 콘텐츠를 기획하고,
                <br />
                직접 네이버 블로그를 운영해 보았습니다.
              </p>
              <p>
                그 과정에서 얻은 조회수와 유입 데이터를 분석하며
                <br />
                마케팅 감각을 키운 결과물입니다.
              </p>
            </div>
          </div>

          <div className="blog-section__media">
            <div className="blog-section__glow" aria-hidden="true" />
            <img
              src="/images/blog-ios.png"
              alt="네이버 블로그 운영 모바일 화면"
              className="blog-section__ios-img"
              draggable={false}
            />
          </div>
        </div>

        <div className="blog-performance">
          <div className="blog-performance__col blog-performance__col--left">
            <p className="blog-performance__caption">*네이버 블로그 홈 현황</p>
            <img
              src="/images/blog-iphone.png"
              alt="네이버 블로그 오늘 방문자 149, 전체 방문자 33,940 기록"
              className="blog-performance__iphone"
              draggable={false}
            />
          </div>

          <div className="blog-performance__arrow" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 12h15m0 0-5-5m5 5-5 5"
                stroke="#111111"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="blog-performance__col blog-performance__col--center">
            <div className="blog-performance__block">
              <p className="blog-performance__caption">
                *월간 성별 / 연령별 유입 분포 분석
              </p>
              <div className="blog-performance__card">
                <img
                  src="/images/blog03.jpg"
                  alt="성별 연령별 분포 차트 - 25~29세 여성 비율 9.7%"
                  className="blog-performance__img"
                  draggable={false}
                />
              </div>
            </div>

            <div className="blog-performance__block">
              <p className="blog-performance__caption">
                *단일 게시물 누적 조회수 및 반응 현황
              </p>
              <div className="blog-performance__card">
                <img
                  src="/images/blog02.jpg"
                  alt="단일 게시물 누적 조회수 6,237, 누적 공감수 15 현황"
                  className="blog-performance__img"
                  draggable={false}
                />
              </div>
              <p className="blog-performance__note">
                &lsquo;먼작귀 아이패드 노트북 고화질 배경화면&rsquo; 블로그 글의
                누적 성과입니다.
              </p>
            </div>
          </div>

          <div className="blog-performance__col blog-performance__col--insight">
            <div className="blog-performance__bracket">
              <div className="blog-performance__summary">
                <p>
                  트렌드 키워드와 2030 타깃의 관심사를 반영한 콘텐츠를 제작해
                  네이버 블로그를 직접 운영·분석하였습니다.
                </p>
                <p>
                  <strong>전체 방문 수 33,940회</strong>(일 평균{' '}
                  <strong>200명 이상</strong> 방문)를 기록하였으며, 단일
                  포스팅으로만 누적 <strong>조회수 6,237회</strong>를
                  달성하였습니다.
                </p>
                <p>
                  유입 통계를 통해 2040 여성 타깃의 높은 반응 비중을 확인하며
                  실전 콘텐츠 마케팅의 흐름을 익혔습니다.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="blog-engagement">
          <div className="blog-engagement__gallery">
            <img
              src="/images/01.png"
              alt="네이버 블로그 다양한 주제 포스팅 카드 모음"
              className="blog-engagement__img blog-engagement__img--left"
              draggable={false}
            />
            <img
              src="/images/02.png"
              alt="네이버 블로그 포스팅 목록 모음"
              className="blog-engagement__img blog-engagement__img--right"
              draggable={false}
            />
          </div>

          <div className="blog-engagement__insight">
            <div className="blog-performance__summary">
              <p>
                배경화면 소개 콘텐츠 외에도{' '}
                <strong>맛집 솔직 리뷰글, 정보성 글 등 다채로운 주제</strong>를
                꾸준히 다루며,
              </p>
              <p>
                방문자의 관심과 공감을 기반으로{' '}
                <strong>안정적인 유입과 조회수</strong>를 이어가고 있습니다.
              </p>
            </div>

            <div className="blog-engagement__actions" ref={actionsRef}>
              <span data-magnetic-zone>
                <a
                  href={BLOG_URL || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="blog-engagement__action"
                  aria-disabled={!BLOG_URL}
                  data-magnetic-btn
                >
                  blog 보러가기
                  <svg
                    className="blog-engagement__action-arrow"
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
        </div>
      </div>
    </section>
  )
}
