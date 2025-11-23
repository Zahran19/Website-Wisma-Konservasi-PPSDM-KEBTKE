// components/ConfirmationModal.tsx
import React from 'react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void; // Fungsi saat ditutup (cancel/backdrop click)
  onConfirm?: () => void; // Fungsi saat dikonfirmasi (OK) - optional for alert type
  title?: string; // Judul modal (optional)
  message: string; // Pesan yang ditampilkan
  type?: 'alert' | 'confirm'; // Tipe modal
  confirmText?: string; // Teks tombol konfirmasi (default: OK)
  cancelText?: string; // Teks tombol batal (default: Cancel)
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  type = 'alert', // Default ke alert jika tidak dispesifikasi
  confirmText = 'OK',
  cancelText = 'Batal',
}) => {
  if (!isOpen) return null;

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    onClose(); // Selalu tutup modal setelah konfirmasi
  };

  return (
    <div className="custom-modal-backdrop" onClick={onClose}>
      <div className="custom-modal-content" onClick={(e) => e.stopPropagation()}>
        {title && (
          <div className="custom-modal-header">
            <h4>{title}</h4>
            <button type="button" className="close-button" onClick={onClose}>&times;</button>
          </div>
        )}
        <div className="custom-modal-body">
          <p>{message}</p>
        </div>
        <div className="custom-modal-footer">
          {type === 'confirm' && (
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              {cancelText}
            </button>
          )}
          <button type="button" className="btn btn-primary" onClick={handleConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;