import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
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
  | 'mint'
  | 'slate-blue'
  | 'cream'
  | 'ivory'
  | 'espresso'
  | 'melloway-dark'
  | 'dark'
  | 'ice'
  | 'charcoal'
  | 'graphite'
  | 'olive'

const ABOUT_FOLDER_ID = 'folder-9'
const PROJECT_MENU_ORDER = [
  'folder-1', // dewly
  'folder-5', // RITU
  'folder-4', // SIPD
  'folder-3', // TEMENOS
  'folder-2', // MELLOWAY
]
const ARCHIVE_MENU_ORDER = [
  'folder-6', // FITCALC
  'folder-7', // Pet Care +
  'folder-8', // Naver blog
]

const sortByOrder = (ids: string[]) =>
  HERO_FOLDERS.filter((item) => ids.includes(item.id)).sort(
    (a, b) => ids.indexOf(a.id) - ids.indexOf(b.id),
  )

const PROJECT_FOLDERS = sortByOrder(PROJECT_MENU_ORDER)
const ARCHIVE_FOLDERS = sortByOrder(ARCHIVE_MENU_ORDER)

type OpenMenu = 'project' | 'archive' | null

export function Header({ activeFolderId, onSelectFolder }: HeaderProps) {
  const [isHidden, setIsHidden] = useState(false)
  const [isAtTop, setIsAtTop] = useState(true)
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null)
  const [work04Section, setWork04Section] = useState<GlassTheme>('sky')
  const [themedSection, setThemedSection] = useState<GlassTheme>('charcoal')
  const headerRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const projectPanelRef = useRef<HTMLDivElement>(null)
  const archivePanelRef = useRef<HTMLDivElement>(null)
  const projectBtnRef = useRef<HTMLButtonElement>(null)
  const archiveBtnRef = useRef<HTMLButtonElement>(null)
  const projectTlRef = useRef<gsap.core.Timeline | null>(null)
  const archiveTlRef = useRef<gsap.core.Timeline | null>(null)
  const openMenuRef = useRef<OpenMenu>(null)
  const lastScrollYRef = useRef(0)
  const isKv = activeFolderId === null
  const isMenuOpen = openMenu !== null
  const isProjectActive =
    PROJECT_FOLDERS.some((item) => item.id === activeFolderId) ||
    activeFolderId === 'dewly-detail' ||
    activeFolderId === 'ritu-detail'
  const isArchiveActive = ARCHIVE_FOLDERS.some(
    (item) => item.id === activeFolderId,
  )

  const setMenuOpenState = useCallback((nextMenu: OpenMenu) => {
    const prevMenu = openMenuRef.current
    if (prevMenu === nextMenu) return

    openMenuRef.current = nextMenu
    setOpenMenu(nextMenu)

    if (prevMenu === 'project') {
      projectTlRef.current?.reverse()
    } else if (prevMenu === 'archive') {
      archiveTlRef.current?.reverse()
    }

    if (nextMenu === 'project') {
      projectTlRef.current?.play()
    } else if (nextMenu === 'archive') {
      archiveTlRef.current?.play()
    }
  }, [])

  useEffect(() => {
    const projectPanel = projectPanelRef.current
    const archivePanel = archivePanelRef.current
    if (!projectPanel || !archivePanel) {
      return
    }

    const buildPanelTimeline = (panel: HTMLElement) => {
      const links = Array.from(
        panel.querySelectorAll<HTMLElement>('.site-header__menu-link'),
      )
      const tl = gsap.timeline({ paused: true })
      tl.from(
        panel,
        {
          autoAlpha: 0,
          yPercent: -10,
          scale: 0.6,
          duration: 0.65,
          transformOrigin: 'top right',
          ease: 'back.out(1.8)',
          easeReverse: 'power3.out',
        },
        0,
      ).from(
        links,
        {
          opacity: 0,
          y: 6,
          duration: 0.3,
          ease: 'power2.out',
          easeReverse: true,
          stagger: 0.05,
        },
        0.12,
      )
      return tl
    }

    const ctx = gsap.context(() => {
      projectTlRef.current = buildPanelTimeline(projectPanel)
      archiveTlRef.current = buildPanelTimeline(archivePanel)
    })

    return () => {
      projectTlRef.current = null
      archiveTlRef.current = null
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return

    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMenuOpenState(null)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const closingMenu = openMenuRef.current
        setMenuOpenState(null)
        if (closingMenu === 'project') {
          projectBtnRef.current?.focus()
        } else if (closingMenu === 'archive') {
          archiveBtnRef.current?.focus()
        }
      }
    }

    window.addEventListener('mousedown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('mousedown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen, setMenuOpenState])

  useLayoutEffect(() => {
    lastScrollYRef.current = window.scrollY

    const updateGlassContext = () => {
      setIsAtTop(window.scrollY <= 20)
      const headerHeight = headerRef.current?.offsetHeight ?? 60
      const probeY = headerHeight * 0.5

      const themedEls =
        document.querySelectorAll<HTMLElement>('[data-header-theme]')
      if (themedEls.length > 0) {
        let matchedTheme: GlassTheme | undefined
        for (const el of themedEls) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= probeY && rect.bottom > probeY) {
            matchedTheme = el.dataset.headerTheme as GlassTheme | undefined
            break
          }
        }
        const resolved =
          matchedTheme ??
          (themedEls[0].dataset.headerTheme as GlassTheme | undefined)
        if (resolved) {
          setThemedSection(resolved)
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
        if (openMenuRef.current !== null) {
          setMenuOpenState(null)
        }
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
  }, [isKv, activeFolderId, setMenuOpenState])

  const glassTheme: GlassTheme =
    activeFolderId === 'folder-5'
      ? work04Section
      : activeFolderId === 'folder-1' ||
          activeFolderId === 'folder-2' ||
          activeFolderId === 'folder-3' ||
          activeFolderId === 'folder-4' ||
          activeFolderId === 'folder-6' ||
          activeFolderId === 'folder-7' ||
          activeFolderId === 'folder-8' ||
          activeFolderId === 'folder-9'
        ? themedSection
        : 'light'

  return (
    <header
      ref={headerRef}
      className={`site-header${
        !isKv ? ` site-header--glass site-header--glass-${glassTheme}` : ''
      }${!isKv && isAtTop ? ' site-header--kv-transparent' : ''}${
        !isKv && isHidden && !isMenuOpen ? ' site-header--hidden' : ''
      }${isMenuOpen ? ' site-header--menu-open' : ''}`}
    >
      <div className="site-header__inner">
        <div className="site-header__spacer" aria-hidden="true" />

        <button
          type="button"
          className="site-header__brand"
          onClick={() => {
            if (openMenuRef.current !== null) setMenuOpenState(null)
            onSelectFolder(null)
            scrollToTop()
          }}
        >
          Jiyoon’s Portfolio
        </button>

        <nav
          ref={navRef}
          className="site-header__nav"
          aria-label="Portfolio Navigation"
        >
          <button
            type="button"
            className={`site-header__link${
              activeFolderId === ABOUT_FOLDER_ID
                ? ' site-header__link--active'
                : ''
            }`}
            onClick={() => {
              if (openMenuRef.current !== null) setMenuOpenState(null)
              onSelectFolder(ABOUT_FOLDER_ID)
            }}
          >
            About
          </button>

          <div className="site-header__menu-wrap">
            <button
              ref={projectBtnRef}
              type="button"
              className={`site-header__link site-header__menu-trigger${
                isProjectActive ? ' site-header__link--active' : ''
              }`}
              aria-label={
                openMenu === 'project'
                  ? 'Close project menu'
                  : 'Open project menu'
              }
              aria-expanded={openMenu === 'project'}
              aria-controls="site-project-panel"
              aria-haspopup="menu"
              onClick={() =>
                setMenuOpenState(
                  openMenuRef.current === 'project' ? null : 'project',
                )
              }
            >
              Project
            </button>

            <div
              ref={projectPanelRef}
              id="site-project-panel"
              className="site-header__panel"
              role="menu"
              aria-hidden={openMenu !== 'project'}
            >
              <nav
                className="site-header__panel-nav"
                aria-label="Project Pages"
              >
                {PROJECT_FOLDERS.map((folder, index) => (
                  <button
                    key={folder.id}
                    type="button"
                    role="menuitem"
                    tabIndex={openMenu === 'project' ? 0 : -1}
                    className={`site-header__menu-link${
                      activeFolderId === folder.id
                        ? ' site-header__menu-link--active'
                        : ''
                    }`}
                    onClick={() => {
                      onSelectFolder(folder.id)
                      setMenuOpenState(null)
                    }}
                  >
                    <span>{folder.label}</span>
                    <span className="site-header__link-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          <div className="site-header__menu-wrap">
            <button
              ref={archiveBtnRef}
              type="button"
              className={`site-header__link site-header__menu-trigger${
                isArchiveActive ? ' site-header__link--active' : ''
              }`}
              aria-label={
                openMenu === 'archive'
                  ? 'Close archive menu'
                  : 'Open archive menu'
              }
              aria-expanded={openMenu === 'archive'}
              aria-controls="site-archive-panel"
              aria-haspopup="menu"
              onClick={() =>
                setMenuOpenState(
                  openMenuRef.current === 'archive' ? null : 'archive',
                )
              }
            >
              Archive
            </button>

            <div
              ref={archivePanelRef}
              id="site-archive-panel"
              className="site-header__panel"
              role="menu"
              aria-hidden={openMenu !== 'archive'}
            >
              <nav
                className="site-header__panel-nav"
                aria-label="Archive Pages"
              >
                {ARCHIVE_FOLDERS.map((folder, index) => (
                  <button
                    key={folder.id}
                    type="button"
                    role="menuitem"
                    tabIndex={openMenu === 'archive' ? 0 : -1}
                    className={`site-header__menu-link${
                      activeFolderId === folder.id
                        ? ' site-header__menu-link--active'
                        : ''
                    }`}
                    onClick={() => {
                      onSelectFolder(folder.id)
                      setMenuOpenState(null)
                    }}
                  >
                    <span>{folder.label}</span>
                    <span className="site-header__link-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </nav>
      </div>

      <div className="site-header__divider" aria-hidden="true" />
    </header>
  )
}
