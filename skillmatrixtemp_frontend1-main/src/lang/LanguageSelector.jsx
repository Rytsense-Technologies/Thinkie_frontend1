import React from 'react';
import { useTranslation } from 'react-i18next';
import { FormControl, Select, MenuItem, InputAdornment, IconButton } from '@mui/material';
import { GrLanguage } from 'react-icons/gr';

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  const handleChange = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <FormControl variant="outlined" fullWidth>
      <Select
        fullWidth
        startAdornment={
          <InputAdornment position="start">
            <IconButton disableRipple size="small">
              <GrLanguage />
            </IconButton>
          </InputAdornment>
        }
        labelId="language-selector-label"
        value={currentLanguage}
        onChange={handleChange}>
        <MenuItem value="en">English</MenuItem>
        <MenuItem value="ms">Melayu</MenuItem>
        {/* <MenuItem value="fr">Français</MenuItem>
        <MenuItem value="de">Deutsch</MenuItem>
        <MenuItem value="ja">日本語</MenuItem>
        <MenuItem value="ru">Русский</MenuItem>
        <MenuItem value="es">Español</MenuItem> */}
      </Select>
    </FormControl>
  );
};

export default LanguageSelector;
