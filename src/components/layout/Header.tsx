import { useEffect, useRef, useState } from 'react'
import { HERO_FOLDERS } from '../../data/heroFolders'
import './Header.css'

interface HeaderProps {
  activeFolderId: string | null
  onSelectFolder: (folderId: string | null) => void
}

export function Header({ activeFolderId, onSelectFolder }: HeaderProps) {
  const [isHidden, setIsHidden] = useState(false)
  const lastScrollYRef = useRef(0)
  const isKv = activeFolderId === null

  useEffect(() => {
    lastScrollYRef.current = window.scrollY

    const handleScroll = () => {
      const currentY = window.scrollY

      if (isKv || currentY <= 20) {
        setIsHidden(false)
        lastScrollYRef.current = currentY
        return
      }

      if (currentY > lastScrollYRef.current && currentY > 60) {
        setIsHidden(true)
      } else if (currentY < lastScrollYRef.current) {
        setIsHidden(false)
      }

      lastScrollYRef.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isKv])

  return (
    <header
      className={`site-header ${!isKv && isHidden ? 'site-header--hidden' : ''}`}
    >
      <div className="site-header__inner">
        <div className="site-header__spacer" aria-hidden="true" />

        <button
          type="button"
          className="site-header__brand"
          onClick={() => onSelectFolder(null)}
        >
          Jiyoon’s Portfolio
        </button>

        <nav className="site-header__nav" aria-label="Portfolio Navigation">
          {HERO_FOLDERS.map((folder) => (
            <button
              key={folder.id}
              type="button"
              className={`site-header__link ${
                activeFolderId === folder.id ? 'site-header__link--active' : ''
              }`}
              onClick={() => onSelectFolder(folder.id)}
            >
              {folder.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="site-header__divider" aria-hidden="true" />
    </header>
  )
}
