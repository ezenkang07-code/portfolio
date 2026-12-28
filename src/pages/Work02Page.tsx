import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMagneticButtons } from '../hooks/useMagneticButtons'
import './Work02Page.css'

gsap.registerPlugin(ScrollTrigger)

interface Work02PageProps {
  onBack: () => void
}

const BRAND_VALUES = [
  'Sacred Solitude',
  'Organic Alignment',
  'Earthen Craft',
  'Mindful Nourishment',
]

const TEMENOS_LOGO_PATH =
  'M38.6992 107.1V5.09961C37.1992 5.09961 34.0992 5.39961 29.3992 5.99961L-0.000781059 9.7496V2.0996H87.5992V9.7496L58.1992 5.99961C53.4992 5.39961 50.3992 5.09961 48.8992 5.09961V107.1H38.6992ZM111.965 107.1V2.0996H157.715V9.44961L131.465 5.99961C126.865 5.39961 123.765 5.09961 122.165 5.09961V50.8496C123.465 50.8496 126.565 50.6996 131.465 50.3996L156.065 48.8996V55.7996L131.465 54.2996C126.565 53.9996 123.465 53.8496 122.165 53.8496V104.1C123.965 104.1 127.115 103.8 131.615 103.2L158.165 99.7496V107.1H111.965ZM288.452 2.0996V107.1H278.252V10.7996H277.352L241.052 80.3996H236.402L195.152 19.0496H194.252L197.552 107.1H187.352L191.102 -0.000397682H194.102L241.352 70.1996H242.252L277.652 2.0996H288.452ZM327.443 107.1V2.0996H373.193V9.44961L346.943 5.99961C342.343 5.39961 339.243 5.09961 337.643 5.09961V50.8496C338.943 50.8496 342.043 50.6996 346.943 50.3996L371.543 48.8996V55.7996L346.943 54.2996C342.043 53.9996 338.943 53.8496 337.643 53.8496V104.1C339.443 104.1 342.593 103.8 347.093 103.2L373.643 99.7496V107.1H327.443ZM402.83 107.1L406.58 -0.000397682H408.38L483.83 91.1996H484.73L481.43 2.0996H491.63L487.88 109.2H486.08L410.63 17.9996H409.73L413.03 107.1H402.83ZM520.92 54.5996C520.92 46.8996 522.27 39.7496 524.97 33.1496C527.77 26.4496 531.62 20.6496 536.52 15.7496C541.52 10.7496 547.32 6.8996 553.92 4.1996C560.62 1.3996 567.82 -0.000397682 575.52 -0.000397682C583.22 -0.000397682 590.37 1.3996 596.97 4.1996C603.67 6.8996 609.47 10.7496 614.37 15.7496C619.37 20.6496 623.22 26.4496 625.92 33.1496C628.72 39.7496 630.12 46.8996 630.12 54.5996C630.12 62.2996 628.72 69.4996 625.92 76.1996C623.22 82.7996 619.37 88.5996 614.37 93.5996C609.47 98.4996 603.67 102.35 596.97 105.15C590.37 107.85 583.22 109.2 575.52 109.2C567.82 109.2 560.62 107.85 553.92 105.15C547.32 102.35 541.52 98.4996 536.52 93.5996C531.62 88.5996 527.77 82.7996 524.97 76.1996C522.27 69.4996 520.92 62.2996 520.92 54.5996ZM532.32 54.5996C532.32 64.7996 534.12 73.7496 537.72 81.4496C541.32 89.0496 546.37 94.9996 552.87 99.2996C559.37 103.5 566.92 105.6 575.52 105.6C584.12 105.6 591.67 103.5 598.17 99.2996C604.67 94.9996 609.72 88.9996 613.32 81.2996C616.92 73.5996 618.72 64.6996 618.72 54.5996C618.72 44.4996 616.92 35.6496 613.32 28.0496C609.72 20.3496 604.67 14.3496 598.17 10.0496C591.67 5.7496 584.12 3.5996 575.52 3.5996C566.92 3.5996 559.37 5.7496 552.87 10.0496C546.47 14.2496 541.42 20.1996 537.72 27.8996C534.12 35.4996 532.32 44.3996 532.32 54.5996ZM652.424 103.8L653.324 94.7996H654.224C658.124 98.1996 662.524 100.85 667.424 102.75C672.324 104.65 677.174 105.6 681.974 105.6C688.774 105.6 694.274 103.75 698.474 100.05C702.674 96.2496 704.774 91.1996 704.774 84.8996C704.774 81.3996 703.974 78.1496 702.374 75.1496C700.874 72.1496 698.324 69.0996 694.724 65.9996C691.224 62.8996 686.374 59.5496 680.174 55.9496C675.874 53.4496 671.774 50.8496 667.874 48.1496C663.974 45.3496 660.774 42.1496 658.274 38.5496C655.774 34.8496 654.524 30.4496 654.524 25.3496C654.524 17.7496 657.274 11.6496 662.774 7.0496C668.274 2.3496 675.524 -0.000397682 684.524 -0.000397682C688.524 -0.000397682 692.824 0.449603 697.424 1.3496C702.024 2.1496 705.574 3.19961 708.074 4.49961L707.324 12.8996H706.424C700.724 6.6996 693.424 3.5996 684.524 3.5996C678.124 3.5996 672.974 5.2496 669.074 8.54961C665.174 11.7496 663.224 16.0996 663.224 21.5996C663.224 25.6996 664.274 29.2496 666.374 32.2496C668.574 35.1496 671.374 37.7996 674.774 40.1996C678.174 42.4996 681.824 44.7496 685.724 46.9496C690.224 49.5496 694.574 52.2996 698.774 55.1996C703.074 58.0996 706.574 61.5996 709.274 65.6996C712.074 69.6996 713.474 74.7496 713.474 80.8496C713.474 86.4496 712.174 91.3996 709.574 95.6996C706.974 99.8996 703.274 103.2 698.474 105.6C693.774 108 688.274 109.2 681.974 109.2C677.974 109.2 673.274 108.7 667.874 107.7C662.474 106.7 657.324 105.4 652.424 103.8Z'

const LOGO_GRID_X = [
  0, 87.6, 112, 158.2, 187.4, 288.5, 327.4, 373.6, 402.8, 491.6, 520.9, 630.1,
  652.4, 713.5,
]

const LOGO_GRID_Y = [0, 54, 109]

const HOUSE_TOP_SLIDES = [
  '/images/slide01.jpg',
  '/images/slide05.jpg',
  '/images/slide03.jpg',
  '/images/slide09.jpg',
  '/images/slide07.jpg',
  '/images/slide11.jpg',
]

const HOUSE_BOTTOM_SLIDES = [
  '/images/slide04.jpg',
  '/images/slide02.jpg',
  '/images/slide08.jpg',
  '/images/slide06.jpg',
  '/images/slide12.jpg',
  '/images/slide10.jpg',
]

const BRAND_COLORS = ['#89A164', '#6A5746', '#3A2C1F', '#20201D']

const TYPO_WEIGHTS = [300, 400, 500, 600, 700]

const TEMENOS_TOOLS = [
  { src: '/icon/figma.svg', alt: 'Figma' },
  { src: '/icon/gemini.svg', alt: 'Gemini' },
  { src: '/icon/vs-code.svg', alt: 'VS Code' },
  { src: '/icon/chat-gpt.svg', alt: 'ChatGPT' },
  { src: '/icon/antigravity.svg', alt: 'Antigravity' },
  { src: '/icon/git-hub.svg', alt: 'GitHub' },
]

const CELLAR_ROWS = [
  {
    id: 'main-cellar',
    infoSrc: '/images/main.jpg',
    infoAlt: 'MAIN CELLAR 안내',
    photoSrc: '/images/cellar-01.jpg',
    photoAlt: 'MAIN CELLAR 공간',
  },
  {
    id: 'amber-lounge',
    infoSrc: '/images/amber.jpg',
    infoAlt: 'THE AMBER LOUNGE 안내',
    photoSrc: '/images/cellar-02.jpg',
    photoAlt: 'THE AMBER LOUNGE 공간',
  },
  {
    id: 'botanica',
    infoSrc: '/images/botanica.jpg',
    infoAlt: 'BOTANICA 안내',
    photoSrc: '/images/cellar-03.jpg',
    photoAlt: 'BOTANICA 공간',
  },
]


const TEMENOS_SITE_URL = 'https://temenos-house.vercel.app/'
const TEMENOS_DESIGN_URL = 'https://www.figma.com/design/6BRg1AAj1gm7peGDusJJYE/%EA%B0%9C%EC%9D%B8%EC%82%AC%EC%9D%B4%ED%8A%B8?node-id=84-1878&t=tkgDptDCxM9CyWpj-1'
const TEMENOS_PLAN_URL = 'https://www.figma.com/design/6BRg1AAj1gm7peGDusJJYE/%EA%B0%9C%EC%9D%B8%EC%82%AC%EC%9D%B4%ED%8A%B8?node-id=0-1&t=tkgDptDCxM9CyWpj-1'

export function Work02Page({ onBack: _onBack }: Work02PageProps) {
  void _onBack
  const pageRef = useRef<HTMLDivElement>(null)
  const topTrackRef = useRef<HTMLDivElement>(null)
  const bottomTrackRef = useRef<HTMLDivElement>(null)
  const heroActionsRef = useRef<HTMLDivElement>(null)
  const bottomActionsRef = useRef<HTMLDivElement>(null)

  useMagneticButtons(heroActionsRef)
  useMagneticButtons(bottomActionsRef)

  useEffect(() => {
    const pageEl = pageRef.current
    if (!pageEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // 0. KV Hero Entrance
      const heroSection = pageEl.querySelector<HTMLElement>(
        '.work02-hero-section',
      )
      if (heroSection) {
        const heroTitle = heroSection.querySelector('.work02-hero__title')
        const heroSubtitle = heroSection.querySelector('.work02-hero__subtitle')
        const heroActions = heroSection.querySelector('.work02-hero__actions')
        const toolIcons = heroSection.querySelectorAll('.work02-hero__tool-icon')
        const heroCols = heroSection.querySelectorAll(
          '.work02-hero__col, .work02-hero__overview',
        )

        const heroTl = gsap.timeline({ delay: 0.08 })

        const titleEls = [heroTitle, heroSubtitle].filter(Boolean)
        if (titleEls.length > 0) {
          heroTl.fromTo(
            titleEls,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0,
          )
        }

        if (heroActions) {
          heroTl.fromTo(
            heroActions,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.14,
          )
        }

        if (toolIcons.length > 0) {
          heroTl.fromTo(
            toolIcons,
            { y: 20, scale: 0.65, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.55,
              stagger: 0.06,
              ease: 'back.out(1.7)',
              clearProps: 'transform,opacity',
            },
            0.22,
          )
        }

        if (heroCols.length > 0) {
          heroTl.fromTo(
            heroCols,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.3,
          )
        }
      }

      // 1. Brand Guide: Naming, Value, Logo
      const brandGuide = pageEl.querySelector<HTMLElement>(
        '.work02-brand-guide',
      )
      if (brandGuide) {
        const heading = brandGuide.querySelector('.work02-brand-guide__heading')
        const labels = brandGuide.querySelectorAll('.work02-brand-block__label')
        const namingText = brandGuide.querySelector('.work02-naming__text')
        const valueCircles = brandGuide.querySelectorAll(
          '.work02-values__circle',
        )
        const valueCaption = brandGuide.querySelector('.work02-values__caption')
        const logoSvg = brandGuide.querySelector('.work02-logo-grid-svg')
        const logoCaption = brandGuide.querySelector(
          '.work02-logo-showcase__caption',
        )

        const guideTextTargets = [
          heading,
          ...Array.from(labels),
          namingText,
        ].filter(Boolean)
        if (guideTextTargets.length > 0) {
          gsap.fromTo(
            guideTextTargets,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: brandGuide,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        if (valueCircles.length > 0) {
          gsap.fromTo(
            valueCircles,
            { y: 32, scale: 0.55, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.75,
              stagger: 0.11,
              delay: 0.15,
              ease: 'back.out(1.8)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work02-values',
                start: 'top 85%',
                once: true,
              },
            },
          )
        }

        if (valueCaption) {
          gsap.fromTo(
            valueCaption,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              delay: 0.25,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work02-values',
                start: 'top 85%',
                once: true,
              },
            },
          )
        }

        if (logoSvg) {
          gsap.fromTo(
            logoSvg,
            { y: 24, scale: 0.88, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              delay: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work02-logo-showcase',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

        if (logoCaption) {
          gsap.fromTo(
            logoCaption,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              delay: 0.24,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work02-logo-showcase',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }
      }

      // 2. Brand Color & Typography
      const colorGraphic = pageEl.querySelector<HTMLElement>(
        '.work02-color-graphic',
      )
      if (colorGraphic) {
        const heading = colorGraphic.querySelector('.work02-brand-guide__heading')
        const labels = colorGraphic.querySelectorAll('.work02-brand-block__label')
        const swatches = colorGraphic.querySelectorAll('.work02-color-swatch')
        const caption = colorGraphic.querySelector(
          '.work02-color-graphic__caption',
        )
        const typoGroups = colorGraphic.querySelectorAll('.work02-typo-group')
        const typoWeights = colorGraphic.querySelectorAll(
          '.work02-typo-weights li',
        )

        const headerEls = [heading, ...Array.from(labels)].filter(Boolean)
        if (headerEls.length > 0) {
          gsap.fromTo(
            headerEls,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: colorGraphic,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        if (swatches.length > 0) {
          gsap.fromTo(
            swatches,
            {
              y: 28,
              scaleY: 0.35,
              opacity: 0,
              transformOrigin: 'bottom center',
            },
            {
              y: 0,
              scaleY: 1,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work02-color-layout',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

        if (caption) {
          gsap.fromTo(
            caption,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              delay: 0.2,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: caption,
                start: 'top 88%',
                once: true,
              },
            },
          )
        }

        if (typoGroups.length > 0) {
          gsap.fromTo(
            typoGroups,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work02-typo-list',
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

        if (typoWeights.length > 0) {
          gsap.fromTo(
            typoWeights,
            { x: -18, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.06,
              delay: 0.2,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.work02-typo-weights',
                start: 'top 86%',
                once: true,
              },
            },
          )
        }
      }

      // 3. THE HOUSE (keep .work02-marquee__track marquee untouched)
      const houseSection = pageEl.querySelector<HTMLElement>('.work02-house')
      if (houseSection) {
        const heading = houseSection.querySelector('.work02-house__heading')
        const descParas = houseSection.querySelectorAll('.work02-house__desc p')
        const marquee = houseSection.querySelector('.work02-marquee')

        const textTargets = [heading, ...Array.from(descParas)].filter(Boolean)
        if (textTargets.length > 0) {
          gsap.fromTo(
            textTargets,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: houseSection,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        if (marquee) {
          gsap.fromTo(
            marquee,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              delay: 0.15,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: marquee,
                start: 'top 88%',
                once: true,
              },
            },
          )
        }
      }

      // 4. SERVICE: Shala & Cellar
      const serviceSection = pageEl.querySelector<HTMLElement>(
        '.work02-service',
      )
      if (serviceSection) {
        const shalaCell = serviceSection.querySelector(
          '.work02-service__cell--shala',
        )
        if (shalaCell) {
          const header = shalaCell.querySelector('.work02-service__cell-header')
          const frames = shalaCell.querySelectorAll('.work02-shala__frame')
          const descParas = shalaCell.querySelectorAll('.work02-shala__desc p')

          if (header) {
            gsap.fromTo(
              header,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: shalaCell,
                  start: 'top 82%',
                  once: true,
                },
              },
            )
          }

          if (frames.length > 0) {
            gsap.fromTo(
              frames,
              { y: 36, scale: 0.94, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.82,
                stagger: 0.14,
                delay: 0.1,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: shalaCell,
                  start: 'top 82%',
                  once: true,
                },
              },
            )
          }

          if (descParas.length > 0) {
            gsap.fromTo(
              descParas,
              { y: 24, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.72,
                stagger: 0.11,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: '.work02-shala__desc',
                  start: 'top 86%',
                  once: true,
                },
              },
            )
          }
        }

        const cellarCell = serviceSection.querySelector(
          '.work02-service__cell--cellar',
        )
        if (cellarCell) {
          const header = cellarCell.querySelector(
            '.work02-service__cell-header',
          )
          const cards = cellarCell.querySelectorAll('.work02-cellar__card')
          const descParas = cellarCell.querySelectorAll(
            '.work02-cellar__desc p',
          )

          if (header) {
            gsap.fromTo(
              header,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                delay: 0.08,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: cellarCell,
                  start: 'top 82%',
                  once: true,
                },
              },
            )
          }

          if (cards.length > 0) {
            gsap.fromTo(
              cards,
              { y: 36, scale: 0.94, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.82,
                stagger: 0.12,
                delay: 0.14,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: '.work02-cellar__cards',
                  start: 'top 84%',
                  once: true,
                },
              },
            )
          }

          if (descParas.length > 0) {
            gsap.fromTo(
              descParas,
              { y: 24, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.72,
                stagger: 0.11,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: '.work02-cellar__desc',
                  start: 'top 86%',
                  once: true,
                },
              },
            )
          }
        }
      }

      // 5. Mockup & Bottom Actions
      const mockupSection = pageEl.querySelector<HTMLElement>('.work02-mockup')
      if (mockupSection) {
        const mockupImg = mockupSection.querySelector('.work02-mockup__image')
        const bottomActions = mockupSection.querySelector(
          '.work02-bottom-actions',
        )

        if (mockupImg) {
          gsap.fromTo(
            mockupImg,
            { y: 52, scale: 0.93, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.92,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: mockupSection,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        if (bottomActions) {
          gsap.fromTo(
            bottomActions,
            { y: 30, scale: 0.94, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.75,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: bottomActions,
                start: 'top 90%',
                once: true,
              },
            },
          )
        }
      }
    }, pageEl)

    ScrollTrigger.refresh()

    return () => {
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    const setupRowMarquee = (
      trackEl: HTMLDivElement | null,
      direction: 'left' | 'right',
    ) => {
      if (!trackEl) return () => { }

      const getDuration = () => {
        const isMobile = window.innerWidth <= 820
        const marqueeSpeed = isMobile ? 78 : 42
        const minDuration = isMobile ? 10 : 20
        const loopDistance = trackEl.scrollWidth / 2
        return Math.max(loopDistance / marqueeSpeed, minDuration)
      }

      const tween = gsap.fromTo(
        trackEl,
        { xPercent: direction === 'right' ? -50 : 0 },
        {
          xPercent: direction === 'right' ? 0 : -50,
          duration: getDuration(),
          ease: 'none',
          repeat: -1,
        },
      )

      const resizeObserver = new ResizeObserver(() => {
        tween.duration(getDuration())
      })
      resizeObserver.observe(trackEl)

      const rowEl = trackEl.parentElement
      let startX = 0
      let startY = 0
      let startProgress = 0
      let isHorizontalDrag: boolean | null = null

      const handleTouchStart = (event: TouchEvent) => {
        if (event.touches.length !== 1) return
        startX = event.touches[0].clientX
        startY = event.touches[0].clientY
        startProgress = tween.progress()
        isHorizontalDrag = null
        tween.pause()
      }

      const handleTouchMove = (event: TouchEvent) => {
        if (event.touches.length !== 1) return
        const dx = event.touches[0].clientX - startX
        const dy = event.touches[0].clientY - startY

        if (isHorizontalDrag === null && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) {
          isHorizontalDrag = Math.abs(dx) >= Math.abs(dy)
        }

        if (!isHorizontalDrag) return

        event.preventDefault()
        const loopDistance = trackEl.scrollWidth / 2 || 1
        const deltaProgress = (direction === 'right' ? dx : -dx) / loopDistance
        const nextProgress = (((startProgress + deltaProgress) % 1) + 1) % 1
        tween.progress(nextProgress)
      }

      const handleTouchEnd = () => {
        isHorizontalDrag = null
        tween.play()
      }

      rowEl?.addEventListener('touchstart', handleTouchStart, { passive: true })
      rowEl?.addEventListener('touchmove', handleTouchMove, { passive: false })
      rowEl?.addEventListener('touchend', handleTouchEnd, { passive: true })
      rowEl?.addEventListener('touchcancel', handleTouchEnd, { passive: true })

      return () => {
        rowEl?.removeEventListener('touchstart', handleTouchStart)
        rowEl?.removeEventListener('touchmove', handleTouchMove)
        rowEl?.removeEventListener('touchend', handleTouchEnd)
        rowEl?.removeEventListener('touchcancel', handleTouchEnd)
        resizeObserver.disconnect()
        gsap.killTweensOf(tween)
        tween.kill()
      }
    }

    const cleanupTop = setupRowMarquee(topTrackRef.current, 'right')
    const cleanupBottom = setupRowMarquee(bottomTrackRef.current, 'left')

    return () => {
      cleanupTop()
      cleanupBottom()
    }
  }, [])
  return (
    <div ref={pageRef} className="work02-page">
      <section
        className="work02-hero-section"
        aria-label="work 02"
        data-header-theme="charcoal"
      >
        <div className="work02-hero-bg" aria-hidden="true" />
        <div className="work02-hero-scrim" aria-hidden="true" />

        <div className="work02-hero-inner">
          <div className="work02-page__topbar" aria-hidden="true" />

          <div className="work02-hero">
            <div className="work02-hero__info">
              <div className="work02-hero__header">
                <h1 className="work02-hero__title">TEMENOS</h1>
                <p className="work02-hero__subtitle">
                  프라이빗 웰니스 하우스 테메노스
                </p>
                <div
                  ref={heroActionsRef}
                  className="work02-hero__actions"
                  aria-label="TEMENOS links"
                >
                  {[
                    { label: 'Web', url: TEMENOS_SITE_URL },
                    { label: 'Figma', url: TEMENOS_DESIGN_URL },
                    { label: 'Proposal', url: TEMENOS_PLAN_URL },
                  ].map(({ label, url }) => (
                    <span key={label} data-magnetic-zone>
                      <a
                        href={url || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work02-hero__action"
                        aria-disabled={!url}
                        data-magnetic-btn
                      >
                        {label}
                        <svg
                          className="work02-hero__action-arrow"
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
                  ))}
                </div>
              </div>

              <div className="work02-hero__footer">
                <div className="work02-hero__tools" aria-label="사용 툴">
                  {TEMENOS_TOOLS.map((tool) => (
                    <img
                      key={tool.src}
                      src={tool.src}
                      alt={tool.alt}
                      className="work02-hero__tool-icon"
                      draggable={false}
                    />
                  ))}
                </div>

                <div className="work02-hero__bottom">
                  <div className="work02-hero__col work02-hero__col--date">
                    <div className="work02-hero__date-group">
                      <h2 className="work02-hero__label">DATE</h2>
                      <p className="work02-hero__meta">2026.11 - 2026.12</p>
                    </div>

                    <div className="work02-hero__date-group">
                      <p className="work02-hero__meta">100% (Personal Project)</p>
                    </div>
                  </div>

                  <div className="work02-hero__overview">
                    <h2 className="work02-hero__label">OVERVIEW</h2>
                    <p className="work02-hero__overview-text">
                      테메노스는 숲과 자연석, 은은한 빛이 어우러지는 공간 속에서
                      <br />
                      온전한 쉼과 감각의 회복을 제안하는 프라이빗 웰니스 부티크 리조트입니다.
                    </p>
                    <p className="work02-hero__overview-text">
                      HOUSE와 SHALA, CELLAR와 객실로 이어지는 차분한 흐름 속에서
                      <br />
                      자연의 온기와 고요한 여백을 온전히 경험할 수 있도록 설계했습니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="work02-detail"
        aria-label="work 02 detail"
        data-header-theme="olive"
      >
        <div className="work02-detail__inner">
          <div className="work02-brand-guide">
            <h2 className="work02-brand-guide__heading">BRAND GUIDE</h2>

            <div className="work02-brand-guide__grid">
              <div className="work02-brand-guide__left">
                <div className="work02-brand-block">
                  <h3 className="work02-brand-block__label">Naming</h3>
                  <p className="work02-naming__text">
                    <strong>
                      TEMENOS(테메노스)는 고대 그리스어 ‘성역’에서 비롯된 이름
                    </strong>
                    으로,
                    <br />
                    자연의 리듬과 고요한 여백이 머무는 특별한 웰니스 공간을
                    뜻합니다.
                    <br />
                    숲과 빛, 정제된 건축이 어우러진 곳에서 깊은 사색과 회복의
                    시간을 전합니다.
                  </p>
                </div>

                <div className="work02-brand-block">
                  <h3 className="work02-brand-block__label">Value</h3>
                  <ul className="work02-values" aria-label="Brand Values">
                    {BRAND_VALUES.map((value) => (
                      <li key={value} className="work02-values__circle">
                        <span>{value}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="work02-values__caption">
                    자연의 고요함 속에서 온전한 쉼과 균형을 전하는 브랜드입니다.
                  </p>
                </div>
              </div>

              <div className="work02-brand-guide__right">
                <div className="work02-brand-block work02-brand-block--logo">
                  <h3 className="work02-brand-block__label">Logo</h3>
                  <div className="work02-logo-showcase">
                    <svg
                      className="work02-logo-grid-svg"
                      viewBox="-44 -36 802 182"
                      fill="none"
                      aria-label="TEMENOS Logo Grid"
                    >
                      {LOGO_GRID_Y.map((y) => (
                        <line
                          key={`y-${y}`}
                          x1="-44"
                          y1={y}
                          x2="758"
                          y2={y}
                          className="work02-logo-grid-line"
                        />
                      ))}
                      {LOGO_GRID_X.map((x) => (
                        <line
                          key={`x-${x}`}
                          x1={x}
                          y1="-36"
                          x2={x}
                          y2="146"
                          className="work02-logo-grid-line"
                        />
                      ))}
                      <path d={TEMENOS_LOGO_PATH} fill="#20201D" />
                    </svg>
                    <p className="work02-logo-showcase__caption">
                      일정한 비례감이 주는 단단한 안정감으로 공간의 균형을
                      잡았습니다.
                      <br />
                      군더더기 없는 선의 흐름 속에 고요하고 편안한 휴식의 순간을
                      담았습니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="work02-color-graphic">
            <h2 className="work02-brand-guide__heading">BRAND GUIDE</h2>

            <div className="work02-color-graphic__grid">
              <div className="work02-brand-block work02-color-graphic__left">
                <h3 className="work02-brand-block__label">Brand Color</h3>

                <div className="work02-color-content">
                  <div
                    className="work02-color-layout"
                    aria-label="Brand Color Palette"
                  >
                    {BRAND_COLORS.map((hex) => (
                      <div
                        key={hex}
                        className="work02-color-swatch"
                        title={hex}
                      >
                        <span
                          className="work02-color-swatch__fill"
                          style={{ backgroundColor: hex }}
                        />
                      </div>
                    ))}
                  </div>

                  <p className="work02-color-graphic__caption">
                    숲과 자연석의 감각을 담은 차분한 웜 어스 컬러 팔레트를
                    적용했습니다.
                    <br />
                    자극을 덜어낸 은은하고 깊은 색감의 조화로, 테메노스가 지향하는
                    <br />
                    <strong>고요한 여운과 온전한 휴식을 표현</strong>했습니다.
                  </p>
                </div>
              </div>

              <div className="work02-color-graphic__right">
                <div className="work02-brand-block">
                  <h3 className="work02-brand-block__label">Typography</h3>

                  <div className="work02-typo-list">
                    <div className="work02-typo-group">
                      <p className="work02-typo-sample work02-typo-sample--en">
                        Nothing More Than the Whispering Green.
                      </p>
                      <div className="work02-typo-meta">
                        <span className="work02-typo-meta__role">
                          브랜드 영문 폰트
                        </span>
                        <span className="work02-typo-meta__name">Aboreto</span>
                      </div>
                    </div>

                    <div className="work02-typo-group work02-typo-group--ko">
                      <ul
                        className="work02-typo-weights"
                        aria-label="Pretendard Font Weights"
                      >
                        {TYPO_WEIGHTS.map((weight) => (
                          <li
                            key={weight}
                            className="work02-typo-sample work02-typo-sample--ko"
                            style={{ fontWeight: weight }}
                          >
                            오직 속삭이는 초록만이 머무는 곳
                          </li>
                        ))}
                      </ul>

                      <div className="work02-typo-meta">
                        <span className="work02-typo-meta__role">한글 폰트</span>
                        <span className="work02-typo-meta__name">
                          Pretendard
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

      <section
        className="work02-house"
        aria-label="THE HOUSE"
        data-header-theme="light"
      >
        <div className="work02-house__inner">
          <h2 className="work02-house__heading">THE HOUSE</h2>
          <div className="work02-house__desc">
            <p>
              TEMENOS는 단순한 숙박 공간이 아니라, 일상의 소음에서 벗어나{' '}
              <strong>
                온전한 쉼과
                <br />
                감각의 회복을 마주하는 프라이빗 웰니스 성소
              </strong>
              입니다.
            </p>
            <p>
              숲과 자연석, 은은한 빛이 어우러지는 정제된 여백 속에서 머무는 모든 순간이
              <br />
              깊은 사색과 평온한 기억으로 스며듭니다.
            </p>
            <p>
              &ldquo;Nothing More Than the Whispering Green&rdquo;이라는 슬로건 아래,
              <br />
              오직 자연의 속삭임과 고요한 휴식만이 남는 시간을 제안합니다.
            </p>
          </div>
        </div>

        <div className="work02-marquee">
          <div className="work02-marquee__row">
            <div ref={topTrackRef} className="work02-marquee__track">
              {[...HOUSE_TOP_SLIDES, ...HOUSE_TOP_SLIDES].map((src, idx) => (
                <div key={`top-${idx}`} className="work02-marquee__item">
                  <div className="work02-marquee__frame">
                    <img
                      src={src}
                      alt=""
                      className="work02-marquee__img"
                      draggable={false}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="work02-marquee__row">
            <div ref={bottomTrackRef} className="work02-marquee__track">
              {[...HOUSE_BOTTOM_SLIDES, ...HOUSE_BOTTOM_SLIDES].map((src, idx) => (
                <div key={`bottom-${idx}`} className="work02-marquee__item">
                  <div className="work02-marquee__frame">
                    <img
                      src={src}
                      alt=""
                      className="work02-marquee__img"
                      draggable={false}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="work02-service"
        aria-label="SERVICE"
        data-header-theme="charcoal"
      >
        <div className="work02-service__grid">
          <div className="work02-service__cell work02-service__cell--shala">
            <div className="work02-service__cell-header">
              <h2 className="work02-service__heading">SERVICE</h2>
              <h3 className="work02-service__sub">Shala</h3>
            </div>

            <div className="work02-shala__images">
              <div className="work02-shala__frame">
                <img
                  src="/images/shala02.jpg"
                  alt="SHALA 요가 공간 1"
                  className="work02-shala__img"
                  draggable={false}
                />
              </div>
              <div className="work02-shala__frame">
                <img
                  src="/images/shala03.jpg"
                  alt="SHALA 요가 공간 2"
                  className="work02-shala__img"
                  draggable={false}
                />
              </div>
            </div>

            <div className="work02-shala__desc">
              <p>
                SHALA는 일상의 분주함과 소음에서 벗어나,
                <br />
                오직 자신의 호흡과 내면의 평온에 온전히 집중할 수 있도록 돕는
                요가 및 웰니스 공간입니다.
              </p>
              <p>
                산스크리트어로 &lsquo;집&rsquo;을 뜻하는 이름처럼 누구에게나
                편안하고 안전한 안식처가 되어주며,
                <br />
                차분한 분위기 속에서 스스로의 몸을 깊이 이해하고 존중하는 시간을
                제안합니다.
              </p>
              <p>
                단순한 운동을 넘어, 몸과 마음의 진정한 균형을 되찾고
                <br />
                건강한 삶을 가꾸어 가는 특별한 여정을 함께합니다.
              </p>
            </div>
          </div>

          <div className="work02-service__cell work02-service__cell--cellar">
            <div className="work02-service__cell-header">
              <span
                className="work02-service__heading work02-service__heading--spacer"
                aria-hidden="true"
              >
                SERVICE
              </span>
              <h3 className="work02-service__sub">Cellar</h3>
            </div>
            <div className="work02-cellar__cards">
              {CELLAR_ROWS.map((row) => (
                <div key={row.id} className="work02-cellar__card">
                  <img
                    src={row.infoSrc}
                    alt={row.infoAlt}
                    className="work02-cellar__img"
                    draggable={false}
                  />
                </div>
              ))}
            </div>

            <div className="work02-cellar__desc">
              <p>
                CELLAR는 시간의 깊이와 자연의 풍미가 오롯이 담긴 와인을 엄선하여 선보이는
                <br />
                프라이빗 와인 저장고이자 테이스팅 공간입니다.
              </p>
              <p>
                최적의 온도와 습도 속에서 섬세하게 숙성된 빈티지 와인부터,
                <br />
                쉽게 만나기 힘든 희귀한 레이블까지 폭넓은 컬렉션을 갖추고 있습니다.
              </p>
              <p>
                차분하고 아늑한 조명 아래에서 소믈리에의 세심한 페어링 제안을 받으며,
                <br />
                한 모금의 와인이 선사하는 여운과 깊은 휴식을 온전히 누려보세요.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="work02-mockup"
        aria-label="TEMENOS Mobile Mockup"
        data-header-theme="light"
      >
        <div className="work02-mockup__inner">
          <div className="work02-mockup__stage">
            <img
              src="/images/temenos-mobile.png"
              alt="TEMENOS 모바일 목업"
              className="work02-mockup__image"
              draggable={false}
            />
          </div>

          <div
            ref={bottomActionsRef}
            className="work02-bottom-actions"
            aria-label="TEMENOS links"
          >
            {[
              { label: 'Web', url: TEMENOS_SITE_URL },
              { label: 'Figma', url: TEMENOS_DESIGN_URL },
              { label: 'Proposal', url: TEMENOS_PLAN_URL },
            ].map(({ label, url }) => (
              <span key={label} data-magnetic-zone>
                <a
                  href={url || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work02-hero__action"
                  aria-disabled={!url}
                  data-magnetic-btn
                >
                  {label}
                  <svg
                    className="work02-hero__action-arrow"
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
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
