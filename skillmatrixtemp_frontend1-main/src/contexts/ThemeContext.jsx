import React, { createContext, useEffect, useMemo, useState } from 'react';
import CustomTheme from '../theme/CustomTheme';

export const ThemeContext = createContext();

const ThemeContextProvider = ({ children }) => {
  const savedSettings = JSON.parse(localStorage.getItem('themeSettings'));

  const defaultSettings = {
    light: {
      primaryColor: '#2196f3',
      primaryGradient: 'linear-gradient(45deg, #2196f3 30%, #1976d2 90%)',
    },
    dark: {
      primaryColor: '#1e88e5',
      primaryGradient: 'linear-gradient(45deg, #1e88e5 30%, #1565c0 90%)',
    },
  };

  const [themeMode, setThemeMode] = useState(savedSettings?.themeMode ?? 'light');
  const [themeColors, setThemeColors] = useState(savedSettings ?? defaultSettings);
  const [fontSize, setFontSize] = useState(2);
  const toggleTheme = () => {
    const newMode = themeMode === 'light' ? 'dark' : 'light';
    setThemeMode(newMode);
  };

  const changePrimaryColor = (color) => {
    setThemeColors(color);
  };

  useEffect(() => {
    const themeSettings = {
      ...themeColors,
      themeMode,
    };

    localStorage.setItem('themeSettings', JSON.stringify(themeSettings));
  }, [themeMode, themeColors]);

  const value = useMemo(
    () => ({
      themeMode,
      toggleTheme,
      changePrimaryColor,
      primaryColor: themeColors[themeMode]?.primaryColor,
      primaryGradient: themeColors[themeMode]?.primaryGradient,
      fontSize,
      setFontSize,
    }),
    [themeMode, themeColors, fontSize],
  );

  return (
    <ThemeContext.Provider value={value}>
      <CustomTheme>{children}</CustomTheme>
    </ThemeContext.Provider>
  );
};

export default ThemeContextProvider;
