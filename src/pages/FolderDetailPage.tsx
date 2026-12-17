import type { HeroFolderItem } from '../data/heroFolders'
import './FolderDetailPage.css'

interface FolderDetailPageProps {
  folder: HeroFolderItem
  onBack: () => void
}

export function FolderDetailPage({ folder, onBack: _onBack }: FolderDetailPageProps) {
  void _onBack
  return (
    <section className="folder-detail-page" aria-label={folder.label}>
      <div className="folder-detail-page__topbar" aria-hidden="true" />
      <h2 className="folder-detail-page__title">{folder.label}</h2>
    </section>
  )
}
