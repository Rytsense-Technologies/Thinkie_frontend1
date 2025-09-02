import React, { useState } from 'react';
import { Box, Stack, Avatar, Popover, MenuItem, Typography, IconButton, Divider } from '@mui/material';
import { AppImages } from '../../constants/imageConstants';
import { IoMdArrowDropdown } from 'react-icons/io';
import { useLocation, useNavigate } from 'react-router-dom';
import { IoPartlySunnyOutline } from 'react-icons/io5';
import { logoutCandidate } from '../logout/logout';
import { MdSpaceDashboard } from 'react-icons/md';
import SettingsMenu from './SettingsMenu';
import { useCustomTheme, useStore } from '../../hooks/useContextStore';
import { useTranslation } from 'react-i18next';
import ChangePassword from './ChangePassword';
import { FaCloudMoon, FaFingerprint, FaUserAlt } from 'react-icons/fa';
import { CustomSwitch } from '../../theme/styles/CustomStyles';
import { PiPowerBold } from 'react-icons/pi';
import { LuSettings2 } from 'react-icons/lu';
import { AppExternalLinks } from '../../constants/linksConstants';

const MainHeader = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [openSettingsModel, setOpenSettingsModel] = useState(false);
  const [openPasswordModel, setOpenPasswordModel] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isCandidateAssessment = location.pathname === '/candidate/assessment';

  const { themeMode, toggleTheme, primaryColor } = useCustomTheme();
  const { userData } = useStore();
  const { t } = useTranslation();
  const apiCompLogo = userData?.companyLogoPath;
  const companyImage = `${AppExternalLinks.imageBaseUrl}/${apiCompLogo}`;

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  const handleNavigate = (path) => {
    navigate(path);
    handleClose();
  };

  return (
    <>
      <Box
        sx={{
          height: '100%',
          width: '100%',
          backgroundColor: 'background.paper',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          padding: 0.5,
        }}>
        <Stack
          direction={'row'}
          alignItems={'center'}
          justifyContent={'space-between'}
          height={'100%'}
          width={'100%'}
          sx={{ padding: '10px 25px' }}>
          <img
            src={themeMode == 'light' ? AppExternalLinks.appLogoLight : AppExternalLinks.appLogoDark}
            height={'40px'}
            style={{ objectFit: 'contain' }}
          />

          <Stack direction={'row'} spacing={1} alignItems={'center'}>
            <Avatar alt="Travis Howard" src={companyImage} />
            <Typography
              variant="subtitle2"
              aria-describedby={id}
              onClick={handleClick}
              sx={{
                backgroundColor: 'transparent !important',
                maxWidth: 80,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                fontWeight: 500,
              }}>
              {userData?.name}
            </Typography>
            <IconButton onClick={handleClick} size="small">
              <IoMdArrowDropdown />
            </IconButton>
            <Popover
              id={id}
              open={open}
              anchorEl={anchorEl}
              onClose={handleClose}
              sx={{
                zIndex: 10000,
                mt: 3.5,
                display: anchorEl ? 'initial' : 'none',
                '& .MuiPaper-root': {
                  boxShadow: 'none',
                  backgroundColor: 'background.paper',
                },
              }}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}>
              {isCandidateAssessment ? (
                <>
                  <MenuItem>
                    <Stack
                      direction={'row'}
                      justifyContent={'center'}
                      spacing={3}
                      alignItems={'center'}
                      sx={{ padding: '0.2rem 1rem' }}>
                      <IoPartlySunnyOutline size={20} />
                      <CustomSwitch onChange={toggleTheme} checked={themeMode != 'light' ? true : false} />
                      <FaCloudMoon size={20} />
                    </Stack>
                  </MenuItem>
                  <Divider />
                </>
              ) : (
                <>
                  <MenuItem onClick={() => handleNavigate('dashboard')}>
                    <Stack
                      justifyContent={'start'}
                      direction={'row'}
                      alignItems={'center'}
                      spacing={2}
                      sx={{ padding: '0.2rem 1rem' }}>
                      <MdSpaceDashboard size={20} />
                      <Typography variant="subtitle1">{t('common.dashboard')}</Typography>
                    </Stack>
                  </MenuItem>
                  <MenuItem onClick={() => handleNavigate('profile')}>
                    <Stack
                      direction={'row'}
                      justifyContent={'start'}
                      alignItems={'center'}
                      spacing={2}
                      sx={{ padding: '0.2rem 1rem' }}>
                      <FaUserAlt size={18} />
                      <Typography variant="subtitle1">{t('common.account')}</Typography>
                    </Stack>
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      handleClose();
                      setOpenPasswordModel(true);
                    }}>
                    <Stack
                      direction={'row'}
                      justifyContent={'start'}
                      alignItems={'center'}
                      spacing={2}
                      sx={{ padding: '0.2rem 1rem' }}>
                      <FaFingerprint size={18} />
                      <Typography variant="subtitle1">{t('common.security')}</Typography>
                    </Stack>
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      handleClose();
                      setOpenSettingsModel(true);
                    }}>
                    <Stack
                      direction={'row'}
                      justifyContent={'start'}
                      alignItems={'center'}
                      spacing={2}
                      sx={{ padding: '0.2rem 1rem' }}>
                      <LuSettings2 size={20} />
                      <Typography variant="subtitle1">{t('common.settings')}</Typography>
                    </Stack>
                  </MenuItem>
                </>
              )}

              <MenuItem
                onClick={() => {
                  handleClose();
                  logoutCandidate({ navigation: () => navigate('/auth') });
                }}>
                <Stack
                  direction={'row'}
                  justifyContent={'start'}
                  alignItems={'center'}
                  spacing={2}
                  sx={{ padding: '0.2rem 1rem' }}>
                  <PiPowerBold size={20} />
                  <Typography variant="subtitle1">{t('common.logout')}</Typography>
                </Stack>
              </MenuItem>
            </Popover>
          </Stack>
        </Stack>
      </Box>
      <SettingsMenu open={openSettingsModel} close={() => setOpenSettingsModel(false)} />
      <ChangePassword open={openPasswordModel} close={() => setOpenPasswordModel(false)} />
    </>
  );
};

export default MainHeader;
