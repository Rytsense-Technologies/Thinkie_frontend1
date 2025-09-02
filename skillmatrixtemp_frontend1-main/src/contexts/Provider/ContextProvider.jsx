import React from 'react';
import ThemeContextProvider from '../ThemeContext';
import AlertContextProvider from '../AlertContext';

const ContextProvider = ({ children }) => {
  return (
    <ThemeContextProvider>
      <AlertContextProvider>{children}</AlertContextProvider>
    </ThemeContextProvider>
  );
};

export default ContextProvider;
