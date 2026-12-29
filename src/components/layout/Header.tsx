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
const WORK_MENU_ORDER = [
  'folder-1', // dewly
  'folder-5', // RITU
  'folder-4', // SIPD
  'folder-3', // TEMENOS
  'folder-2', // MELLOWAY
  'folder-6', // FITCALC
  'folder-7', // Pet Care +
  'folder-8', // Naver blog
]
const WORK_FOLDERS = HERO_FOLDERS.filter(
  (item) => item.id !== ABOUT_FOLDER_ID,
).sort(
  (a, b) => WORK_MENU_ORDER.indexOf(a.id) - WORK_MENU_ORDER.indexOf(b.id),
)

export function Header({ activeFolderId, onSelectFolder }: HeaderProps) {
  const [isHidden, setIsHidden] = useState(false)
  const [isAtTop, setIsAtTop] = useState(true)
  const [isWorkOpen, setIsWorkOpen] = useState(false)
  const [work04Section, setWork04Section] = useState<GlassTheme>('sky')
  const [themedSection, setThemedSection] = useState<GlassTheme>('charcoal')
  const headerRef = useRef<HTMLElement>(null)
  const menuWrapRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const barTopRef = useRef<SVGLineElement>(null)
  const barMidRef = useRef<SVGLineElement>(null)
  const barBotRef = useRef<SVGLineElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const isOpenRef = useRef(false)
  const lastScrollYRef = useRef(0)
  const isKv = activeFolderId === null
  const isWorkActive = WORK_FOLDERS.some((item) => item.id === activeFolderId)

  const setMenuOpenState = useCallback((nextOpen: boolean) => {
    isOpenRef.current = nextOpen
    setIsWorkOpen(nextOpen)
    const tl = tlRef.current
    if (!tl) return

    if (nextOpen) {
      tl.play()
    } else {
      tl.reverse()
    }
  }, [])

  useEffect(() => {
    const panel = panelRef.current
    const barTop = barTopRef.current
    const barMid = barMidRef.current
    const barBot = barBotRef.current
    if (!panel || !barTop || !barMid || !barBot) {
      return
    }

    const links = Array.from(
      panel.querySelectorAll<HTMLElement>('.site-header__menu-link'),
    )

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true })
      tl.to(
        barMid,
        { opacity: 0, duration: 0.15, ease: 'power2.in', easeReverse: true },
        0,
      )
        .to(
          barTop,
          {
            attr: { x1: 3, y1: 3, x2: 13, y2: 13 },
            duration: 0.28,
            ease: 'power3.inOut',
          },
          0,
        )
        .to(
          barBot,
          {
            attr: { x1: 13, y1: 3, x2: 3, y2: 13 },
            duration: 0.28,
            ease: 'power3.inOut',
          },
          0,
        )
        .from(
          panel,
          {
            autoAlpha: 0,
            yPercent: -10,
            scale: 0.6,
            duration: 0.8,
            transformOrigin: 'top right',
            ease: 'back.out(2)',
            easeReverse: 'power3.out',
          },
          0.08,
        )
        .from(
          links,
          {
            opacity: 0,
            y: 6,
            duration: 0.32,
            ease: 'power2.out',
            easeReverse: true,
            stagger: 0.05,
          },
          0.2,
        )

      tlRef.current = tl
    })

    return () => {
      tlRef.current = null
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    if (!isWorkOpen) return

    const handlePointerDown = (event: MouseEvent) => {
      if (
        menuWrapRef.current &&
        !menuWrapRef.current.contains(event.target as Node)
      ) {
        setMenuOpenState(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpenState(false)
        menuBtnRef.current?.focus()
      }
    }

    window.addEventListener('mousedown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('mousedown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isWorkOpen, setMenuOpenState])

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
        if (isOpenRef.current) {
          setMenuOpenState(false)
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
        !isKv && isHidden && !isWorkOpen ? ' site-header--hidden' : ''
      }${isWorkOpen ? ' site-header--menu-open' : ''}`}
    >
      <div className="site-header__inner">
        <div className="site-header__spacer" aria-hidden="true" />

        <button
          type="button"
          className="site-header__brand"
          onClick={() => {
            if (isOpenRef.current) setMenuOpenState(false)
            onSelectFolder(null)
            scrollToTop()
          }}
        >
          Jiyoon’s Portfolio
        </button>

        <nav className="site-header__nav" aria-label="Portfolio Navigation">
          <button
            type="button"
            className={`site-header__link${
              activeFolderId === ABOUT_FOLDER_ID
                ? ' site-header__link--active'
                : ''
            }`}
            onClick={() => {
              if (isOpenRef.current) setMenuOpenState(false)
              onSelectFolder(ABOUT_FOLDER_ID)
            }}
          >
            About me
          </button>

          <div ref={menuWrapRef} className="site-header__menu-wrap">
            <button
              ref={menuBtnRef}
              type="button"
              className={`site-header__hamburger${isWorkOpen ? ' site-header__hamburger--open' : ''}${
                isWorkActive ? ' site-header__hamburger--active' : ''
              }`}
              aria-label={
                isWorkOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={isWorkOpen}
              aria-controls="site-menu-panel"
              aria-haspopup="menu"
              onClick={() => setMenuOpenState(!isOpenRef.current)}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <line
                  ref={barTopRef}
                  className="site-header__bar"
                  x1="2"
                  y1="5"
                  x2="14"
                  y2="5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  ref={barMidRef}
                  className="site-header__bar"
                  x1="2"
                  y1="8"
                  x2="14"
                  y2="8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  ref={barBotRef}
                  className="site-header__bar"
                  x1="2"
                  y1="11"
                  x2="14"
                  y2="11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div
              ref={panelRef}
              id="site-menu-panel"
              className="site-header__panel"
              role="menu"
              aria-hidden={!isWorkOpen}
            >
              <nav className="site-header__panel-nav" aria-label="Work Projects">
                {WORK_FOLDERS.map((folder, index) => (
                  <button
                    key={folder.id}
                    type="button"
                    role="menuitem"
                    tabIndex={isWorkOpen ? 0 : -1}
                    className={`site-header__menu-link${
                      activeFolderId === folder.id
                        ? ' site-header__menu-link--active'
                        : ''
                    }`}
                    onClick={() => {
                      onSelectFolder(folder.id)
                      setMenuOpenState(false)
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
