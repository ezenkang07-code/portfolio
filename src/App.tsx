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
import { HeroSection } from './sections/HeroSection'
import { KvEmailSection } from './sections/KvEmailSection'

function App() {
  useSmoothScroll()
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  const activeFolder = HERO_FOLDERS.find((item) => item.id === activeFolderId)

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
    <div className="app-shell">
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
