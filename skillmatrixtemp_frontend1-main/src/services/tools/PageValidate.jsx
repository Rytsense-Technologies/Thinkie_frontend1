import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Stack, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { IoWarning } from 'react-icons/io5';
import { useLocation, useNavigate } from 'react-router-dom';

const PageValidate = () => {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    let activePath = localStorage.getItem('activePath');

    if (activePath === currentPath) {
      setOpen(true);
    } else {
      // Set current path as active
      localStorage.setItem('activePath', currentPath);
    }

    // Listen for changes in local storage
    window.addEventListener('storage', handleStorageChange);

    // Cleanup function
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [currentPath]);

  const handleStorageChange = (event) => {
    if (event.key === 'activePath' && event.newValue !== currentPath) {
      setOpen(false);
    }
  };

  const handleClose = () => {
    const basePath = import.meta.env.VITE_BASE_PATH || '/';
    setOpen(false);
    navigate(basePath);
  };

  // Handle page unload
  const handleBeforeUnload = () => {
    if (localStorage.getItem('activePath') === currentPath) {
      localStorage.removeItem('activePath');
    }
  };

  // Add beforeunload event listener
  useEffect(() => {
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  return (
    <Dialog open={open} maxWidth={'xs'}>
      <DialogTitle>
        <Stack direction={'row'} alignItems={'center'}>
          <IconButton size="small" disableRipple disableFocusRipple disableTouchRipple color="error">
            <IoWarning size={23} />
          </IconButton>
          <Typography color={'error'} variant="h6">
            Alert!!!
          </Typography>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Typography color={'text.secondary'} variant="subtitle1">
          This page is already open in another tab. Redirecting to the dashboard.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button variant="outlined" onClick={handleClose} color="error">
          Continue
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PageValidate;
