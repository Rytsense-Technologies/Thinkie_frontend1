import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Typography } from '@mui/material';

const TimeCount = ({ time, setTime, submitFn }) => {
  const timerRef = useRef(null);

  const formatTime = useCallback((seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}m:${secs.toString().padStart(2, '0')}s`;
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTime((prevTime) => {
        if (prevTime > 0) {
          return prevTime - 1;
        } else {
          clearInterval(timerRef.current);
          return 0;
        }
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (time == 0) {
      submitFn();
    }
  }, [time]);
  return (
    <Typography variant="h6" sx={{ letterSpacing: 1 }}>
      {formatTime(time)}
    </Typography>
  );
};

export default TimeCount;
