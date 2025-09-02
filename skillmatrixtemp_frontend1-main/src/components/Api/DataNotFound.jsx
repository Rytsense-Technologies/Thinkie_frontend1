import { Box, Stack, Typography } from '@mui/material';
import React from 'react';
import { AppImages } from '../../constants/imageConstants';
import { useTranslation } from 'react-i18next';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const DataNotFound = () => {
  const { t } = useTranslation();
  return (
    <Stack direction={'row'} justifyContent={'center'} alignItems={'center'} height={250}>
      <Box sx={{ height: '100%' }}>
        <DotLottieReact
          style={{ height: 250, width: '100%', objectFit: 'contain' }}
          src={AppImages.dataNotFoundLottie}
          loop={true}
          autoplay
        />
        <Typography variant="subtitle1" textAlign={'center'}>
          {t('common.dataNotFound')}
        </Typography>
      </Box>
    </Stack>
  );
};

export default DataNotFound;
