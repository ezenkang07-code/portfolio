import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

interface TooltipBadge {
  text: string
  bg: string
  stroke: string
}

const DARK_THEMES = new Set([
  'espresso',
  'charcoal',
  'melloway-dark',
  'graphite',
  'slate-blue',
  'dark',
])

function isDarkBackground(targetEl: HTMLElement | null): boolean {
  let el: HTMLElement | null = targetEl

  while (el && el !== document.documentElement) {
    const bg = window.getComputedStyle(el).backgroundColor
    const match = bg.match(
      /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/,
    )

    if (match) {
      const r = Number(match[1])
      const g = Number(match[2])
      const b = Number(match[3])
      const a = match[4] !== undefined ? Number(match[4]) : 1

      if (a >= 0.45) {
        const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
        return luminance < 0.52
      }
    }

    el = el.parentElement
  }

  const themedEl = targetEl?.closest<HTMLElement>('[data-header-theme]')
  const theme = themedEl?.dataset.headerTheme
  if (theme && DARK_THEMES.has(theme)) {
    return true
  }

  return false
}

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef({ x: -100, y: -100 })
  const currentRef = useRef({ x: -100, y: -100 })
  const hasMovedRef = useRef(false)
  const rafRef = useRef<number | null>(null)
  const copiedTimerRef = useRef<number | null>(null)

  const [visible, setVisible] = useState(false)
  const [isInteractive, setIsInteractive] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [isDarkBg, setIsDarkBg] = useState(false)
  const [folderColors, setFolderColors] = useState<Omit<TooltipBadge, 'text'> | null>(null)
  const [copiedBadge, setCopiedBadge] = useState(false)

  useEffect(() => {
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (isCoarsePointer) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const updateTransform = (x: number, y: number) => {
      const el = cursorRef.current
      if (!el) return
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    const tick = () => {
      const target = targetRef.current
      const current = currentRef.current
      const ease = prefersReducedMotion ? 1 : 0.48

      current.x += (target.x - current.x) * ease
      current.y += (target.y - current.y) * ease

      updateTransform(current.x, current.y)

      if (
        Math.abs(target.x - current.x) > 0.05 ||
        Math.abs(target.y - current.y) > 0.05
      ) {
        rafRef.current = window.requestAnimationFrame(tick)
      } else {
        current.x = target.x
        current.y = target.y
        updateTransform(current.x, current.y)
        rafRef.current = null
      }
    }

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick)
      }
    }

    const handleMouseMove = (event: MouseEvent) => {
      targetRef.current = { x: event.clientX, y: event.clientY }

      if (!hasMovedRef.current) {
        hasMovedRef.current = true
        currentRef.current = { x: event.clientX, y: event.clientY }
        updateTransform(event.clientX, event.clientY)
      } else {
        startLoop()
      }

      setVisible(true)

      const targetEl = event.target as HTMLElement | null
      const interactiveEl = targetEl?.closest<HTMLElement>(
        'a, button, [role="button"], input, textarea, select, label',
      )
      setIsInteractive(Boolean(interactiveEl))
      setIsDarkBg(isDarkBackground(targetEl))

      const folderEl = targetEl?.closest<HTMLElement>('.hero-folder')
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

    const handleMouseDown = () => setIsPressed(true)
    const handleMouseUp = () => setIsPressed(false)

    const handleMouseLeave = () => {
      setVisible(false)
      setIsPressed(false)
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
        targetRef.current = { x: customEvent.detail.x, y: customEvent.detail.y }
        startLoop()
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
    window.addEventListener('mousedown', handleMouseDown, { passive: true })
    window.addEventListener('mouseup', handleMouseUp, { passive: true })
    window.addEventListener('click', handleClick)
    window.addEventListener('portfolio-email-copied', handleEmailCopied)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('click', handleClick)
      window.removeEventListener('portfolio-email-copied', handleEmailCopied)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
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

  const pointerClass = [
    'custom-cursor__pointer',
    isInteractive ? 'custom-cursor__pointer--interactive' : '',
    isPressed ? 'custom-cursor__pointer--pressed' : '',
    isDarkBg ? 'custom-cursor__pointer--light' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor${visible ? ' custom-cursor--visible' : ''}`}
      aria-hidden="true"
    >
      <img
        src="/icon/cursor.svg"
        alt=""
        className={pointerClass}
        draggable={false}
      />

      {badge && (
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
      )}
    </div>
  )
}
