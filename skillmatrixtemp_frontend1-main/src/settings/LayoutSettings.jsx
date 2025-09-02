import React from 'react';
import { useAlert } from '../hooks/useContextStore';
import CustomPopup from '../components/Alert/CustomPopup';
import { Alert, Snackbar } from '@mui/material';

const LayoutSettings = ({ children }) => {
  const { snackbarAlert, handleCloseAlert, popupAlert, handleClosePopup } = useAlert();
  return (
    <>
      {snackbarAlert.alertStatus && (
        <Snackbar
          open={snackbarAlert.alertOpen}
          autoHideDuration={3000}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          onClose={handleCloseAlert}>
          <Alert
            severity={snackbarAlert.alertStatus === 'success' ? 'success' : 'error'}
            variant="filled"
            sx={{ width: '100%' }}>
            {snackbarAlert.alertMessage}
          </Alert>
        </Snackbar>
      )}

      {/* custom popup module  */}
      <CustomPopup popupAlert={popupAlert} handleClosePopup={handleClosePopup} />
      {children}
    </>
  );
};

export default LayoutSettings;
