import React, { useEffect, useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Stack, Typography } from '@mui/material';
import { IoWarning } from 'react-icons/io5';
import { postData } from '../api/apiService';
import { AppUrl } from '../../constants/apiUrlConstants';
import { useTranslation } from 'react-i18next';

const OfflinePageTrack = () => {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const incrementCount = () => {
      setCount((prevCount) => {
        const newCount = prevCount + 1;
        // setLocalStorage('offline', newCount);
        return newCount;
      });
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        incrementCount();
        setOpen(true);
      }
    };

    const handleWindowBlur = () => {
      incrementCount();
      setOpen(true);
    };

    const handleMouseLeave = (e) => {
      if (e.relatedTarget === null) {
        incrementCount();
        setOpen(true);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const SubmitAssessment = async () => {
    await postData(AppUrl.assessmentOffTab);
    setOpen(false);
  };

  return (
    <>
      <Dialog open={open} maxWidth={'xs'}>
        <DialogTitle>
          <Stack direction={'row'} alignItems={'center'}>
            <IconButton size="small" disableRipple disableFocusRipple disableTouchRipple color="error">
              <IoWarning size={23} />
            </IconButton>
            <Typography color={'error'} variant="h6">
              {t('common.warning')}
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Typography color={'text.secondary'} variant="subtitle1">
            {t('errorPages.offTabDescription')}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant="contained" onClick={SubmitAssessment} color="error">
            {t('buttons.continue')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default OfflinePageTrack;
