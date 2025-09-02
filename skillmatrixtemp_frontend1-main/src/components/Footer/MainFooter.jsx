import { Box, Typography } from '@mui/material';
import React from 'react';

const MainFooter = () => {
  return (
    <Box sx={{ p: 2 }}>
      <Typography textAlign={'center'} color={'text.secondary'}>
        {' '}
        Powered by{' '}
        <Typography textAlign={'center'} color={'primary.main'} component={'span'}>
          MMT Universal Academy Sdn Bhd
        </Typography>
      </Typography>
    </Box>
  );
};

export default MainFooter;
