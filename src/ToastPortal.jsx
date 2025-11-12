import React, { useEffect, useRef, useState } from 'react';

const genId = () => Math.random().toString(36).slice(2, 9);
/**file này dùng để hiện lên thông báo */
export default function ToastPortal() {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef({});

  useEffect(() => {
    const api = (message, options = {}) => {
      const id = genId();
      const duration = options.duration ?? 1500;
      const type = options.type ?? 'success';
      setToasts(prev => [...prev, { id, message, type }]);
      timersRef.current[id] = setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
        clearTimeout(timersRef.current[id]);
        delete timersRef.current[id];
      }, duration);
    };
    window.toast = api;
    return () => {
      Object.values(timersRef.current).forEach(clearTimeout);
      timersRef.current = {};
      if (window.toast === api) delete window.toast;
    };
  }, []);

  const dismiss = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
  };

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`} onClick={() => dismiss(t.id)}>
          <span className="toast-message">{t.message}</span>
        </div>
      ))}
    </div>
  );
}


