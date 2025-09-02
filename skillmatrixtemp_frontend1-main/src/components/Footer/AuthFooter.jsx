import { Box, Typography } from '@mui/material';
import React from 'react';
import PackageJson from '../../../package.json';
import { AppColors } from '../../theme/colors/AppColors';

const AuthFooter = () => {
  return (
    <Box sx={{ width: '100%', padding: '16px 0', backgroundColor: 'background.default' }}>
      <Typography
        textAlign={'center'}
        component={'p'}
        sx={{
          fontSize: { xs: '13px', sm: '13px', md: '14px' },
          textTransform: 'capitalize',
          fontWeight: '500',
          color: AppColors.navy,
        }}>
        {`© Copyright ${1900 + new Date().getYear()} Northern Corridor Implementation Authority (NCIA). All Rights Reserved. V-${PackageJson.version}`}
      </Typography>
    </Box>
  );
};

export default AuthFooter;