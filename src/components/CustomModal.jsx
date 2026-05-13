import React from 'react';

const CustomModal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className={`modal-dialog modal-dialog-centered modal-${size}`} role="document">
          <div className="modal-content shadow border-0 rounded-4">
            <div className="modal-header bg-light rounded-top-4 border-bottom-0 pt-4 px-4">
              <h5 className="modal-title fw-bold text-dark">{title}</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            <div className="modal-body p-4">
              {children}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomModal;
