import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

interface TooltipBadge {
  text: string
  bg: string
  stroke: string
}

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)
  const [folderColors, setFolderColors] = useState<Omit<TooltipBadge, 'text'> | null>(null)
  const [copiedBadge, setCopiedBadge] = useState(false)
  const copiedTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY })
      setVisible(true)

      const folderEl = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        '.hero-folder',
      )

      if (
        folderEl &&
        folderEl.dataset.tooltipBg &&
        folderEl.dataset.tooltipStroke
      ) {
        setFolderColors({
          bg: folderEl.dataset.tooltipBg,
          stroke: folderEl.dataset.tooltipStroke,
        })
      } else {
        setFolderColors(null)
      }
    }

    const handleMouseLeave = () => {
      setVisible(false)
      setFolderColors(null)
    }

    const handleClick = () => {
      setFolderColors(null)
    }

    const handleEmailCopied = (event: Event) => {
      const customEvent = event as CustomEvent<{ x?: number; y?: number }>
      if (
        typeof customEvent.detail?.x === 'number' &&
        typeof customEvent.detail?.y === 'number'
      ) {
        setPosition({ x: customEvent.detail.x, y: customEvent.detail.y })
      }
      setVisible(true)
      setCopiedBadge(true)
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current)
      }
      copiedTimerRef.current = window.setTimeout(() => {
        setCopiedBadge(false)
        copiedTimerRef.current = null
      }, 1800)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('click', handleClick)
    window.addEventListener('portfolio-email-copied', handleEmailCopied)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('click', handleClick)
      window.removeEventListener('portfolio-email-copied', handleEmailCopied)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current)
      }
    }
  }, [])

  const badge: TooltipBadge | null = copiedBadge
    ? {
        text: 'Copied !',
        bg: '#FFFFFF',
        stroke: '#111111',
      }
    : folderColors
      ? {
          text: 'click folder !',
          bg: folderColors.bg,
          stroke: folderColors.stroke,
        }
      : null

  if (!visible || !badge) return null

  return (
    <div
      className="custom-cursor"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
      aria-hidden="true"
    >
      <span
        className="custom-cursor__badge"
        style={{
          backgroundColor: badge.bg,
          borderColor: badge.stroke,
          color: badge.stroke,
        }}
      >
        {badge.text}
      </span>
    </div>
  )
}
