import { createTheme, responsiveFontSizes, ThemeProvider } from '@mui/material/styles';
import React from 'react';
import { CssBaseline } from '@mui/material';
import { useCustomTheme } from '../hooks/useContextStore';

const CustomTheme = ({ children }) => {
  const { themeMode, primaryColor, primaryGradient, fontSize } = useCustomTheme();

  const calculateFontSize = (currentRem, value) => {
    // Convert the current rem size to pixels
    const currentPixels = parseFloat(currentRem) * 16;

    switch (value) {
      case 1: // Small
        return `${(currentPixels - 2).toFixed(1) / 16}rem`; // Decrease by 2px
      case 2: // Medium
        return `${currentRem}rem`; // Default size (no change)
      case 3: // Large
        return `${(currentPixels + 2).toFixed(1) / 16}rem`; // Increase by 2px
      default:
        return `${currentRem}rem`;
    }
  };

  let theme = createTheme({
    direction: 'ltr',
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          '*': {
            margin: 0,
            padding: 0,
          },
          '*::-webkit-scrollbar': {
            width: '16px',
            height: '16px',
          },
          '*::-webkit-scrollbar-track': {
            backgroundColor: 'transparent',
          },
          '*::-webkit-scrollbar-thumb': {
            backgroundColor: 'lightgray',
            borderRadius: '8px',
            border: '4px solid transparent',
            backgroundClip: 'padding-box',
            cursor: 'pointer',
          },
          '*::-webkit-scrollbar-corner': {
            display: 'none',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 25,
            boxShadow: 'none',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            width: 'auto !important',
            textTransform: 'capitalize',
            fontWeight: 500,
            letterSpacing: '0.5px',
            borderRadius: 25,
            textWrap: 'nowrap',
            fontSize: calculateFontSize(0.9, fontSize),
          },
          startIcon: {
            margin: '0 5px',
          },
          text: {
            backgroundColor: 'transparent !important',
          },
        },
      },
      MuiStack: {
        styleOverrides: {
          root: {
            flexWrap: 'wrap',
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiInputBase-root': {
              borderRadius: 25,
              fontSize: calculateFontSize(1, fontSize),
            },
            '& .MuiInputLabel-root': {
              color: '#3f51b5',
              fontSize: calculateFontSize(0.875, fontSize),
            },
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                border: '1px solid lightgray',
              },
              '&:hover fieldset': {
                border: '1px solid lightgray',
              },
              '&.Mui-focused fieldset': {
                border: '1px solid lightgray',
              },
            },
            '& .MuiFormHelperText-root': {
              color: '#f44336',
            },
            '& .MuiInputBase-input': {
              // padding: 12,
            },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 25,
            fontSize: calculateFontSize(1, fontSize),
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            borderRadius: 20,
            margin: '5px',
            height: '99%',
          },
        },
      },
      MuiDialogActions: {
        styleOverrides: {
          root: {
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            flexDirection: 'row',
            padding: 15,
            fontSize: calculateFontSize(1, fontSize),
          },
        },
      },
      MuiTableContainer: {
        styleOverrides: {
          root: {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
          },
        },
      },
      MuiPopover: {
        styleOverrides: {
          paper: {
            borderRadius: 10,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 20,
            fontSize: calculateFontSize(1, fontSize),
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: 'lightgray',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: 'lightgray',
            },
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: 'lightgray',
            },
          },
        },
      },
    },
    typography: {
      fontFamily: 'Poppins',
      h1: {
        fontSize: calculateFontSize(6, fontSize),
      },
      h2: {
        fontSize: calculateFontSize(3.75, fontSize),
      },
      h3: {
        fontSize: calculateFontSize(3, fontSize),
      },
      h4: {
        fontSize: calculateFontSize(2.125, fontSize),
      },
      h5: {
        fontSize: calculateFontSize(1.5, fontSize),
      },
      h6: {
        fontSize: calculateFontSize(1.25, fontSize),
      },
      body1: {
        fontSize: calculateFontSize(1, fontSize),
      },
      body2: {
        fontSize: calculateFontSize(0.875, fontSize),
      },
      subtitle1: {
        fontSize: calculateFontSize(1, fontSize),
        color: themeMode === 'light' ? 'rgba(0, 0, 0, 0.6)' : '#adb9ca',
      },
      subtitle2: {
        fontWeight: 400,
        fontSize: calculateFontSize(0.875, fontSize),
        color: themeMode === 'light' ? 'rgba(0, 0, 0, 0.6)' : '#adb9ca',
      },
    },
    palette: {
      mode: themeMode,
      primary: {
        light: primaryColor,
        main: primaryColor,
        dark: primaryColor,
      },
      text: {
        primary: themeMode === 'light' ? 'rgba(0, 0, 0, 0.87)' : '#adb9ca',
        secondary: themeMode === 'light' ? 'rgba(0, 0, 0, 0.6)' : '#adb9ca',
        // disabled: 'rgba(0, 0, 0, 0.38)',
      },
      background: {
        paper: themeMode === 'light' ? '#ffff' : '#1e242a',
        default: themeMode === 'light' ? '#f4f4f7' : '#101418',
        gradient: primaryGradient,
      },
    },
  });

  theme = responsiveFontSizes(theme);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline>{children}</CssBaseline>
    </ThemeProvider>
  );
};

export default CustomTheme;
