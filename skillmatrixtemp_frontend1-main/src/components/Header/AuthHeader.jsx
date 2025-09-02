import { Box, Stack, useTheme } from '@mui/material';
import React from 'react';
import { AppImages } from '../../constants/imageConstants';
import { AppExternalLinks } from '../../constants/linksConstants';

const AuthHeader = () => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        height: '70px',
        width: '100%',
        backgroundColor: 'background.paper',
        position: 'sticky',
        top: '0',
        zIndex: '9999',
      }}>
      <Stack
        direction={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
        height={'100%'}
        width={'100%'}
        sx={{ padding: '10px 25px' }}>
        <img
          src={theme.palette.mode == 'light' ? AppExternalLinks.appLogoLight : AppExternalLinks.appLogoDark}
          height={'40px'}
          style={{ objectFit: 'contain' }}
        />
      </Stack>
    </Box>
  );
};

export default AuthHeader;
