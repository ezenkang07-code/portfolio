import { useEffect, useRef, useState } from 'react'
import { HERO_FOLDERS } from '../../data/heroFolders'
import { scrollToTop } from '../../hooks/useSmoothScroll'
import './Header.css'

interface HeaderProps {
  activeFolderId: string | null
  onSelectFolder: (folderId: string | null) => void
}

type GlassTheme =
  | 'light'
  | 'sky'
  | 'dark'
  | 'ice'
  | 'charcoal'
  | 'graphite'
  | 'olive'

const ABOUT_FOLDER = HERO_FOLDERS.find((item) => item.id === 'folder-1')
const WORK_FOLDERS = HERO_FOLDERS.filter((item) => item.id !== 'folder-1')

export function Header({ activeFolderId, onSelectFolder }: HeaderProps) {
  const [isHidden, setIsHidden] = useState(false)
  const [isAtTop, setIsAtTop] = useState(true)
  const [isWorkOpen, setIsWorkOpen] = useState(false)
  const [work04Section, setWork04Section] = useState<GlassTheme>('sky')
  const [themedSection, setThemedSection] = useState<GlassTheme>('charcoal')
  const headerRef = useRef<HTMLElement>(null)
  const workMenuRef = useRef<HTMLDivElement>(null)
  const lastScrollYRef = useRef(0)
  const isKv = activeFolderId === null
  const isWorkActive = WORK_FOLDERS.some((item) => item.id === activeFolderId)

  useEffect(() => {
    if (!isWorkOpen) return

    const handlePointerDown = (event: MouseEvent) => {
      if (
        workMenuRef.current &&
        !workMenuRef.current.contains(event.target as Node)
      ) {
        setIsWorkOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsWorkOpen(false)
      }
    }

    window.addEventListener('mousedown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('mousedown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isWorkOpen])

  useEffect(() => {
    lastScrollYRef.current = window.scrollY

    const updateGlassContext = () => {
      setIsAtTop(window.scrollY <= 20)
      const headerHeight = headerRef.current?.offsetHeight ?? 60
      const probeY = headerHeight * 0.5

      const themedEls =
        document.querySelectorAll<HTMLElement>('[data-header-theme]')
      if (themedEls.length > 0) {
        for (const el of themedEls) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= probeY && rect.bottom > probeY) {
            const theme = el.dataset.headerTheme as GlassTheme | undefined
            if (theme) {
              setThemedSection(theme)
              break
            }
          }
        }
      }

      const darkSection = document.querySelector<HTMLElement>('.work04-detail')
      if (!darkSection) {
        setWork04Section('sky')
        return
      }
      const rect = darkSection.getBoundingClientRect()
      const packageSection =
        document.querySelector<HTMLElement>('.work04-package')
      const packageRect = packageSection?.getBoundingClientRect()

      if (rect.top <= probeY && rect.bottom > probeY) {
        setWork04Section('dark')
      } else if (packageRect && packageRect.top <= probeY) {
        setWork04Section('sky')
      } else if (rect.bottom <= probeY) {
        setWork04Section('ice')
      } else {
        setWork04Section('sky')
      }
    }

    const handleScroll = () => {
      const currentY = window.scrollY
      updateGlassContext()

      if (isKv || currentY <= 20) {
        setIsHidden(false)
        lastScrollYRef.current = currentY
        return
      }

      if (currentY > lastScrollYRef.current && currentY > 60) {
        setIsHidden(true)
        setIsWorkOpen(false)
      } else if (currentY < lastScrollYRef.current) {
        setIsHidden(false)
      }

      lastScrollYRef.current = currentY
    }

    updateGlassContext()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', updateGlassContext, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', updateGlassContext)
    }
  }, [isKv, activeFolderId])

  const glassTheme: GlassTheme =
    activeFolderId === 'folder-5'
      ? work04Section
      : activeFolderId === 'folder-2' ||
          activeFolderId === 'folder-3' ||
          activeFolderId === 'folder-4'
        ? themedSection
        : 'light'

  return (
    <header
      ref={headerRef}
      className={`site-header${
        !isKv ? ` site-header--glass site-header--glass-${glassTheme}` : ''
      }${!isKv && isAtTop ? ' site-header--kv-transparent' : ''}${
        !isKv && isHidden ? ' site-header--hidden' : ''
      }`}
    >
      <div className="site-header__inner">
        <div className="site-header__spacer" aria-hidden="true" />

        <button
          type="button"
          className="site-header__brand"
          onClick={() => {
            setIsWorkOpen(false)
            onSelectFolder(null)
            scrollToTop()
          }}
        >
          Jiyoon’s Portfolio
        </button>

        {!isKv && (
          <nav className="site-header__nav" aria-label="Portfolio Navigation">
            {ABOUT_FOLDER && (
              <button
                type="button"
                className={`site-header__link ${
                  activeFolderId === ABOUT_FOLDER.id
                    ? 'site-header__link--active'
                    : ''
                }`}
                onClick={() => {
                  setIsWorkOpen(false)
                  onSelectFolder(ABOUT_FOLDER.id)
                }}
              >
                {ABOUT_FOLDER.label}
              </button>
            )}

            <div ref={workMenuRef} className="site-header__dropdown-wrap">
              <button
                type="button"
                className={`site-header__link site-header__work-trigger ${
                  isWorkActive ? 'site-header__link--active' : ''
                }`}
                aria-expanded={isWorkOpen}
                aria-haspopup="menu"
                onClick={() => setIsWorkOpen((prev) => !prev)}
              >
                work
              </button>

              {isWorkOpen && (
                <div className="site-header__dropdown" role="menu">
                  {WORK_FOLDERS.map((folder) => (
                    <button
                      key={folder.id}
                      type="button"
                      role="menuitem"
                      className={`site-header__dropdown-item ${
                        activeFolderId === folder.id
                          ? 'site-header__dropdown-item--active'
                          : ''
                      }`}
                      onClick={() => {
                        onSelectFolder(folder.id)
                        setIsWorkOpen(false)
                      }}
                    >
                      {folder.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>
        )}
      </div>

      <div className="site-header__divider" aria-hidden="true" />
    </header>
  )
}
