import { createPortal } from "react-dom";

export default function Modal({ isOpen, onClose, title, children }) {
    if (!isOpen) return null
    return createPortal(
        <div onClick={onClose} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl shadow-xl w-full max-w-md">
                <div className="flex justify-between items-center p-6 border-b border-zinc-200">
                    <h2 className="text-xl font-bold text-zinc-800">{title}</h2>
                    <button onClick={onClose} className="text-zinc-400 hover:text-zinc-800 text-3xl">&times;</button>
                </div>
                <div className="p-6">{children}</div>
            </div>
        </div>,
        document.getElementById('modal-root')
    )
}