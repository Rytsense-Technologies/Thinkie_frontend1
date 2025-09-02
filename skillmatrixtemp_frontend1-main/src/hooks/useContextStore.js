import { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { ThemeContext } from '../contexts/ThemeContext';
import { AlertContext } from '../contexts/AlertContext';

export const useCustomTheme = () => useContext(ThemeContext);
export const useStore = () => useContext(AppContext);
export const useAlert = () => useContext(AlertContext);
