'use client';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
};

export default function ConfirmModal({ isOpen, onClose, onConfirm, title }: Props) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass rounded-3xl p-10 max-w-md w-full mx-4 border border-rose-500/30 fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center mb-2">
          <div className="text-5xl mb-4">⚠️</div>
          <h3 className="text-2xl font-bold text-white mb-3" id="confirm-modal-title">
            Delete this Post?
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            &ldquo;{title}&rdquo; will be permanently deleted. This action cannot be undone.
          </p>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={onClose}
            className="flex-1 py-3.5 rounded-2xl bg-black text-white font-medium border border-white/20 hover:bg-gray-900 transition-all"
            id="confirm-modal-cancel"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3.5 rounded-2xl bg-white text-black font-semibold border border-black/20 hover:bg-gray-200 transition-all shadow-lg shadow-black/25"
            id="confirm-modal-delete"
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}