import { Button, Dialog, DialogActions, DialogContent, Slide, Typography } from '@mui/material';
import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { AppImages } from '../../constants/imageConstants';
import { useTranslation } from 'react-i18next';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const CustomPopup = ({ popupAlert, handleClosePopup }) => {
  const handleConfirm = () => handleClosePopup('confirmed');
  const handleCancel = () => handleClosePopup('canceled');

  const getLottieSrc = (status) => {
    switch (status) {
      case 'success':
        return AppImages.successLottie;
      case 'error':
        return AppImages.errorLottie;
      case 'info':
        return AppImages.infoLottie;
      case 'warning':
        return AppImages.warningLottie;
      default:
        return '';
    }
  };
  const { t } = useTranslation();
  return (
    <Dialog
      open={popupAlert?.openPopup}
      fullWidth
      maxWidth="xs"
      TransitionComponent={Transition}
      onClose={popupAlert?.popupOutSideClick ? handleCancel : null}>
      <DialogContent>
        {popupAlert?.popupStatus && (
          <DotLottieReact
            style={{ height: 200, width: '100%', objectFit: 'contain' }}
            src={getLottieSrc(popupAlert?.popupStatus)}
            loop={false}
            autoplay
          />
        )}

        <Typography variant="h6" gutterBottom sx={{ textAlign: 'center' }}>
          {popupAlert?.popupTitle}
        </Typography>
        <Typography variant="subtitle1" color={'text.secondary'} sx={{ textAlign: 'center' }}>
          {popupAlert?.popupMessage}
        </Typography>
      </DialogContent>
      <DialogActions>
        {popupAlert?.popupCancelButton && (
          <Button variant="outlined" onClick={handleCancel}>
            {t('buttons.cancel')}
          </Button>
        )}
        <Button variant="contained" onClick={handleConfirm}>
          {popupAlert?.popupButtonText || t('common.okay')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CustomPopup;
