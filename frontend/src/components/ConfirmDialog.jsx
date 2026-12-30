import { useEffect } from 'react';
import { AlertTriangleIcon } from './Icons';

function ConfirmDialog({ student, isDeleting, onCancel, onConfirm }) {
  const isOpen = Boolean(student);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isDeleting) {
        onCancel();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isDeleting, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      onClick={() => !isDeleting && onCancel()}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div
        className="modal-card confirm-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="confirm-body">
          <div className="confirm-icon-wrap">
            <AlertTriangleIcon size={22} />
          </div>
          <div className="confirm-content">
            <h3 id="confirm-dialog-title">Delete Student Record?</h3>
            <p>
              This action will permanently remove the following student from the MySQL database. This cannot be undone.
            </p>
            <div className="confirm-student-box">
              <strong>{student.name}</strong>
              <span>
                Roll No: {student.rollNumber} · {student.department}
              </span>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete Student'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
