import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Switch,
  Typography,
  Stack,
  Box,
  styled,
  Grid,
  IconButton,
  Divider,
  Slider,
} from '@mui/material';
import LanguageSelector from '../../lang/LanguageSelector';
import { IoPartlySunnyOutline } from 'react-icons/io5';
import { FaCloudMoon } from 'react-icons/fa';
import { useCustomTheme } from '../../hooks/useContextStore';
import { TbSettings } from 'react-icons/tb';
import { LuCheckCircle } from 'react-icons/lu';
import { useTranslation } from 'react-i18next';
import { CustomSwitch } from '../../theme/styles/CustomStyles';

const SettingsMenu = ({ open, close }) => {
  const { themeMode, toggleTheme, changePrimaryColor, primaryColor, fontSize, setFontSize } = useCustomTheme();

  const customColors = [
    // Blue color scheme
    {
      light: {
        primaryColor: '#2196f3', // Light blue
        primaryGradient: 'linear-gradient(45deg, #2196f3 30%, #1976d2 90%)',
      },
      dark: {
        primaryColor: '#1e88e5', // Darker blue
        primaryGradient: 'linear-gradient(45deg, #1e88e5 30%, #1565c0 90%)',
      },
    },

    // Orange color scheme
    {
      light: {
        primaryColor: '#ff9800', // Orange
        primaryGradient: 'linear-gradient(45deg, #ff9800 30%, #f57c00 90%)',
      },
      dark: {
        primaryColor: '#f57c00', // Darker orange
        primaryGradient: 'linear-gradient(45deg, #f57c00 30%, #ef6c00 90%)',
      },
    },

    // Purple color scheme
    {
      light: {
        primaryColor: '#9c27b0', // Purple
        primaryGradient: 'linear-gradient(45deg, #9c27b0 30%, #7b1fa2 90%)',
      },
      dark: {
        primaryColor: '#6a1b9a', // Darker purple
        primaryGradient: 'linear-gradient(45deg, #6a1b9a 30%, #4a148c 90%)',
      },
    },

    // Teal color scheme
    {
      light: {
        primaryColor: '#00bcd4', // Teal
        primaryGradient: 'linear-gradient(45deg, #00bcd4 30%, #00acc1 90%)',
      },
      dark: {
        primaryColor: '#00acc1', // Darker teal
        primaryGradient: 'linear-gradient(45deg, #00acc1 30%, #0097a7 90%)',
      },
    },

    // Pink color scheme
    {
      light: {
        primaryColor: '#e91e63', // Pink
        primaryGradient: 'linear-gradient(45deg, #e91e63 30%, #d81b60 90%)',
      },
      dark: {
        primaryColor: '#d81b60', // Darker pink
        primaryGradient: 'linear-gradient(45deg, #d81b60 30%, #c2185b 90%)',
      },
    },

    // Indigo color scheme
    {
      light: {
        primaryColor: '#3f51b5', // Indigo
        primaryGradient: 'linear-gradient(45deg, #3f51b5 30%, #303f9f 90%)',
      },
      dark: {
        primaryColor: '#303f9f', // Darker indigo
        primaryGradient: 'linear-gradient(45deg, #303f9f 30%, #283593 90%)',
      },
    },

    // Mint color scheme
    {
      light: {
        primaryColor: '#009688', // Mint
        primaryGradient: 'linear-gradient(45deg, #009688 30%, #00897b 90%)',
      },
      dark: {
        primaryColor: '#00897b', // Darker mint
        primaryGradient: 'linear-gradient(45deg, #00897b 30%, #00796b 90%)',
      },
    },

    // Coral color scheme
    {
      light: {
        primaryColor: '#ff6f61', // Coral
        primaryGradient: 'linear-gradient(45deg, #ff6f61 30%, #e57373 90%)',
      },
      dark: {
        primaryColor: '#e57373', // Darker coral
        primaryGradient: 'linear-gradient(45deg, #e57373 30%, #ef5350 90%)',
      },
    },

    // Slate Blue color scheme
    {
      light: {
        primaryColor: '#6a5acd', // Slate blue
        primaryGradient: 'linear-gradient(45deg, #6a5acd 30%, #5c4b9b 90%)',
      },
      dark: {
        primaryColor: '#5c4b9b', // Darker slate blue
        primaryGradient: 'linear-gradient(45deg, #5c4b9b 30%, #4a3f75 90%)',
      },
    },

    //  Olive Green
    {
      light: {
        primaryColor: '#8c8c2f', // Olive green
        primaryGradient: 'linear-gradient(45deg, #8c8c2f 30%, #6d6d1f 90%)',
      },
      dark: {
        primaryColor: '#6d6d1f', // Darker olive green
        primaryGradient: 'linear-gradient(45deg, #6d6d1f 30%, #4a4a14 90%)',
      },
    },
  ];
  const { t } = useTranslation();
  return (
    <>
      <Dialog open={open} maxWidth={'xs'} fullWidth>
        <DialogTitle>
          <Stack direction={'row'} alignItems={'center'} spacing={1}>
            <TbSettings size={20} />
            <Typography sx={{ fontWeight: 500 }}>{t('common.settings')}</Typography>
          </Stack>
        </DialogTitle>
        <Divider />
        <DialogContent>
          <Typography pb={1} gutterBottom>
            {t('common.selectLanguage')}
          </Typography>
          <LanguageSelector />
          <Typography mt={2} pb={1} gutterBottom>
            {t('common.selectTheme')}
          </Typography>
          <Box sx={{ border: '1px solid lightgray', borderRadius: 5, p: 1.5 }}>
            <Stack direction={'row'} justifyContent={'center'} spacing={3} alignItems={'center'}>
              <Stack direction={'row'} spacing={1} alignItems={'center'}>
                <IoPartlySunnyOutline size={20} />
                <Typography variant="subtitle1" sx={{ display: { xs: 'none', sm: 'block' } }}>
                  {t('common.lightMode')}
                </Typography>
              </Stack>
              <CustomSwitch onChange={toggleTheme} checked={themeMode != 'light' ? true : false} />
              <Stack direction={'row'} spacing={1} alignItems={'center'}>
                <Typography sx={{ display: { xs: 'none', sm: 'block' } }} variant="subtitle1">
                  {t('common.darkMode')}
                </Typography>
                <FaCloudMoon size={20} />
              </Stack>
            </Stack>
          </Box>
          <Typography mt={2} pb={1} gutterBottom>
            {t('common.primaryColor')}
          </Typography>
          <Grid container justifyContent={'center'} spacing={1}>
            {customColors.map((color, index) => (
              <Grid item key={index}>
                {primaryColor == color[themeMode].primaryColor ? (
                  <IconButton
                    disableRipple
                    style={{
                      backgroundColor: color[themeMode].primaryColor,
                      height: 30,
                      width: 30,
                      cursor: 'not-allowed',
                    }}>
                    <LuCheckCircle color="#ffff" />
                  </IconButton>
                ) : (
                  <IconButton
                    style={{
                      backgroundColor: color[themeMode].primaryColor,
                      height: 30,
                      width: 30,
                    }}
                    onClick={() => changePrimaryColor(color)}></IconButton>
                )}
              </Grid>
            ))}
          </Grid>
          <Typography mt={2}>{t('common.selectFont')}</Typography>
          <Stack direction={'row'} justifyContent={'center'}>
            <Slider
              value={fontSize}
              min={1}
              max={3}
              marks={[
                { value: 1, label: t('common.small') },
                { value: 2, label: t('common.medium') },
                { value: 3, label: t('common.large') },
              ]}
              onChange={(e, newValue) => setFontSize(newValue)}
              sx={{ m: 2 }}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'end' }}>
          <Button variant="contained" size="small" disableRipple onClick={close}>
            {t('buttons.close')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default SettingsMenu;
