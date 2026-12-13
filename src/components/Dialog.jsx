import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { lockBodyScroll } from "../lib/scrollLock";

export default function Dialog({
  open,
  onClose,
  children,
  labelledBy,
  panelClassName = "",
  closeClassName = "",
  showClose = true,
  onKeyDown,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (!open) {
      if (dialog.open) dialog.close();
      return undefined;
    }

    if (!dialog.open) dialog.showModal();
    return lockBodyScroll();
  }, [open]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={onKeyDown}
    >
      <div className={`modal-panel ${panelClassName}`}>
        {showClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className={`absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-espresso/90 text-cream transition-transform duration-300 hover:scale-105 focus-visible:outline-cream ${closeClassName}`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
        {children}
      </div>
    </dialog>,
    document.body
  );
}
