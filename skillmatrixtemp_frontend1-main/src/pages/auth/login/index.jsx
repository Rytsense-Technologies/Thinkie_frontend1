import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaKey } from 'react-icons/fa';
import { HiLogin } from 'react-icons/hi';
import { TbMailFilled } from 'react-icons/tb';
import { AppImages } from '../../../constants/imageConstants';
import { postData } from '../../../services/api/apiService';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { setLocalStorage } from '../../../hooks/useLocalStorage';
import { IoSettingsOutline } from 'react-icons/io5';
import packageInfo from '../../../../package.json';
import { AppUrl } from '../../../constants/apiUrlConstants';
import SettingsMenu from '../../../components/Header/SettingsMenu';
import { useAlert } from '../../../hooks/useContextStore';
import { PiSealWarningFill } from 'react-icons/pi';
import { RiEyeCloseFill } from 'react-icons/ri';
import { IoIosEye } from 'react-icons/io';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { AppExternalLinks } from '../../../constants/linksConstants';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [openSettingsModel, setOpenSettingsModel] = useState(false);
  const [conOpen, setConOpen] = useState(false);
  const [conUserID, setUserID] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { showAlert, showPopup } = useAlert();
  const theme = useTheme();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      postData(AppUrl.candidateLogin, data)
        .then((res) => {
          console.log(res)
          if (res?.status == 1) {
            setLocalStorage('userType', 'candidate');
            setLocalStorage('accessKey', res?.data?.accessToken);
            navigate('/candidate');
          } else if (res?.status == 2) {
            setUserID(res?.data?.entrepreneurId);
            setConOpen(true);
          } else {
            showPopup({
              title: 'Error',
              message: res?.message,
              status: 'error',
              allowOutsideClick: true,
            });
          }
        })
        .catch(() =>
          showAlert({
            message: t('apiMessages.unknownError'),
            status: 'error',
          }),
        )
        .finally(() => {
          setLoading(false);
        });
    } catch (er) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
    }
  };

  const handleConcurrent = async () => {
    setLoading(true);
    const data = {
      entrepreneurId: conUserID,
    };
    await postData(AppUrl.candidateConcurrent, data)
      .then((res) => {
        if (res?.status == 1) {
          setLocalStorage('userType', 'candidate');
          setLocalStorage('accessKey', res?.data?.accessToken);
          navigate('/candidate');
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
                  type="text"
                  disableRipple
                  startIcon={<IoSettingsOutline />}
                  onClick={() => setOpenSettingsModel(true)}>
                  {t('common.settings')}
                </Button>
              </Box>
              <Box>
                <Typography variant="h4" textAlign={'center'} color={`primary.dark`} fontWeight={400} gutterBottom>
                  {t('login.pageTitle')}
                </Typography>
                <Typography variant="subtitle2" textAlign={'center'} color={'text.secondary'} fontWeight={400}>
                  {t('login.welcomeMessage')}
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
                      marginTop: 1.5,
                      marginBottom: 3,
                    }}
                    placeholder={t('login.emailPlaceholder')}
                  />
                </FormControl>
                <InputLabel>{t('login.passwordLabel')}</InputLabel>
                <FormControl fullWidth>
                  <TextField
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="off"
                    {...register('password', {
                      required: `${t('validation.passwordRequired')}`,
                    })}
                    error={errors?.password ? true : false}
                    helperText={errors?.password?.message}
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
                    sx={{
                      marginTop: 1.5,
                    }}
                    placeholder={t('login.passwordPlaceholder')}
                  />
                </FormControl>
                <Box sx={{ textAlign: 'right', marginTop: '20px', marginBottom: '20px' }}>
                  <Button variant="text" disableRipple onClick={() => navigate('/auth/forgotPassword')}>
                    {t('login.forgotPassword')}
                  </Button>
                </Box>

                <FormControl fullWidth>
                  <Button
                    sx={{ backgroundColor: 'primary.dark' }}
                    type="submit"
                    disabled={loading}
                    endIcon={<HiLogin style={{ transform: 'rotate(180deg)' }} />}
                    size="large"
                    variant="contained">
                    {loading ? `${t('common.pleaseWait')}...` : `${t('login.loginButton')}`}
                  </Button>
                </FormControl>
                <Typography sx={{ textAlign: 'center', fontSize: '12px', marginTop: '20px', color: 'text.secondary' }}>
                  {packageInfo.version}
                </Typography>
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
              src={AppImages.loginLottie}
              loop
              autoplay
            />
          </Grid>
        </Grid>
      </Stack>
      <SettingsMenu open={openSettingsModel} close={handleCloseSettings} />
      <Dialog fullWidth maxWidth={'xs'} open={conOpen}>
        <DialogTitle>
          <Stack direction={'row'} spacing={1} alignItems={'center'}>
            <IconButton color="warning" size="small" disableRipple>
              <PiSealWarningFill />
            </IconButton>
            <Typography variant="subtitle1" sx={{ color: 'warning.main' }}>
              {t('login.concurrentTitle')}
            </Typography>
          </Stack>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ minHeight: 150 }}>
          <Typography variant="subtitle1" sx={{ textAlign: 'justify', fontWeight: 500 }}>
            {t('login.concurrentDescription')}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConOpen(false)} variant="outlined" color="primary">
            {t('buttons.cancel')}
          </Button>
          <Button onClick={handleConcurrent} disabled={loading} variant="contained" color="primary">
            {loading ? t('common.pleaseWait') : t('buttons.continue')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Login;
