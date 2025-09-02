import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  IconButton,
  InputAdornment,
  Stack,
  Typography,
  Divider,
  FormControl,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { IoIosEye, IoMdSync } from 'react-icons/io';
import { RiEyeCloseFill } from 'react-icons/ri';
import { MdOutlineInfo } from 'react-icons/md';
import { GiCheckMark } from 'react-icons/gi';
import { BsShieldLockFill } from 'react-icons/bs';
import { useMutation } from '@tanstack/react-query';
import { AppUrl } from '../../constants/apiUrlConstants';
import { postData } from '../../services/api/apiService';
import { useAlert } from '../../hooks/useContextStore';
import { FaKey } from 'react-icons/fa';
import { GoPasskeyFill } from 'react-icons/go';

const ChangePassword = ({ open, close }) => {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm();
  const { t } = useTranslation();
  const { showAlert } = useAlert();

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConPassword, setShowConPassword] = useState(false);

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

  const watchOldPassword = watch('oldPassword', '');
  const watchNewPassword = watch('newPassword', '');

  useEffect(() => {
    const newPassword = watchNewPassword;
    const updatedValidation = passwordValidate.map((validation) => ({
      ...validation,
      error: !validation.test(newPassword),
    }));
    setPasswordValidate(updatedValidation);
  }, [watchNewPassword]);

  const validateNewPassword = () => {
    return passwordValidate.every((validation) => !validation.error);
  };

  const validatePasswordMatch = (newPassword, confirmPassword) => {
    return newPassword === confirmPassword || t('validation.passwordMismatch');
  };

  const closeModel = () => {
    setValue('oldPassword', '');
    setValue('newPassword', '');
    setValue('confirmPassword', '');
    close();
  };
  const handleChangePassword = async (value) => {
    try {
      const data = {
        oldPassword: value.oldPassword,
        newPassword: value.newPassword,
      };
      const res = await postData(AppUrl.candidateChangePassword, data);
      if (res?.status == 1) {
        showAlert({
          message: res?.message,
          status: 'success',
        });

        closeModel();
      } else {
        showAlert({
          message: res?.message,
          status: 'error',
        });
      }
    } catch (err) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
    }
  };
  const uploadMutation = useMutation({
    mutationFn: handleChangePassword,
  });

  return (
    <Dialog open={open} aria-labelledby="change-password-dialog-title">
      <DialogTitle>
        <Stack direction={'row'} alignItems={'center'} spacing={1}>
          <BsShieldLockFill size={18} />
          <Typography sx={{ fontWeight: 500 }}>{t('common.changePassword')}</Typography>
        </Stack>
      </DialogTitle>
      <Divider />
      <form
        onSubmit={handleSubmit((data) => {
          if (validateNewPassword()) {
            uploadMutation.mutate(data);
          }
        })}>
        <DialogContent>
          <FormControl fullWidth>
            <Typography variant="subtitle2">{t('changePassword.oldPassword')}</Typography>
            <Controller
              name="oldPassword"
              control={control}
              defaultValue=""
              rules={{ required: t('validation.passwordRequired') }}
              render={({ field }) => (
                <TextField
                  {...field}
                  type={showOldPassword ? 'text' : 'password'}
                  fullWidth
                  error={!!errors.oldPassword}
                  helperText={errors.oldPassword ? errors.oldPassword.message : ''}
                  margin="normal"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start" style={{ padding: '0 10px' }}>
                        <GoPasskeyFill size={20} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={() => setShowOldPassword(!showOldPassword)}>
                          {showOldPassword ? <IoIosEye /> : <RiEyeCloseFill />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />
          </FormControl>

          <FormControl fullWidth sx={{ mt: 1 }}>
            <Typography variant="subtitle2">{t('resetPassword.passwordPlaceholder')}</Typography>
            <Controller
              name="newPassword"
              control={control}
              defaultValue=""
              rules={{
                required: t('validation.passwordRequired'),
                validate: {
                  validateNewPassword: () => validateNewPassword(),
                  notSameAsOld: (value) => value !== watchOldPassword || t('validation.passwordValidation'),
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  type={showPassword ? 'text' : 'password'}
                  fullWidth
                  error={!!errors.newPassword}
                  helperText={errors.newPassword ? errors.newPassword.message : ''}
                  margin="normal"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start" style={{ padding: '0 10px' }}>
                        <FaKey />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton aria-label="toggle password visibility" onClick={() => setShowPassword(!showPassword)}>
                          {showPassword ? <IoIosEye /> : <RiEyeCloseFill />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />
          </FormControl>

          <FormControl fullWidth sx={{ mt: 1 }}>
            {validateNewPassword() ? (
              <>
                <Typography variant="subtitle2">{t('resetPassword.confirmPasswordPlaceholder')}</Typography>
                <Controller
                  name="confirmPassword"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: t('validation.passwordRequired'),
                    validate: (value) => validatePasswordMatch(watchNewPassword, value),
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type={showConPassword ? 'text' : 'password'}
                      fullWidth
                      error={!!errors.confirmPassword}
                      helperText={errors.confirmPassword ? errors.confirmPassword.message : ''}
                      margin="normal"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start" style={{ padding: '0 10px' }}>
                            <FaKey />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label="toggle password visibility"
                              onClick={() => setShowConPassword(!showConPassword)}>
                              {showConPassword ? <IoIosEye /> : <RiEyeCloseFill />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  )}
                />
              </>
            ) : (
              <Box mt={2}>
                <Box sx={{ textAlign: 'left', width: '100%' }}>
                  {passwordValidate.map(({ title, error }, index) => (
                    <Stack direction="row" spacing={1} alignItems="center" key={index} flexWrap="nowrap">
                      <IconButton size="small" disableRipple color={error ? 'error' : 'success'}>
                        {error ? <MdOutlineInfo size={17} /> : <GiCheckMark size={15} />}
                      </IconButton>
                      <Typography variant="subtitle2" fontSize={13} mt={1} color={error ? 'error.main' : 'success.main'}>
                        {title}
                      </Typography>
                    </Stack>
                  ))}
                </Box>
              </Box>
            )}
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={closeModel}>
            {t('buttons.cancel')}
          </Button>
          <Button type="submit" disabled={uploadMutation.isPending} variant="contained" startIcon={<IoMdSync />}>
            {uploadMutation.isPending ? t('common.pleaseWait') : t('buttons.update')}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default ChangePassword;
