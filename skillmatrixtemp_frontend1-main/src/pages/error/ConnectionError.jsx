import { Box, Grid, Typography } from '@mui/material';
import React, { useState, useEffect } from 'react';
import { AppImages } from '../../constants/imageConstants';
import { useTranslation } from 'react-i18next';

const ConnectionError = ({ children }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  const { t } = useTranslation();
  if (!isOnline) {
    return (
      <Grid
        container
        spacing={0}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          backgroundColor: 'background.default',
        }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            maxHeight: '100%',
          }}>
          <img
            src={AppImages.NoInternetConnection}
            loading="lazy"
            style={{ height: '100%', minHeight: 300, maxHeight: 400 }}
          />
          <Typography variant="h5" mt={2} textAlign={'center'}>
            {t('errorPages.noInternet')}
          </Typography>
          <Typography variant="subtitle1" textAlign={'center'} paddingLeft={2} paddingRight={2}>
            {t('errorPages.noInternetDescription')}
          </Typography>
        </Box>
      </Grid>
    );
  }

  return <>{children}</>;
};

export default ConnectionError;
