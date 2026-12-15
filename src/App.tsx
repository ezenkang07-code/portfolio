import { CursorTrail } from './components/common/CursorTrail'
import { CustomCursor } from './components/common/CustomCursor'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { FolderStackSection } from './sections/FolderStackSection'
import { HeroSection } from './sections/HeroSection'

function App() {
  useSmoothScroll()

  return (
    <>
      <CursorTrail />
      <CustomCursor />
      <Header />
      <main>
        <HeroSection />
        <FolderStackSection />
      </main>
      <Footer />
    </>
  )
}

export default App
