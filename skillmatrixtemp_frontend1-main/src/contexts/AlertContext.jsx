import React, { createContext, useState, useMemo } from 'react';

export const AlertContext = createContext();

const AlertContextProvider = ({ children }) => {
  const [snackbarAlert, setSnackbarAlert] = useState({
    alertOpen: false,
    alertMessage: '',
    alertStatus: '',
  });

  const [popupAlert, setPopupAlert] = useState({
    openPopup: false,
    popupTitle: '',
    popupMessage: '',
    popupStatus: '',
    popupOutSideClick: false,
    popupCancelButton: false,
    popupButtonText: null,
    resolve: null,
    reject: null,
  });

  const showAlert = (value) => {
    setSnackbarAlert({
      alertOpen: true,
      alertMessage: value.message,
      alertStatus: value.status,
    });
  };

  const handleCloseAlert = () => {
    setSnackbarAlert({
      alertOpen: false,
      alertMessage: '',
      alertStatus: '',
    });
  };

  const showPopup = (value) => {
    return new Promise((resolve, reject) => {
      setPopupAlert({
        openPopup: true,
        popupTitle: value.title ?? '',
        popupMessage: value.message ?? '',
        popupStatus: value.status,
        popupOutSideClick: value.allowOutsideClick ?? false,
        popupCancelButton: value.showCancelButton ?? false,
        popupButtonText: value.confirmButtonText ?? null,
        resolve,
        reject,
      });
    });
  };

  const handleClosePopup = (result = 'isConfirmed') => {
    setPopupAlert((prev) => {
      if (result === 'dismiss' && prev.reject) prev.reject('dismiss');
      else if (prev.resolve) prev.resolve('isConfirmed');
      return {
        ...prev,
        openPopup: false,
        popupTitle: '',
        popupMessage: '',
        popupStatus: '',
        popupOutSideClick: false,
        popupCancelButton: false,
        popupButtonText: null,
        resolve: null,
        reject: null,
      };
    });
  };

  const contextValue = useMemo(
    () => ({
      snackbarAlert,
      showAlert,
      handleCloseAlert,
      popupAlert,
      showPopup,
      handleClosePopup,
    }),
    [snackbarAlert, popupAlert],
  );

  return <AlertContext.Provider value={contextValue}>{children}</AlertContext.Provider>;
};

export default AlertContextProvider;
