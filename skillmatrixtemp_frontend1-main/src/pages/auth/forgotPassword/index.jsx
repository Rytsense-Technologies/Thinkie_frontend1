import React, { useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  Grid,
  InputAdornment,
  InputLabel,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import { AppImages } from '../../../constants/imageConstants';
import { IoSettingsOutline } from 'react-icons/io5';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { TbMailFilled } from 'react-icons/tb';
import { useNavigate } from 'react-router-dom';
import { postData } from '../../../services/api/apiService';
import { useAlert } from '../../../hooks/useContextStore';
import { AppUrl } from '../../../constants/apiUrlConstants';
import SettingsMenu from '../../../components/Header/SettingsMenu';
import { AppExternalLinks } from '../../../constants/linksConstants';

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false);
  const [openSettingsModel, setOpenSettingsModel] = useState(false);
  const basePath = import.meta.env.VITE_BASE_PATH || '/';
  const theme = useTheme();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { t } = useTranslation();
  const { showAlert, showPopup } = useAlert();
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    setLoading(true);
    await postData(AppUrl.candidateForgotPassword, data)
      .then((res) => {
        if (res?.status == 1) {
          showPopup({
            title: t(`common.success`),
            message: res?.message,
            status: 'success',
            allowOutsideClick: true,
            confirmButtonText: t('common.continue'),
          }).finally(() => navigate(basePath));
        } else {
          showAlert({
            message: res?.message,
            status: 'error',
          });
        }
      })
      .catch((er) => {
        showAlert({
          message: t('apiMessages.unknownError'),
          status: 'error',
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const handleCloseSettings = () => {
    setOpenSettingsModel(false);
  };
  return (
    <>
      <Stack direction={'row'} display={'flex'} justifyContent={'center'} alignItems={'center'} height={'100vh'}>
        <Grid container>
          <Grid
            item
            xs={12}
            sm={12}
            md={6}
            sx={{
              bgcolor: 'background.paper',
              width: '100%',
              minHeight: '100vh',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Stack
              sx={{ width: { xs: '90%', md: '60%' } }}
              alignItems={'center'}
              justifyContent={'space-between'}
              direction={'column'}
              width={'100%'}
              spacing={5}
              padding={'2'}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                }}>
                <Box
                  component="img"
                  sx={{ height: '80px', width: '120px', objectFit: 'contain' }}
                  src={theme.palette.mode == 'light' ? AppExternalLinks.appLogoLight : AppExternalLinks.appLogoDark}
                  alt="logo"
                />
                <Button
                  sx={{ color: 'text.secondary' }}
                  onClick={() => setOpenSettingsModel(true)}
                  disableRipple
                  type="text"
                  startIcon={<IoSettingsOutline />}>
                  {t('common.settings')}
                </Button>
              </Box>

              <Box>
                <Typography variant="h4" textAlign={'center'} color={`primary.dark`} fontWeight={400} gutterBottom>
                  {t('forgotPassword.pageTitle')}
                </Typography>
                <Typography textAlign={'center'} variant="subtitle2">
                  {t('forgotPassword.instructions')}
                </Typography>
              </Box>

              <form action="" method="post" onSubmit={handleSubmit(onSubmit)} style={{ width: '100%', padding: '10px' }}>
                <InputLabel>{t('login.emailLabel')}</InputLabel>
                <FormControl fullWidth>
                  <TextField
                    autoComplete="off"
                    {...register('email', {
                      required: `${t('validation.emailRequired')}`,
                      pattern: {
                        value: /^(?![0-9])[a-zA-Z0-9][a-zA-Z0-9._+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: `${t('validation.invalidEmail')}`,
                      },
                    })}
                    error={errors?.email ? true : false}
                    helperText={errors?.email?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start" style={{ padding: '0 10px' }}>
                          <TbMailFilled />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      marginY: 2,
                    }}
                    placeholder={t('login.emailPlaceholder')}
                  />
                </FormControl>
                <Box sx={{ textAlign: 'right', mt: 0.5 }}>
                  <Button onClick={() => navigate('/auth/login')}>{t('forgotPassword.backToLogin')}</Button>
                </Box>

                <FormControl fullWidth sx={{ mt: 4 }}>
                  <Button
                    sx={{ backgroundColor: 'primary.dark' }}
                    type="submit"
                    disabled={loading}
                    size="large"
                    variant="contained">
                    {loading ? `${t('common.pleaseWait')}...` : `${t('forgotPassword.sendButton')}`}
                  </Button>
                </FormControl>
              </form>
            </Stack>
          </Grid>

          <Grid
            item
            xs={12}
            sm={6}
            md={6}
            sx={{
              display: { xs: 'none', md: 'block' },
              bgcolor: 'background.paper',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Box
              component="img"
              src={AppImages.ForgotPassword}
              alt="bgImage"
              sx={{ paddingTop: '30px', textAlign: 'center', width: '100%', height: '95%', objectFit: 'contain' }}></Box>
          </Grid>
        </Grid>
      </Stack>
      <SettingsMenu open={openSettingsModel} close={handleCloseSettings} />
    </>
  );
};

export default ForgotPassword;
