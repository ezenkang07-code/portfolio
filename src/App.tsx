import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { CustomCursor } from './components/common/CustomCursor'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { HERO_FOLDERS } from './data/heroFolders'
import { scrollToTop, useSmoothScroll } from './hooks/useSmoothScroll'
import { AboutMePage } from './pages/AboutMePage'
import { DewlyDetailPage } from './pages/DewlyDetailPage'
import { DewlyPage } from './pages/DewlyPage'
import { FitcalcPage } from './pages/FitcalcPage'
import { FolderDetailPage } from './pages/FolderDetailPage'
import { PetCarePage } from './pages/PetCarePage'
import { RituDetailPage } from './pages/RituDetailPage'
import { Work01Page } from './pages/Work01Page'
import { Work02Page } from './pages/Work02Page'
import { Work03Page } from './pages/Work03Page'
import { Work04Page } from './pages/Work04Page'
import { BlogPerformanceSection } from './sections/BlogPerformanceSection'
import { HeroSection } from './sections/HeroSection'
import { KvEmailSection } from './sections/KvEmailSection'

const RITU_DETAIL_ID = 'ritu-detail'
const DEWLY_DETAIL_ID = 'dewly-detail'

function getFolderIdFromHash(): string | null {
  const hash = window.location.hash.replace(/^#/, '')
  if (!hash) return null
  const decoded = decodeURIComponent(hash)
  if (decoded === RITU_DETAIL_ID) return RITU_DETAIL_ID
  if (decoded === DEWLY_DETAIL_ID) return DEWLY_DETAIL_ID
  const matched = HERO_FOLDERS.find(
    (item) => item.id === decoded || item.label === decoded,
  )
  return matched ? matched.id : null
}

function getHashForFolder(folderId: string | null): string {
  if (!folderId) return `${window.location.pathname}${window.location.search}`
  if (folderId === RITU_DETAIL_ID) return `#${RITU_DETAIL_ID}`
  if (folderId === DEWLY_DETAIL_ID) return `#${DEWLY_DETAIL_ID}`
  const folder = HERO_FOLDERS.find((item) => item.id === folderId)
  const slug = folder ? encodeURIComponent(folder.label) : folderId
  return `#${slug}`
}

function App() {
  useSmoothScroll()
  const [activeFolderId, setActiveFolderId] = useState<string | null>(() =>
    getFolderIdFromHash(),
  )
  const pageRef = useRef<HTMLDivElement>(null)
  const exitTweenRef = useRef<gsap.core.Tween | null>(null)
  const pendingFolderRef = useRef<string | null | undefined>(undefined)

  const handleSelectFolder = (folderId: string | null) => {
    if (folderId === activeFolderId && pendingFolderRef.current === undefined) {
      return
    }
    if (pendingFolderRef.current === folderId) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const pageEl = pageRef.current

    if (prefersReducedMotion || !pageEl) {
      exitTweenRef.current?.kill()
      exitTweenRef.current = null
      pendingFolderRef.current = undefined
      setActiveFolderId(folderId)
      window.history.pushState({ folderId }, '', getHashForFolder(folderId))
      return
    }

    exitTweenRef.current?.kill()
    pendingFolderRef.current = folderId

    exitTweenRef.current = gsap.to(pageEl, {
      opacity: 0,
      y: -16,
      duration: 0.28,
      ease: 'power2.inOut',
      onComplete: () => {
        exitTweenRef.current = null
        pendingFolderRef.current = undefined
        setActiveFolderId(folderId)
        window.history.pushState({ folderId }, '', getHashForFolder(folderId))
      },
    })
  }

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      exitTweenRef.current?.kill()
      exitTweenRef.current = null
      pendingFolderRef.current = undefined
      const stateFolderId =
        (event.state as { folderId?: string | null } | null)?.folderId ?? null
      setActiveFolderId(stateFolderId ?? getFolderIdFromHash())
    }

    window.addEventListener('popstate', handlePopState)
    return () => {
      exitTweenRef.current?.kill()
      exitTweenRef.current = null
      pendingFolderRef.current = undefined
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  const activeFolder = HERO_FOLDERS.find((item) => item.id === activeFolderId)
  const isDewly = activeFolder?.id === 'folder-1'
  const isWork01 = activeFolder?.id === 'folder-2'
  const isWork02 = activeFolder?.id === 'folder-3'
  const isWork03 = activeFolder?.id === 'folder-4'
  const isWork04 = activeFolder?.id === 'folder-5'
  const isFitcalc = activeFolder?.id === 'folder-6'
  const isPetCare = activeFolder?.id === 'folder-7'
  const isNaverBlog = activeFolder?.id === 'folder-8'
  const isAboutMe = activeFolder?.id === 'folder-9'
  const isRituDetail = activeFolderId === RITU_DETAIL_ID
  const isDewlyDetail = activeFolderId === DEWLY_DETAIL_ID
  const isDetailViewer = isRituDetail || isDewlyDetail

  useEffect(() => {
    document.body.classList.toggle('is-subpage', activeFolderId !== null)
    document.body.classList.toggle('is-dewly', isDewly)
    document.body.classList.toggle('is-work-01', isWork01)
    document.body.classList.toggle('is-work-02', isWork02)
    document.body.classList.toggle('is-work-03', isWork03)
    document.body.classList.toggle('is-work-04', isWork04)
    document.body.classList.toggle('is-fitcalc', isFitcalc)
    document.body.classList.toggle('is-petcare', isPetCare)
    document.body.classList.toggle('is-about-me', isAboutMe)
    document.body.classList.toggle('is-ritu-detail', isDetailViewer)
    return () => {
      document.body.classList.remove('is-subpage')
      document.body.classList.remove('is-dewly')
      document.body.classList.remove('is-work-01')
      document.body.classList.remove('is-work-02')
      document.body.classList.remove('is-work-03')
      document.body.classList.remove('is-work-04')
      document.body.classList.remove('is-fitcalc')
      document.body.classList.remove('is-petcare')
      document.body.classList.remove('is-about-me')
      document.body.classList.remove('is-ritu-detail')
    }
  }, [activeFolderId, isDewly, isWork01, isWork02, isWork03, isWork04, isFitcalc, isPetCare, isAboutMe, isDetailViewer])

  useEffect(() => {
    scrollToTop()

    const pageEl = pageRef.current
    if (!pageEl) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(pageEl, { opacity: 1, y: 0, clearProps: 'transform,opacity' })
      return
    }

    const tween = gsap.fromTo(
      pageEl,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
    )

    return () => {
      tween.kill()
    }
  }, [activeFolderId])

  return (
    <div
      className={`app-shell${isDewly ? ' app-shell--dewly' : ''}${isWork03 ? ' app-shell--work-03' : ''}${isWork04 ? ' app-shell--work-04' : ''}${isFitcalc ? ' app-shell--fitcalc' : ''}${isPetCare ? ' app-shell--petcare' : ''}${isDetailViewer ? ' app-shell--ritu-detail' : ''}`}
    >
      <CustomCursor />
      {!isDetailViewer && (
        <Header
          activeFolderId={activeFolderId}
          onSelectFolder={handleSelectFolder}
        />
      )}
      <main className="app-main">
        <div
          key={activeFolderId ?? 'home'}
          ref={pageRef}
          className="app-page-transition"
        >
          {isDewly ? (
            <DewlyPage
              onBack={() => handleSelectFolder(null)}
              onOpenPage={() => handleSelectFolder(DEWLY_DETAIL_ID)}
            />
          ) : isWork01 ? (
            <Work01Page onBack={() => handleSelectFolder(null)} />
          ) : activeFolder?.id === 'folder-3' ? (
            <Work02Page onBack={() => handleSelectFolder(null)} />
          ) : isWork03 ? (
            <Work03Page onBack={() => handleSelectFolder(null)} />
          ) : isWork04 ? (
            <Work04Page
              onBack={() => handleSelectFolder(null)}
              onOpenPage={() => handleSelectFolder(RITU_DETAIL_ID)}
            />
          ) : isFitcalc ? (
            <FitcalcPage onBack={() => handleSelectFolder(null)} />
          ) : isPetCare ? (
            <PetCarePage onBack={() => handleSelectFolder(null)} />
          ) : isNaverBlog ? (
            <BlogPerformanceSection />
          ) : isAboutMe ? (
            <AboutMePage onBack={() => handleSelectFolder(null)} />
          ) : isRituDetail ? (
            <RituDetailPage onBack={() => handleSelectFolder('folder-5')} />
          ) : isDewlyDetail ? (
            <DewlyDetailPage onBack={() => handleSelectFolder('folder-1')} />
          ) : activeFolder ? (
            <FolderDetailPage
              folder={activeFolder}
              onBack={() => handleSelectFolder(null)}
            />
          ) : (
            <>
              <HeroSection onSelectFolder={handleSelectFolder} />
              <KvEmailSection />
            </>
          )}
        </div>
      </main>
      {!isDetailViewer && <Footer />}
    </div>
  )
}

export default App
