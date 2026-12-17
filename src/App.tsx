import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { CursorTrail } from './components/common/CursorTrail'
import { CustomCursor } from './components/common/CustomCursor'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { HERO_FOLDERS } from './data/heroFolders'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { AboutMePage } from './pages/AboutMePage'
import { FolderDetailPage } from './pages/FolderDetailPage'
import { Work02Page } from './pages/Work02Page'
import { Work04Page } from './pages/Work04Page'
import { HeroSection } from './sections/HeroSection'
import { KvEmailSection } from './sections/KvEmailSection'

function App() {
  useSmoothScroll()
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  const activeFolder = HERO_FOLDERS.find((item) => item.id === activeFolderId)
  const isWork02 = activeFolder?.id === 'folder-3'
  const isWork04 = activeFolder?.id === 'folder-5'

  useEffect(() => {
    document.body.classList.toggle('is-work-02', isWork02)
    document.body.classList.toggle('is-work-04', isWork04)
    return () => {
      document.body.classList.remove('is-work-02')
      document.body.classList.remove('is-work-04')
    }
  }, [isWork02, isWork04])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })

    const pageEl = pageRef.current
    if (!pageEl) return

    const tween = gsap.fromTo(
      pageEl,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
    )

    return () => {
      tween.kill()
    }
  }, [activeFolderId])

  return (
    <div className={`app-shell${isWork04 ? ' app-shell--work-04' : ''}`}>
      {!activeFolder && <CursorTrail />}
      <CustomCursor />
      <Header
        activeFolderId={activeFolderId}
        onSelectFolder={setActiveFolderId}
      />
      <main className="app-main">
        <div
          key={activeFolderId ?? 'home'}
          ref={pageRef}
          className="app-page-transition"
        >
          {activeFolder?.id === 'folder-1' ? (
            <AboutMePage onBack={() => setActiveFolderId(null)} />
          ) : activeFolder?.id === 'folder-3' ? (
            <Work02Page onBack={() => setActiveFolderId(null)} />
          ) : isWork04 ? (
            <Work04Page onBack={() => setActiveFolderId(null)} />
          ) : activeFolder ? (
            <FolderDetailPage
              folder={activeFolder}
              onBack={() => setActiveFolderId(null)}
            />
          ) : (
            <>
              <HeroSection onSelectFolder={setActiveFolderId} />
              <KvEmailSection />
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
