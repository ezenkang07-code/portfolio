import { FolderCard } from '../components/common/FolderCard'
import { FOLDERS } from '../data/folders'
import './FolderStackSection.css'

export function FolderStackSection() {
  return (
    <section className="folder-stack-section" aria-label="Portfolio Folders">
      <div className="folder-stack-section__container">
        {FOLDERS.map((folder, index) => (
          <FolderCard key={folder.id} folder={folder} index={index} />
        ))}
      </div>
    </section>
  )
}
