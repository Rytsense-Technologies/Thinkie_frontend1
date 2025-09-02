import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Typography, Button, Box, Divider } from '@mui/material';
import { IoClose } from 'react-icons/io5';
import { TiTick } from 'react-icons/ti';
import { useTranslation } from 'react-i18next';

const SubmitReportConfirmation = ({ open, onClose, handleConfirmSubmit, isLoading }) => {
  const { t } = useTranslation();
  return (
    <Dialog open={open} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>{t('report.submitReport')}</DialogTitle>
      <Divider variant="middle" />
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly' }}>
        <Box>
          <Typography sx={{ margin: 1 }}>{t('report.reportAlert')}</Typography>
          <Typography color="error.main" sx={{ margin: 1 }}>
            {t('report.commentAlert')}
          </Typography>
        </Box>
      </DialogContent>
      <Divider variant="middle" />
      <DialogActions sx={{ justifyContent: 'space-evenly' }}>
        <Button variant="contained" onClick={onClose} color="error" startIcon={<IoClose />}>
          {t('common.cancel')}
        </Button>
        <Button variant="contained" disabled={isLoading} onClick={handleConfirmSubmit} startIcon={<TiTick />}>
          {isLoading ? t('common.pleaseWait') : t('common.submit')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SubmitReportConfirmation;
