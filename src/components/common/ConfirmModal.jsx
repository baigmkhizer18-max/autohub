import { AlertTriangle, X } from 'lucide-react';
import Button from './Button';

export default function ConfirmModal({
  open,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 backdrop-blur-xs p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white border border-[#D5CEC0] p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`p-2.5 rounded-xl ${
                variant === 'danger'
                  ? 'bg-red-50 text-red-600'
                  : 'bg-[#E6E0D5] text-[#202020]'
              }`}
            >
              <AlertTriangle className="w-5 h-5" />
            </span>
            <h3 className="font-heading font-bold text-lg text-[#202020]">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[#5E5950] hover:bg-[#E6E0D5] hover:text-[#202020]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#5E5950] leading-relaxed">{message}</p>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <Button variant="outline" size="sm" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={variant} size="sm" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
