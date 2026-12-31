import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import './BlogPerformanceSection.css'

gsap.registerPlugin(ScrollTrigger)

// 네이버 블로그 바로가기 링크를 아래에 입력해 주세요.
const BLOG_URL = 'https://blog.naver.com/eomandahn77'

const FEATURED_TAGS = [
  { label: '#먼작귀', className: 'blog-featured__tag--1' },
  { label: '#아이패드배경화면', className: 'blog-featured__tag--2' },
  { label: '#노트북배경화면', className: 'blog-featured__tag--3' },
] as const

export function BlogPerformanceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  useMagneticButtons(actionsRef)

  useEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const showcase = sectionEl.querySelector<HTMLElement>(
        '.blog-section__showcase',
      )
      if (showcase) {
        const copyItems = showcase.querySelectorAll<HTMLElement>(
          '.blog-section__title, .blog-section__subtitle, .blog-section__intro p',
        )
        gsap.fromTo(
          copyItems,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: showcase,
              start: 'top 58%',
              once: true,
            },
          },
        )

        const glowEl = showcase.querySelector<HTMLElement>('.blog-section__glow')
        if (glowEl) {
          gsap.fromTo(
            glowEl,
            { xPercent: -50, yPercent: -50, scale: 0.65, opacity: 0 },
            {
              xPercent: -50,
              yPercent: -50,
              scale: 1,
              opacity: 1,
              duration: 1.05,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: showcase,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }

        const iosImg = showcase.querySelector<HTMLElement>(
          '.blog-section__ios-img',
        )
        if (iosImg) {
          gsap.fromTo(
            iosImg,
            { y: 44, scale: 0.94, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.9,
              delay: 0.12,
              ease: 'power3.out',
              clearProps: 'opacity,scale',
              scrollTrigger: {
                trigger: showcase,
                start: 'top 58%',
                once: true,
              },
              onComplete: () => {
                gsap.to(iosImg, {
                  y: -10,
                  duration: 2.8,
                  repeat: -1,
                  yoyo: true,
                  ease: 'sine.inOut',
                })
              },
            },
          )
        }
      }

      const performance = sectionEl.querySelector<HTMLElement>(
        '.blog-performance',
      )
      if (performance) {
        const leftCol = performance.querySelector<HTMLElement>(
          '.blog-performance__col--left',
        )
        const blocks = performance.querySelectorAll<HTMLElement>(
          '.blog-performance__block',
        )
        const insightCol = performance.querySelector<HTMLElement>(
          '.blog-performance__col--insight',
        )

        if (leftCol) {
          gsap.fromTo(
            leftCol,
            { x: -32, y: 24, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: performance,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }

        if (blocks.length > 0) {
          gsap.fromTo(
            blocks,
            { y: 32, scale: 0.95, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.78,
              stagger: 0.15,
              delay: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: performance,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }

        if (insightCol) {
          gsap.fromTo(
            insightCol,
            { x: 28, y: 20, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.82,
              delay: 0.24,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: performance,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }
      }

      const featured = sectionEl.querySelector<HTMLElement>('.blog-featured')
      if (featured) {
        const featuredInsight = featured.querySelector<HTMLElement>(
          '.blog-featured__insight',
        )
        const featuredMedia = featured.querySelector<HTMLElement>(
          '.blog-featured__media',
        )
        const featuredTags = sectionEl.querySelectorAll<HTMLElement>(
          '.blog-featured__tag',
        )

        if (featuredTags.length > 0) {
          gsap.fromTo(
            featuredTags,
            { scale: 0.72, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              delay: 0.1,
              ease: 'back.out(1.7)',
              clearProps: 'scale,opacity',
              scrollTrigger: {
                trigger: featured,
                start: 'top 58%',
                once: true,
              },
            },
          )

          const mm = gsap.matchMedia()
          mm.add('(min-width: 1121px)', () => {
            featuredTags.forEach((tag, idx) => {
              gsap.to(tag, {
                y: idx % 2 === 0 ? -8 : 8,
                duration: 2.6 + (idx % 3) * 0.4,
                delay: 0.25 + idx * 0.15,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
              })
            })
          })
        }

        if (featuredInsight) {
          gsap.fromTo(
            featuredInsight,
            { x: -28, y: 20, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.82,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: featured,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }

        if (featuredMedia) {
          gsap.fromTo(
            featuredMedia,
            { x: 28, y: 20, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.82,
              delay: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: featured,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }
      }

      const adpost = sectionEl.querySelector<HTMLElement>('.blog-adpost')
      if (adpost) {
        const adpostCards = adpost.querySelectorAll<HTMLElement>(
          '.blog-adpost__card',
        )
        const adpostInsight = adpost.querySelector<HTMLElement>(
          '.blog-adpost__insight',
        )

        if (adpostCards.length > 0) {
          gsap.fromTo(
            adpostCards,
            { y: 34, scale: 0.95, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.8,
              stagger: 0.16,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: adpost,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }

        if (adpostInsight) {
          gsap.fromTo(
            adpostInsight,
            { x: 28, y: 20, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.82,
              delay: 0.16,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: adpost,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }
      }

      const engagement = sectionEl.querySelector<HTMLElement>(
        '.blog-engagement',
      )
      if (engagement) {
        const galleryImgs = engagement.querySelectorAll<HTMLElement>(
          '.blog-engagement__img',
        )
        if (galleryImgs.length > 0) {
          gsap.fromTo(
            galleryImgs,
            { y: 38, scale: 0.95, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.82,
              stagger: 0.16,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: engagement,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }

        const insightEls = engagement.querySelectorAll<HTMLElement>(
          '.blog-engagement__insight .blog-performance__summary p, .blog-engagement__actions',
        )
        if (insightEls.length > 0) {
          gsap.fromTo(
            insightEls,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.12,
              delay: 0.15,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: engagement,
                start: 'top 58%',
                once: true,
              },
            },
          )
        }
      }
    }, sectionEl)

    ScrollTrigger.refresh()

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="blog-section"
      aria-label="SNS Content Marketing Performance"
      data-header-theme="light"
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
            <div className="blog-performance__block">
              <p className="blog-performance__caption">*일별 방문자 추이 현황</p>
              <div className="blog-performance__card">
                <img
                  src="/images/blog-day.jpg"
                  alt="네이버 블로그 일별 방문자 추이 현황"
                  className="blog-performance__img"
                  draggable={false}
                />
              </div>
              <p className="blog-performance__note">2026.11.06 - 2026.11.20</p>
            </div>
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
                *블로그 유입 경로 분석
              </p>
              <div className="blog-performance__card">
                <img
                  src="/images/blog-location.jpg"
                  alt="네이버 블로그 사용자 유입 경로 분석 지표"
                  className="blog-performance__img"
                  draggable={false}
                />
              </div>
            </div>
          </div>

          <div className="blog-performance__col blog-performance__col--insight">
            <div className="blog-performance__bracket">
              <div className="blog-performance__summary">
                <p>
                  트렌드 키워드와 2030 타깃의 관심사를 반영한 콘텐츠를 제작해
                  네이버 블로그를
                  <br />
                  직접 운영·분석하였습니다.
                </p>
                <p>
                  약 4달간 운영해 온 블로그에서{' '}
                  <strong>전체 방문 수 약 34,000회</strong>(일 평균{' '}
                  <strong>약 250명</strong> 방문)를
                  <br />
                  기록하였으며, 성별·연령별 분포와{' '}
                  <strong>실제 유입 경로 데이터</strong>를 함께 살펴보았습니다.
                </p>
                <p>
                  2040 여성 타깃의 높은 반응 비중과 검색·외부 유입 흐름을
                  파악하며 실전 콘텐츠
                  <br />
                  마케팅의 감각을 익혔습니다.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="blog-featured-wrap">
          <div className="blog-featured">
            <div className="blog-featured__left">
              <div className="blog-featured__top-card">
                <div className="blog-performance__card">
                  <img
                    src="/images/blog02.jpg"
                    alt="단일 게시물 누적 조회수 6,237, 누적 공감수 15 현황"
                    className="blog-performance__img"
                    draggable={false}
                  />
                </div>
                <p className="blog-performance__note">
                  &lsquo;먼작귀 아이패드 노트북 고화질 배경화면&rsquo; 블로그
                  글의 누적 성과입니다.
                </p>
              </div>

              <div className="blog-featured__insight">
                <div className="blog-performance__summary">
                  <p>
                    2030 타깃의 관심이 높던 <strong>치이카와(먼작귀)</strong>{' '}
                    트렌드와 배경화면 수요에 맞춰
                    <br />
                    주제를 선정했습니다.
                  </p>
                  <p>
                    검색량이 높은{' '}
                    <strong>
                      &lsquo;먼작귀&rsquo;, &lsquo;아이패드 배경화면&rsquo;,
                      &lsquo;노트북 배경화면&rsquo;
                    </strong>{' '}
                    키워드로 제목을 짓고,
                    <br />
                    <strong>모바일 유입이 많은 점</strong>을 고려해{' '}
                    <strong>가독성 좋은 줄바꿈과 여백</strong>으로 본문을
                    구성했습니다.
                  </p>
                  <p>
                    그 결과 <strong>누적 조회수 약 6,300회</strong>를 달성했고,
                    유입 데이터를 바탕으로 다음 글에서도 키워드
                    <br />
                    배치와 모바일 가독성을 최우선으로 작성하게 되었습니다.
                  </p>
                </div>
              </div>
            </div>

            <div className="blog-featured__media">
              <img
                src="/images/blog-body-ios.png"
                alt="모바일 사용자를 고려해 가독성 좋은 줄바꿈으로 작성한 네이버 블로그 본문 화면"
                className="blog-featured__iphone"
                draggable={false}
              />
            </div>
          </div>

          <div className="blog-featured__tags" aria-label="대표 블로그 글 해시태그">
            {FEATURED_TAGS.map((tag) => (
              <span
                key={tag.label}
                className={`blog-featured__tag ${tag.className}`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>

        <div className="blog-adpost">
          <div className="blog-adpost__media">
            <div className="blog-performance__card blog-adpost__card blog-adpost__card--1">
              <img
                src="/images/blog-adpost01.jpg"
                alt="네이버 블로그 본문 상단 애드포스트 광고 노출 화면"
                className="blog-performance__img"
                draggable={false}
              />
            </div>

            <div className="blog-performance__card blog-adpost__card blog-adpost__card--2">
              <img
                src="/images/blog-adpost02.jpg"
                alt="네이버 블로그 본문 중간 애드포스트 광고 노출 화면"
                className="blog-performance__img"
                draggable={false}
              />
            </div>
          </div>

          <div className="blog-adpost__right">
            <div className="blog-adpost__insight">
              <div className="blog-performance__summary">
                <p>
                  꾸준한 포스팅과 방문자 유입을 바탕으로{' '}
                  <strong>네이버 애드포스트(AdPost)를 신청·승인</strong>받아
                  블로그 수익화 구조를 구축했습니다.
                </p>
                <p>
                  블로그 글 사이사이에 자연스럽게 광고가 노출되도록 배치하여,
                  <br />
                  콘텐츠 조회와 클릭이{' '}
                  <strong>실질적인 광고 수익으로 이어지는 경험</strong>을
                  쌓았습니다.
                </p>
              </div>
            </div>

            <div className="blog-performance__card blog-adpost__card blog-adpost__money-card">
              <img
                src="/images/blog-adpost-money.jpg"
                alt="네이버 애드포스트 광고 수익 정산 현황"
                className="blog-performance__img"
                draggable={false}
              />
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
                <strong>맛집 솔직 리뷰글, 정보성 글,</strong>
                <br />
                <strong>반려동물 관련 글 등 다채로운 주제</strong>를 꾸준히
                다루며,
              </p>
              <p>
                방문자의 관심과 공감을 기반으로{' '}
                <strong>안정적인 유입과 조회수</strong>를
                <br />
                이어가고 있습니다.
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
