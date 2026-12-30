import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

export interface Screenshot {
  src: string;
  label: string;
}

interface ImageGalleryProps {
  title: string;
  screenshots: Screenshot[];
  startIndex: number;
  open: boolean;
  onClose: () => void;
}

export default function ImageGallery({
  title,
  screenshots,
  startIndex,
  open,
  onClose,
}: ImageGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(startIndex);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setIndex(startIndex);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, startIndex]);

  const move = (delta: number) =>
    setIndex((current) =>
      Math.min(Math.max(current + delta, 0), screenshots.length - 1),
    );

  const handleKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      move(-1);
    }
  };

  // Clicks on the backdrop land on the <dialog> element itself, outside its box.
  const handleClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target !== dialogRef.current) return;
    const box = dialogRef.current.getBoundingClientRect();
    if (
      e.clientX < box.left ||
      e.clientX > box.right ||
      e.clientY < box.top ||
      e.clientY > box.bottom
    ) {
      dialogRef.current.close();
    }
  };

  const current = screenshots[index];

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title} screenshots`}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
    >
      {open && (
        <>
          <div className="dialog-header">
            <div>
              <h2>{title}</h2>
              <p aria-live="polite">{current.label}</p>
            </div>
            <button
              type="button"
              className="close"
              aria-label="Close gallery"
              autoFocus
              onClick={() => dialogRef.current?.close()}
            >
              ×
            </button>
          </div>
          <figure className="gallery-figure">
            <img src={current.src} alt={`${title} — ${current.label}`} />
          </figure>
          <div className="gallery-controls">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => move(-1)}
            >
              Previous
            </button>
            <span>
              {index + 1} of {screenshots.length}
            </span>
            <button
              type="button"
              disabled={index === screenshots.length - 1}
              onClick={() => move(1)}
            >
              Next
            </button>
          </div>
          <div className="thumbnail-strip" aria-label="Choose a screenshot">
            {screenshots.map((shot, i) => (
              <button
                key={shot.src}
                type="button"
                aria-label={shot.label}
                aria-current={i === index}
                onClick={() => setIndex(i)}
              >
                <img src={shot.src} alt="" />
              </button>
            ))}
          </div>
        </>
      )}
    </dialog>
  );
}
