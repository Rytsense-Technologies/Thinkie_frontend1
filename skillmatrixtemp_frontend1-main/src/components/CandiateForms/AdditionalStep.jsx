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
  Box,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { BiSolidNotepad } from 'react-icons/bi';
import { useStore } from '../../hooks/useContextStore';
import { IoBusiness } from 'react-icons/io5';

const formLabel = { color: 'text.primary', paddingBottom: '5px' };

const AdditionalStep = ({ masterData, step1formData, onSubmit, isLoading, setCurrentStep }) => {
  const { t } = useTranslation();
  const { userData } = useStore();

  const {
    handleSubmit,
    control,
    formState: { errors },
    setValue,
  } = useForm({});

  const SubmitForm = (data) => {
    const formData = { ...step1formData, ...data };
    onSubmit(formData);
  };

  const handleNavigateBack = (data) => {
    Object.keys(data).forEach((key) => {
      if (data[key] !== undefined && data[key] !== null) {
        step1formData[key] = data[key];
      }
    });

    setCurrentStep(1);
  };

  useEffect(() => {
    setValue('sector', step1formData?.sector);
    setValue('yearsExp', step1formData?.yearsExp);
    setValue('jobTitle', step1formData?.jobTitle);
    setValue('education', step1formData?.education);
    setValue('state', step1formData?.state);
    setValue('companyName', step1formData?.companyName);
  }, [step1formData]);

  return (
    <>
      <form onSubmit={handleSubmit(SubmitForm)}>
        <Grid container direction={'row'} spacing={2} p={2}>
          <Grid item xs={12}>
            <Typography>{t('profile.additionalInformation')}</Typography>
          </Grid>
          {/* Company Name Field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <FormLabel required sx={formLabel}>
                {t('profile.companyName')}
              </FormLabel>
              <Controller
                name="companyName"
                control={control}
                rules={{ required: t('validation.requiredField') }}
                defaultValue={userData.companyName}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="text"
                    onChange={(e) => field.onChange(e.target.value.toUpperCase())} 
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start" style={{ padding: '0 10px' }}>
                          <IoBusiness />
                        </InputAdornment>
                      ),
                    }}
                    variant="outlined"
                    fullWidth
                    error={!!errors.companyName}
                  />
                )}
              />
              {errors.companyName ? <FormHelperText error>{errors.companyName.message}</FormHelperText> : ' '}
            </FormControl>
          </Grid>

          {/* Job Title Field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.jobTitle}>
              <FormLabel required sx={formLabel}>
                {t('profile.jobTitle')}
              </FormLabel>
              <Controller
                name="jobTitle"
                control={control}
                rules={{ required: t('validation.requiredField') }}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={field.value || ''}
                    onChange={(event) => field.onChange(event.target.value)}
                    variant="outlined">
                    {masterData?.jobTitle?.map((option) => (
                      <MenuItem key={option.id} value={option.id}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {errors.jobTitle ? <FormHelperText error>{errors.jobTitle.message}</FormHelperText> : ' '}
            </FormControl>
          </Grid>

          {/* Education Level Field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.education}>
              <FormLabel required sx={formLabel}>
                {t('profile.education')}
              </FormLabel>
              <Controller
                name="education"
                control={control}
                rules={{ required: t('validation.requiredField') }}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={field.value || ''}
                    onChange={(event) => field.onChange(event.target.value)}
                    variant="outlined">
                    {masterData?.educationLevel?.map((option) => (
                      <MenuItem key={option.id} value={option.id}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {errors.education ? <FormHelperText error>{errors.education.message}</FormHelperText> : ' '}
            </FormControl>
          </Grid>

          {/* State Field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.state}>
              <FormLabel required sx={formLabel}>
                {t('profile.state')}
              </FormLabel>
              <Controller
                name="state"
                control={control}
                rules={{ required: t('validation.requiredField') }}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={field.value || ''}
                    onChange={(event) => field.onChange(event.target.value)}
                    variant="outlined">
                    {masterData?.state?.map((option) => (
                      <MenuItem key={option.id} value={option.id}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {errors.state ? <FormHelperText error>{errors.state.message}</FormHelperText> : ' '}
            </FormControl>
          </Grid>

          {/* Sector Field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.sector}>
              <FormLabel required sx={formLabel}>
                {t('profile.sector')}
              </FormLabel>
              <Controller
                name="sector"
                control={control}
                rules={{ required: t('validation.requiredField') }}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={field.value || ''}
                    onChange={(event) => field.onChange(event.target.value)}
                    variant="outlined"
                    disabled>
                    {masterData.sector?.map((option) => (
                      <MenuItem key={option.id} value={option.id}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {errors.sector ? <FormHelperText error>{errors.sector.message}</FormHelperText> : ' '}
            </FormControl>
          </Grid>

          {/* Experience Field */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.yearsExp}>
              <FormLabel required sx={formLabel}>
                {t('profile.experienceCurrentSector')}
              </FormLabel>
              <Controller
                name="yearsExp"
                control={control}
                rules={{ required: t('validation.requiredField') }}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={field.value || ''}
                    onChange={(event) => field.onChange(event.target.value)}
                    variant="outlined">
                    {masterData?.yearOfExperience?.map((option) => (
                      <MenuItem key={option.id} value={option.id}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {errors.yearsExp ? <FormHelperText error>{errors.yearsExp.message}</FormHelperText> : ' '}
            </FormControl>
          </Grid>
          <Grid item xs={12} mt={1}>
            <Box display={'flex'} justifyContent={'space-between'}>
              <Button onClick={handleSubmit(handleNavigateBack)} variant="contained">
                Back
              </Button>
              <Button type="submit" disabled={isLoading} variant="contained" startIcon={<BiSolidNotepad />}>
                {isLoading ? t('common.pleaseWait') : t('buttons.submit')}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </>
  );
};

export default AdditionalStep;
