import type { FolderPalette } from '../../data/heroFolders'
import './InteractiveFolder.css'

interface InteractiveFolderProps {
  palette: FolderPalette
  previewImages?: string[]
}

function getPreviewLayoutClass(count: number, index: number): string {
  if (count === 1) return 'interactive-folder__paper--single'
  if (count >= 3) {
    return `interactive-folder__paper--trio interactive-folder__paper--trio-${index}`
  }
  return `interactive-folder__paper--pair-${index}`
}

export function InteractiveFolder({
  palette,
  previewImages,
}: InteractiveFolderProps) {
  const hasPreviews = Boolean(previewImages && previewImages.length > 0)
  const isTrio = (previewImages?.length ?? 0) >= 3

  return (
    <span
      className={`interactive-folder${isTrio ? ' interactive-folder--trio' : ''}`}
      aria-hidden="true"
      style={{
        ['--folder-filter' as string]: palette.filter,
        ['--folder-cavity-top' as string]: palette.cavityTop,
        ['--folder-cavity-bottom' as string]: palette.cavityBottom,
      }}
    >
      {/* Back layer: exact folder-icon.svg tinted */}
      <img
        src="/icon/folder-icon.svg"
        alt=""
        className="interactive-folder__back"
        draggable={false}
      />

      {/* Inner cavity mask when opened */}
      <span className="interactive-folder__cavity" />

      {/* Middle layer: white file or preview photo cards tucked inside */}
      {hasPreviews ? (
        previewImages!.map((src, index) => {
          const layoutClass = getPreviewLayoutClass(previewImages!.length, index)

          return (
            <span
              key={src}
              className={`interactive-folder__paper interactive-folder__paper--preview ${layoutClass}`}
            >
              <img
                src={src}
                alt=""
                className="interactive-folder__preview"
                draggable={false}
              />
            </span>
          )
        })
      ) : (
        <span className="interactive-folder__paper" />
      )}

      {/* Front layer: bottom flap of the exact same folder-icon.svg */}
      <span className="interactive-folder__front">
        <img
          src="/icon/folder-icon.svg"
          alt=""
          className="interactive-folder__front-img"
          draggable={false}
        />
      </span>
    </span>
  )
}
