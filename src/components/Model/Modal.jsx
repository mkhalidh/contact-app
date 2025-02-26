import { createPortal } from "react-dom";
import { RxCross2 } from "react-icons/rx";

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null; // Prevents unnecessary rendering

  return createPortal(
    <>
      {/* Overlay (Backdrop) */}
      <div
        onClick={onClose}
        className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-40"
      ></div>

      {/* Modal Content */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white min-w-[300px] max-w-[90%] p-6 rounded-lg shadow-lg z-50">
        {/* Close Button */}
        <div className="flex justify-end">
          <RxCross2 className="text-2xl cursor-pointer" onClick={onClose} />
        </div>

        {/* Modal Body */}
        {children}
      </div>
    </>,
    document.getElementById("modal-root") // Ensure modal-root exists in index.html
  );
};

export default Modal;
