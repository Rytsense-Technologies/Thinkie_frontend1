import React, { useState } from 'react';
import { useIdleTimer } from 'react-idle-timer';
import { useNavigate } from 'react-router-dom';
import { logoutCandidate } from '../components/logout/logout';
import Swal from 'sweetalert2';

const SessionValidate = ({ children }) => {
  const [isTimedOut, setIsTimedOut] = useState(false);
  const basePath = import.meta.env.VITE_BASE_PATH || '/';
  const navigate = useNavigate();
  const onIdle = async () => {
    setIsTimedOut(true);
    Swal.fire({
      title: 'Session Expired',
      text: 'Your session has expired. Please log in again.',
      icon: 'error',

      confirmButtonText: 'Continue',
      timer: 10000, // Auto-close after 5 seconds
      timerProgressBar: true, // Show progress bar
      willClose: () => {
        Swal.close();
      },
    }).finally(() => {
      logoutCandidate({ navigation: () => navigate(basePath) });
    });
  };

  const onActive = () => {
    setIsTimedOut(false);
  };
  useIdleTimer({
    onIdle,
    onActive,
    timeout: 5 * 60 * 1000,
    crossTab: true,
  });
  return <>{children}</>;
};

export default SessionValidate;
