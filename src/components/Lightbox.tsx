'use client';

interface LightboxProps {
  src: string | null;
  onClose: () => void;
}

export function Lightbox({ src, onClose }: LightboxProps) {
  const isOpen = Boolean(src);

  return (
    <div
      className={`lightbox${isOpen ? ' open' : ''}`}
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <button
        type="button"
        className="modal-close lightbox-close"
        aria-label="Close image preview"
        onClick={onClose}
      >
        &times;
      </button>
      {src ? <img src={src} alt="Expanded gallery view" /> : null}
    </div>
  );
}
