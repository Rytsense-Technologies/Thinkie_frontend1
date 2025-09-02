import React from 'react';
import ConnectionError from '../pages/error/ConnectionError';
import AppError from '../pages/error/AppError';

const ErrorSettings = ({ children }) => {
  return (
    <ConnectionError>
      <AppError>{children}</AppError>
    </ConnectionError>
  );
};

export default ErrorSettings;
