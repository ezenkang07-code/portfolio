import type { FolderItem } from '../../types/folder'
import './FolderCard.css'

interface FolderCardProps {
  folder: FolderItem
  index: number
}

export function FolderCard({ folder, index }: FolderCardProps) {
  return (
    <article
      className="folder-card"
      style={{
        zIndex: index + 1,
        ['--folder-color' as string]: folder.color,
        ['--tab-offset' as string]: `${folder.tabOffsetPercent}%`,
      }}
    >
      <div className="folder-card__tab">
        <span className="folder-card__tab-label">{folder.tabLabel}</span>
      </div>

      <div className="folder-card__body">
        <div className="folder-card__content">
          <span className="folder-card__title">{folder.title}</span>
        </div>
      </div>
    </article>
  )
}
