import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import MainHeader from '../components/Header/MainHeader';
import AppContextProvider from '../contexts/AppContext';
import DisableContentMenu from '../services/tools/DisableContentMenu';
import DisableDevTools from '../services/tools/DisableDevTools';
import SessionValidate from '../middleware/SessionValidate';

const ProtectedLayout = () => {
  return (
    <AppContextProvider>
      {/* disable content menu  */}
      <DisableContentMenu />

      {/* disable  dev tools  */}
      {/* <DisableDevTools /> */}

      <SessionValidate>
        <div style={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
          <MainHeader />

          <Box
            component={'div'}
            sx={{
              width: '100%',
              minHeight: '85vh',
              backgroundColor: 'background.default',
            }}>
            <Outlet />
          </Box>
        </div>
      </SessionValidate>
    </AppContextProvider>
  );
};

export default ProtectedLayout;
