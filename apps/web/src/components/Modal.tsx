import type { ReactNode } from "react";

interface ModalProps {
    title:string,
    children:ReactNode,
    onClose:()=> void

}

function Modal({title, children, onClose}:ModalProps){


    return(
  <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-container"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{title}</h2>

          <button
            type="button"
            className="modal-close-button"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
    )
}
export default Modal