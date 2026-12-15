import type { HeroFolderItem } from '../data/heroFolders'
import './FolderDetailPage.css'

interface FolderDetailPageProps {
  folder: HeroFolderItem
  onBack: () => void
}

export function FolderDetailPage({ folder, onBack }: FolderDetailPageProps) {
  return (
    <section className="folder-detail-page" aria-label={folder.label}>
      <button type="button" className="folder-detail-page__back" onClick={onBack}>
        ← Back
      </button>
      <h2 className="folder-detail-page__title">{folder.label}</h2>
    </section>
  )
}
