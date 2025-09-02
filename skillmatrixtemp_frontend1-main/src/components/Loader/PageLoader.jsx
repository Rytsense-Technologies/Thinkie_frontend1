import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Stack, Typography, useTheme } from '@mui/material';
import { AppImages } from '../../constants/imageConstants';
import { AppExternalLinks } from '../../constants/linksConstants';

const LoadingText = () => {
  const [dots, setDots] = useState('');
  useEffect(() => {
    const intervalId = setInterval(() => {
      setDots((prevDots) => {
        if (prevDots === '.....') {
          return '';
        } else {
          return prevDots + '.';
        }
      });
    }, 500);

    return () => clearInterval(intervalId);
  }, []);
  return (
    <Stack direction={'row'} spacing={0.5} sx={{ position: 'relative', top: -35, height: '15px' }}>
      <Typography
        style={{
          color: '#ffff',
          fontSize: '15px',
          background: 'transparent',
          textShadow: '0 0 1px rgba(255, 255, 255,0.9) ',
        }}>
        Just a moment
      </Typography>
      <Typography
        sx={{
          color: '#ffff',
          letterSpacing: '2px',
          width: '10px',
          height: '100%',
          fontSize: '15px',
          background: 'transparent',
          textShadow: '0 0 1px rgba(255, 255, 255,0.9) ',
        }}>
        {dots}
      </Typography>
    </Stack>
  );
};

const PageLoader = () => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        position: 'absolute',
        left: 0,
        top: 0,
        zIndex: 999999,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: theme.palette.background.gradient,
        cursor: 'wait',
        userSelect: 'none',
      }}>
      <img
        src={theme.palette.mode == 'light' ? AppExternalLinks.appLogoLight : AppExternalLinks.appLogoDark}
        width={50}
        height={50}
        style={{
          objectFit: 'contain',
          borderRadius: '50%',
          background: '#fff',
          padding: '10px',
          boxShadow: '0 0 20px 2px rgba(255, 255, 255,0.8) ',
        }}
      />
      <CircularProgress
        sx={{
          position: 'relative',
          top: -57,
          left: 0,
          color: '#fff',
        }}
        thickness={1.5}
        size={65}
      />
      <LoadingText />
    </Box>
  );
};

export default PageLoader;
