import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  FormControl,
  Grid,
  InputAdornment,
  IconButton,
  Stack,
  TextField,
  Typography,
  InputLabel,
  useTheme,
} from '@mui/material';
import { IoSettingsOutline } from 'react-icons/io5';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { FaKey } from 'react-icons/fa';
import { MdOutlineInfo } from 'react-icons/md';
import { GiCheckMark } from 'react-icons/gi';
import { useNavigate } from 'react-router-dom';
import { useAlert } from '../../hooks/useContextStore';
import { postData } from '../../services/api/apiService';
import { AppUrl } from '../../constants/apiUrlConstants';
import SettingsMenu from '../../components/Header/SettingsMenu';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { AppImages } from '../../constants/imageConstants';
import { IoIosEye } from 'react-icons/io';
import { RiEyeCloseFill } from 'react-icons/ri';
import { AppExternalLinks } from '../../constants/linksConstants';

const CandidateResetPassword = () => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [openSettingsModel, setOpenSettingsModel] = useState(false);
  const theme = useTheme();
  const basePath = import.meta.env.VITE_BASE_PATH || '/';
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    getValues,
  } = useForm();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const token = params.get('token');
  const password = watch('newPassword', '');

  const [passwordValidate, setPasswordValidate] = useState([
    { title: t('validation.passwordLength'), error: true, test: (password) => password.length >= 8 },
    { title: t('validation.passwordUpperCase'), error: true, test: (password) => /[A-Z]/.test(password) },
    { title: t('validation.passwordLowerCase'), error: true, test: (password) => /[a-z]/.test(password) },
    { title: t('validation.passwordNumber'), error: true, test: (password) => /[0-9]/.test(password) },
    {
      title: t('validation.passwordSpecialChar'),
      error: true,
      test: (password) => /[-!@#$%^&*()`~_=+:;,.?":{}|<>]/.test(password),
    },
  ]);

  useEffect(() => {
    setPasswordValidate(
      passwordValidate.map((requirement) => ({
        ...requirement,
        error: !requirement.test(password),
      })),
    );
  }, [password]);

  const allRequirementsMet = passwordValidate.every((requirement) => !requirement.error);
  const { showAlert, showPopup } = useAlert();

  const onSubmit = async (value) => {
    setLoading(true);
    const data = { token, password: value.newPassword };

    try {
      const res = await postData(AppUrl.candidateResetPassword, data);
      if (res?.status == 1) {
        showPopup({
          title: t('common.success'),
          message: res?.message,
          status: 'success',
          allowOutsideClick: true,
          confirmButtonText: t('common.continue'),
        }).finally(() => navigate(basePath));
      } else {
        showPopup({
          title: t('common.error'),
          message: res?.message,
          status: 'error',
          allowOutsideClick: true,
        });
      }
    } catch {
      showAlert({ message: t('apiMessages.unknownError'), status: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSettings = () => setOpenSettingsModel(false);

  return (
    <>
      <Stack
        direction={'row'}
        display={'flex'}
        justifyContent={'center'}
        alignItems={'center'}
        height={'100vh'}
        sx={{ bgcolor: 'background.paper' }}>
        <Grid container alignItems={'center'}>
          <Grid
            item
            xs={12}
            sm={12}
            md={6}
            sx={{
              width: '100%',
              height: '100%',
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
                  alt="app-logo"
                />
                <Button
                  variant="text"
                  disableRipple
                  onClick={() => setOpenSettingsModel(true)}
                  sx={{ color: 'text.secondary' }}
                  startIcon={<IoSettingsOutline />}>
                  {t('common.settings')}
                </Button>
              </Box>

              <Box>
                <Typography variant="h4" textAlign={'center'} color={`primary.dark`} fontWeight={400} gutterBottom>
                  {t('resetPassword.pageTitle')}
                </Typography>
                <Typography variant="subtitle2">{t('resetPassword.instructions')}</Typography>
              </Box>

              <form onSubmit={handleSubmit(onSubmit)} style={{ width: '100%', padding: '10px' }}>
                <InputLabel>{t('login.passwordLabel')}</InputLabel>
                <FormControl fullWidth sx={{ mb: 3 }}>
                  <TextField
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    {...register('newPassword', {
                      required: `${t('validation.passwordRequired')}`,
                      validate: (password) =>
                        passwordValidate.every((req) => !req.error) || t('validation.passwordMismatch'),
                    })}
                    error={!!errors?.newPassword}
                    helperText={errors?.newPassword?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start" style={{ padding: '0 10px' }}>
                          <FaKey />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <IoIosEye /> : <RiEyeCloseFill />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ marginTop: 1.5 }}
                    placeholder={t('resetPassword.passwordPlaceholder')}
                  />
                </FormControl>

                {allRequirementsMet ? (
                  <>
                    <InputLabel>{t('register.confirmPasswordLabel')}</InputLabel>
                    <FormControl fullWidth sx={{ mt: 1 }}>
                      <TextField
                        type={showConfirmPassword ? 'text' : 'password'}
                        autoComplete="off"
                        {...register('confirmPassword', {
                          required: `${t('validation.confirmPasswordRequired')}`,
                          validate: (value) => value === getValues('newPassword') || `${t('validation.passwordMismatch')}`,
                        })}
                        error={!!errors?.confirmPassword}
                        helperText={errors?.confirmPassword?.message}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start" style={{ padding: '0 10px' }}>
                              <FaKey />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                onMouseDown={(e) => e.preventDefault()}>
                                {showConfirmPassword ? <IoIosEye /> : <RiEyeCloseFill />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={{ my: 1 }}
                        placeholder={t('resetPassword.confirmPasswordPlaceholder')}
                      />
                    </FormControl>
                  </>
                ) : (
                  <Box sx={{ textAlign: 'left', width: '100%' }}>
                    {passwordValidate.map(({ title, error }, index) => (
                      <Stack direction={'row'} spacing={1} alignItems={'center'} key={index} flexWrap={'nowrap'}>
                        <IconButton size="small" disableRipple color={error ? 'error' : 'success'}>
                          {error ? <MdOutlineInfo size={17} /> : <GiCheckMark size={15} />}
                        </IconButton>
                        <Typography variant="subtitle2" fontSize={13} mt={1} color={error ? 'error.main' : 'success.main'}>
                          {title}
                        </Typography>
                      </Stack>
                    ))}
                  </Box>
                )}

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
                    {loading ? `${t('common.pleaseWait')}...` : `${t('resetPassword.resetButton')}`}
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
              height: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <DotLottieReact
              style={{ height: 450, width: '100%', objectFit: 'contain' }}
              src={AppImages.passwordLottie}
              loop
              autoplay
            />
          </Grid>
        </Grid>
      </Stack>
      <SettingsMenu open={openSettingsModel} close={handleCloseSettings} />
    </>
  );
};

export default CandidateResetPassword;
