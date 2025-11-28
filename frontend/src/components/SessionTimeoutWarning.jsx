import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getTimeUntilExpiration } from '../utils/jwt';

function SessionTimeoutWarning() {
  const { token, logout } = useAuth();
  const [showWarning, setShowWarning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(null);

  // check every 30 seconds if we need to show warning
  useEffect(() => {
    if (!token) {
      setShowWarning(false);
      return;
    }

    const checkSessionTimeout = () => {
      const remaining = getTimeUntilExpiration(token);
      
      if (remaining === null || remaining === 0) {
        logout();
        return;
      }

      // show warning 5 min before expiry
      const WARNING_TIME = 5 * 60 * 1000;
      
      if (remaining <= WARNING_TIME && remaining > 0) {
        setShowWarning(true);
        setTimeRemaining(remaining);
      } else {
        setShowWarning(false);
      }
    };

    checkSessionTimeout();

    const interval = setInterval(checkSessionTimeout, 30000);

    return () => {
      clearInterval(interval);
    };
  }, [token, logout]);

  // update countdown timer every second when warning is showing
  useEffect(() => {
    if (!showWarning || !token) return;

    const countdownInterval = setInterval(() => {
      const remaining = getTimeUntilExpiration(token);
      
      if (remaining === null || remaining === 0) {
        logout();
        return;
      }
      
      setTimeRemaining(remaining);
      
      if (remaining <= 0) {
        logout();
      }
    }, 1000);

    return () => clearInterval(countdownInterval);
  }, [showWarning, token, logout]);

  const handleStayLoggedIn = () => {
    setShowWarning(false);
  };

  const handleLogout = () => {
    logout();
    setShowWarning(false);
  };

  // format milliseconds to MM:SS
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!showWarning || !timeRemaining) {
    return null;
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="session-timeout-title"
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '0.5rem',
          maxWidth: '400px',
          width: '90%',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        }}
      >
        <h2
          id="session-timeout-title"
          style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '1rem',
          }}
        >
          Session Timeout Warning
        </h2>
        
        <p
          style={{
            color: '#6b7280',
            marginBottom: '1.5rem',
            fontSize: '1rem',
          }}
        >
          Your session will expire in{' '}
          <strong style={{ color: '#dc2626', fontSize: '1.25rem' }}>
            {formatTime(timeRemaining)}
          </strong>
          . Please save your work.
        </p>

        <div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'flex-end',
          }}
        >
          <button
            onClick={handleLogout}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#6b7280',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: '500',
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#4b5563';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#6b7280';
            }}
          >
            Logout Now
          </button>
          <button
            onClick={handleStayLoggedIn}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#b45309',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: '500',
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#92400e';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#b45309';
            }}>
            Stay Logged In
          </button>
        </div>
      </div>
    </div>
  );
}

export default SessionTimeoutWarning;

