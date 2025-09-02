import { Box, Stack, Typography } from '@mui/material';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { AppImages } from '../../constants/imageConstants';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const DataLoading = () => {
  const { t } = useTranslation();
  return (
    <Stack direction={'row'} justifyContent={'center'} alignItems={'center'} height={250}>
      <Box sx={{ height: '100%' }}>
        <DotLottieReact
          style={{ height: 250, width: '100%', objectFit: 'contain' }}
          src={AppImages.loadingLottie}
          loop={true}
          autoplay
        />
        <Typography variant="subtitle1" textAlign={'center'}>
          {t('common.dataLoading')}
        </Typography>
      </Box>
    </Stack>
  );
};

export default DataLoading;
