import React, { useEffect } from 'react';
import {
  Button,
  FormControl,
  Typography,
  TextField,
  FormLabel,
  Grid,
  FormHelperText,
  Select,
  MenuItem,
  InputAdornment,
  Stack,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../hooks/useContextStore';
import { IoChevronForwardSharp } from 'react-icons/io5';
import { FaUserAlt } from 'react-icons/fa';
import { FaPhone } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';

const formLabel = { color: 'text.primary', paddingBottom: '5px' };

const PersonalStep = ({ masterData, setCurrentStep, updateDetails, step1formData }) => {
  const { t } = useTranslation();
  const { userData } = useStore();
  const {
    handleSubmit,
    control,
    formState: { errors },
    setValue,
  } = useForm({});
  const SubmitForm = (data) => {
    updateDetails(data);
    setCurrentStep(2);
  };

  useEffect(() => {
    setValue('name', step1formData?.name);
    setValue('phoneNumber', step1formData?.phoneNumber);
    setValue('age', step1formData?.age);
    setValue('gender', step1formData?.gender);
    setValue('ethnicity', step1formData?.ethnicity);
  }, []);

  return (
    <>
      <form onSubmit={handleSubmit(SubmitForm)}>
        <Grid container direction={'row'} spacing={2} p={2}>
          <Grid item xs={12}>
            <Typography>{t('profile.personalInformation')}</Typography>
          </Grid>
          {/* Name Field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <FormLabel required sx={formLabel}>
                {t('profile.name')}
              </FormLabel>
              <Controller
                name="name"
                control={control}
                rules={{ required: t('validation.requiredField') }}
                defaultValue={userData?.name || ''}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="text"
                    variant="outlined"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start" style={{ padding: '0 10px' }}>
                          <FaUserAlt />
                        </InputAdornment>
                      ),
                    }}
                    fullWidth
                    error={!!errors.name}
                  />
                )}
              />
              {errors.name ? <FormHelperText error>{errors.name.message}</FormHelperText> : ' '}
            </FormControl>
          </Grid>
          {/* Email Field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <FormLabel required sx={formLabel}>
                {t('login.emailLabel')}
              </FormLabel>
              <TextField
                type="text"
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ padding: '0 10px' }}>
                      <MdEmail />
                    </InputAdornment>
                  ),
                }}
                fullWidth
                value={userData?.email}
              />
            </FormControl>
          </Grid>
          {/* Phone Number Field */}
          <Grid item xs={12} sm={6}>        
            <FormControl fullWidth>
              <FormLabel required sx={formLabel}>
                {t('profile.mobile')}
              </FormLabel>
              <Controller
                name="phoneNumber"
                control={control}
                rules={{ required: t('validation.requiredField') }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="tel"
                    variant="outlined"
                    onChange={(event) => {
                      const value = event.target.value;
                      if (value.length <= 11) {
                        field.onChange(value);
                      }
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start" style={{ padding: '0 10px' }}>
                          <Stack direction={'row'} alignItems={'center'} spacing={1} flexWrap={'nowrap'}>
                            <FaPhone />
                            <Typography>+60</Typography>
                          </Stack>
                        </InputAdornment>
                      ),
                    }}
                    onKeyPress={(event) => {
                      if (!/[0-9]/.test(event.key)) {
                        event.preventDefault();
                      }
                    }}
                    fullWidth
                    error={!!errors.phoneNumber}
                  />
                )}
              />
              {errors.phoneNumber ? <FormHelperText error>{errors.phoneNumber.message}</FormHelperText> : ' '}
            </FormControl>
          </Grid>
          {/* Age Field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.age}>
              <FormLabel required sx={formLabel}>
                {t('profile.age')}
              </FormLabel>
              <Controller
                name="age"
                control={control}
                rules={{ required: t('validation.requiredField') }}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={field.value || ''}
                    onChange={(event) => field.onChange(event.target.value)}
                    inputProps={{ 'aria-label': 'Without label' }}
                    variant="outlined">
                    {masterData.age?.map((option) => (
                      <MenuItem key={option.id} value={option.id}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {errors.age ? <FormHelperText error>{errors.age.message}</FormHelperText> : ' '}
            </FormControl>
          </Grid>

          {/* Gender Field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.gender}>
              <FormLabel required sx={formLabel}>
                {t('profile.gender')}
              </FormLabel>
              <Controller
                name="gender"
                control={control}
                rules={{ required: t('validation.requiredField') }}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={field.value || ''}
                    onChange={(event) => field.onChange(event.target.value)}
                    variant="outlined">
                    {masterData.gender?.map((option) => (
                      <MenuItem key={option.id} value={option.id}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {errors.gender ? <FormHelperText error>{errors.gender.message}</FormHelperText> : ' '}
            </FormControl>
          </Grid>

          {/* Ethnic Field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.ethnicity}>
              <FormLabel required sx={formLabel}>
                {t('profile.ethnic')}
              </FormLabel>
              <Controller
                name="ethnicity"
                control={control}
                rules={{ required: t('validation.requiredField') }}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={field.value || ''}
                    onChange={(event) => field.onChange(event.target.value)}
                    variant="outlined">
                    {masterData.ethnicity?.map((option) => (
                      <MenuItem key={option.id} value={option.id}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {errors.ethnicity ? <FormHelperText error>{errors.ethnicity.message}</FormHelperText> : ' '}
            </FormControl>
          </Grid>
          <Grid item xs={12} mt={1}>
            <Typography textAlign={'end'}>
              <Button variant="contained" type="submit" endIcon={<IoChevronForwardSharp />}>
                {t('buttons.continue')}
              </Button>
            </Typography>
          </Grid>
        </Grid>
      </form>
    </>
  );
};

export default PersonalStep;
