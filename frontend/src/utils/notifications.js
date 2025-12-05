// Utility functions for showing notifications and confirmations

export const showToast = (message, type = 'info', duration = 3000) => {
  if (window.showToast) {
    window.showToast(message, type, duration);
  } else {
    // Fallback to console if toast system not ready
    console.log(`[${type.toUpperCase()}] ${message}`);
  }
};

export const showSuccess = (message, duration = 3000) => {
  showToast(message, 'success', duration);
};

export const showError = (message, duration = 4000) => {
  showToast(message, 'error', duration);
};

export const showInfo = (message, duration = 3000) => {
  showToast(message, 'info', duration);
};

export const showWarning = (message, duration = 3000) => {
  showToast(message, 'warning', duration);
};

// Confirm dialog - returns a Promise that resolves to true/false
export const confirm = (message, title = 'Confirm Action') => {
  return new Promise((resolve) => {
    // Create modal element
    const backdrop = document.createElement('div');
    backdrop.className = 'confirm-modal-backdrop';
    backdrop.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      animation: fadeIn 0.2s ease-out;
    `;

    const modal = document.createElement('div');
    modal.className = 'confirm-modal';
    modal.style.cssText = `
      background: white;
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      max-width: 500px;
      width: 90%;
      padding: 24px;
      animation: slideUp 0.3s ease-out;
    `;

    modal.innerHTML = `
      <h3 style="margin: 0 0 16px 0; font-size: 20px; font-weight: 600; color: #111827;">${title}</h3>
      <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 1.5; color: #374151;">${message}</p>
      <div style="display: flex; gap: 12px; justify-content: flex-end;">
        <button class="confirm-cancel" style="
          padding: 10px 20px;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          background-color: #f3f4f6;
          color: #374151;
          min-width: 80px;
        ">Cancel</button>
        <button class="confirm-ok" style="
          padding: 10px 20px;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          background-color: #ef4444;
          color: white;
          min-width: 80px;
        ">Confirm</button>
      </div>
    `;

    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);

    const cleanup = () => {
      backdrop.style.animation = 'fadeOut 0.2s ease-out';
      setTimeout(() => {
        document.body.removeChild(backdrop);
      }, 200);
    };

    const handleConfirm = () => {
      cleanup();
      resolve(true);
    };

    const handleCancel = () => {
      cleanup();
      resolve(false);
    };

    modal.querySelector('.confirm-ok').addEventListener('click', handleConfirm);
    modal.querySelector('.confirm-cancel').addEventListener('click', handleCancel);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        handleCancel();
      }
    });

    // Add keydown handler for Escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        handleCancel();
        document.removeEventListener('keydown', handleEscape);
      }
    };
    document.addEventListener('keydown', handleEscape);
  });
};

