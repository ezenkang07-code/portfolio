import { useEffect, useState } from 'react'
import './CustomCursor.css'

interface FolderTooltipColors {
  bg: string
  stroke: string
}

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)
  const [folderColors, setFolderColors] = useState<FolderTooltipColors | null>(null)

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

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('click', handleClick)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('click', handleClick)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className="custom-cursor"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
      aria-hidden="true"
    >
      <img
        src="/icon/cursor.svg"
        alt=""
        className="custom-cursor__image"
        draggable={false}
      />

      {folderColors && (
        <span
          className="custom-cursor__badge"
          style={{
            backgroundColor: folderColors.bg,
            borderColor: folderColors.stroke,
            color: folderColors.stroke,
          }}
        >
          click folder !
        </span>
      )}
    </div>
  )
}
