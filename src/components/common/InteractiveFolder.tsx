import type { FolderPalette } from '../../data/heroFolders'
import './InteractiveFolder.css'

interface InteractiveFolderProps {
  palette: FolderPalette
  previewImages?: string[]
}

export function InteractiveFolder({
  palette,
  previewImages,
}: InteractiveFolderProps) {
  const hasPreviews = Boolean(previewImages && previewImages.length > 0)

  return (
    <span
      className="interactive-folder"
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
          const layoutClass =
            previewImages!.length === 1
              ? 'interactive-folder__paper--single'
              : `interactive-folder__paper--pair-${index}`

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
