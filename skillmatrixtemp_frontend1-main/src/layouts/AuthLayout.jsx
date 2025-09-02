import { Box } from '@mui/material';
import React from 'react';
import { Outlet } from 'react-router-dom';
import AuthHeader from '../components/Header/AuthHeader';

const AuthLayout = () => {
  return (
    <div style={{ minHeight: '100vh' }}>
      <AuthHeader />

      <Box
        component={'div'}
        sx={{
          backgroundColor: 'background.default',
          width: '100%',
          minHeight: '85vh',
        }}>
        <Outlet />
      </Box>
    </div>
  );
};

export default AuthLayout;
