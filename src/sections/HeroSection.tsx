import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { InteractiveFolder } from '../components/common/InteractiveFolder'
import { HERO_FOLDERS } from '../data/heroFolders'
import './HeroSection.css'

const TITLE_LETTERS = 'Portfolio'.split('')
const HOVER_COLORS = ['#FADC85', '#A2CEF0', '#BFEA98', '#F66692', '#CC87FF']
const PARALLAX_DEPTHS = [18, 28, 22, 32, 20, 26, 24, 30, 22]

interface HeroSectionProps {
  onSelectFolder: (folderId: string) => void
}

export function HeroSection({ onSelectFolder }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    const letters = sectionEl.querySelectorAll<HTMLSpanElement>('.hero-section__letter')
    const folders = sectionEl.querySelectorAll<HTMLButtonElement>('.hero-folder')
    const floats = sectionEl.querySelectorAll<HTMLSpanElement>('.hero-folder__float')

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      tl.fromTo(
        letters,
        {
          y: 72,
          scale: 0.85,
          opacity: 0,
          rotation: () => gsap.utils.random(-12, 12),
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 0.8,
          stagger: 0.045,
          ease: 'back.out(1.8)',
        },
      ).fromTo(
        folders,
        {
          y: 36,
          scale: 0.5,
          opacity: 0,
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'back.out(1.8)',
        },
        '-=0.45',
      )

      floats.forEach((floatEl, idx) => {
        gsap.to(floatEl, {
          y: idx % 2 === 0 ? -15 : -19,
          x: idx % 2 === 0 ? 8 : -8,
          rotation: idx % 2 === 0 ? 3.5 : -3.5,
          duration: 2.2 + (idx % 4) * 0.25,
          delay: 0.15 + (idx % 4) * 0.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })
    }, sectionEl)

    // Mouse-reactive depth parallax for folders
    const quickMovers = Array.from(folders).map((folderEl, idx) => ({
      depth: PARALLAX_DEPTHS[idx % PARALLAX_DEPTHS.length],
      xTo: gsap.quickTo(folderEl, 'x', { duration: 0.7, ease: 'power3.out' }),
      yTo: gsap.quickTo(folderEl, 'y', { duration: 0.7, ease: 'power3.out' }),
    }))

    const handleMouseMove = (event: MouseEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5
      const ny = event.clientY / window.innerHeight - 0.5

      quickMovers.forEach(({ depth, xTo, yTo }) => {
        xTo(nx * depth)
        yTo(ny * depth)
      })
    }

    const handleMouseLeave = () => {
      quickMovers.forEach(({ xTo, yTo }) => {
        xTo(0)
        yTo(0)
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      ctx.revert()
    }
  }, [])

  const handleLetterEnter = (el: HTMLSpanElement, index: number) => {
    const hoverColor = HOVER_COLORS[index % HOVER_COLORS.length]
    gsap.set(el, { color: hoverColor })
    gsap.to(el, {
      y: -18,
      scale: 1.1,
      rotation: gsap.utils.random(-8, 8),
      duration: 0.28,
      ease: 'back.out(2)',
      overwrite: 'auto',
    })
  }

  const handleLetterLeave = (el: HTMLSpanElement) => {
    gsap.set(el, { color: '#111111' })
    gsap.to(el, {
      y: 0,
      scale: 1,
      rotation: 0,
      duration: 0.4,
      ease: 'elastic.out(1, 0.45)',
      overwrite: 'auto',
    })
  }

  const handleScrollDown = () => {
    const emailSection = document.querySelector('.kv-email')
    emailSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section ref={sectionRef} className="hero-section" aria-label="Portfolio Title">
      <h2 className="hero-section__title" aria-label="Portfolio">
        {TITLE_LETTERS.map((char, index) => (
          <span
            key={`${char}-${index}`}
            className="hero-section__letter"
            aria-hidden="true"
            onMouseEnter={(e) => handleLetterEnter(e.currentTarget, index)}
            onMouseLeave={(e) => handleLetterLeave(e.currentTarget)}
          >
            {char}
          </span>
        ))}
      </h2>

      <div className="hero-folders">
        {HERO_FOLDERS.map((folder) => (
          <button
            key={folder.id}
            type="button"
            className={`hero-folder ${folder.positionClass}`}
            aria-label={folder.label}
            data-tooltip-bg={folder.palette.tooltipBg}
            data-tooltip-stroke={folder.palette.tooltipStroke}
            onClick={() => onSelectFolder(folder.id)}
          >
            <span className="hero-folder__float">
              <InteractiveFolder
                palette={folder.palette}
                previewImages={folder.previewImages}
                paperVariant={
                  folder.id === 'folder-9'
                    ? 'about'
                    : folder.id === 'folder-6'
                      ? 'fitcalc'
                      : folder.id === 'folder-7'
                        ? 'petcare'
                        : undefined
                }
              />
              <span className="hero-folder__label">{folder.label}</span>
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="hero-scroll"
        aria-label="Scroll down"
        onClick={handleScrollDown}
      >
        <span className="hero-scroll__label">Scroll down</span>
        <svg
          className="hero-scroll__icon"
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 2.5V11.5M7 11.5L3.25 7.75M7 11.5L10.75 7.75"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </section>
  )
}
