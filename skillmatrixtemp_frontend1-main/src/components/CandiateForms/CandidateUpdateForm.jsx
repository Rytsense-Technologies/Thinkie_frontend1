import React, { useState } from 'react';
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  Stack,
  Typography,
  Box,
  Avatar,
  Grid,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getData, putData } from '../../services/api/apiService';
import { AppUrl } from '../../constants/apiUrlConstants';
import { useAlert, useStore } from '../../hooks/useContextStore';
import { AiOutlineCloudUpload } from 'react-icons/ai';
import { AppImages } from '../../constants/imageConstants';
import PersonalStep from './PersonalStep';
import AdditionalStep from './AdditionalStep';
import { AppExternalLinks } from '../../constants/linksConstants';

const CandidateUpdateForm = ({ open, close }) => {
  const { t } = useTranslation();
  const { showAlert } = useAlert();
  const { userData } = useStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [step1formData, setStep1FormData] = useState({
    name: userData?.name || '',
    phoneNumber: '',
    age: '',
    gender: '',
    ethnicity: '',
    companyName: userData?.companyName ?? '',
    jobTitle: '',
    education: '',
    state: '',
    sector: userData?.sector ?? '',
    yearsExp: '',
  });

  const queryClient = useQueryClient();

  const [selectedFiles, setSelectedFiles] = useState({ image: null, logo: null });
  const [previews, setPreviews] = useState({ imagePreview: null, logoPreview: null });

  const formLabel = { color: 'text.primary', paddingBottom: '5px' };

  const getProfileMaster = async () => {
    try {
      const res = await getData(AppUrl.getProfileMaster);
      if (res?.status == '1') return res.data;
      showAlert({ message: res?.message, status: 'error' });
    } catch {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
    }
  };

  const { data: masterData = {}, isLoading } = useQuery({
    queryKey: ['ProfileMaster'],
    queryFn: getProfileMaster,
  });

  const accept = {
    'image/jpeg': ['.jpeg', '.jpg'],
    'image/png': ['.png'],
  };

  const handleFileChange = (event, type) => {
    const file = event.target.files[0];

    if (file) {
      // Get the file type and extension
      const fileType = file.type;
      const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();

      // Check if the file type is allowed and matches the extensions
      if (accept[fileType] && accept[fileType].includes(fileExtension)) {
        setSelectedFiles((prev) => ({ ...prev, [type]: file }));
        const reader = new FileReader();
        reader.onloadend = () => setPreviews((prev) => ({ ...prev, [`${type}Preview`]: reader.result }));
        reader.readAsDataURL(file);
      } else {
        showAlert({
          message: t('profile.supportedFile'),
          status: 'error',
        });
      }
    }
  };

  const handleUpdateProfile = async (data) => {
    try {
      const res = await putData(AppUrl.updateProfileDetails, data);
      if (res?.status == 1) {
        showAlert({
          message: res?.message,
          status: 'success',
        });
        // Invalidate and refetch
        queryClient.invalidateQueries({ queryKey: ['Insight'] });
        close();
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

  const handleUploadFile = async () => {
    try {
      const formData = new FormData();
      formData.append('fileProfile', selectedFiles.logo ?? '');
      formData.append('fileCompanyLogo', selectedFiles.image ?? '');

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };
      await putData(AppUrl.updateProfileLogo, formData, config);

      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['Insight'] });
    } catch (error) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
      throw error;
    }
  };

  const uploadMutation = useMutation({
    mutationFn: handleUpdateProfile,
  });

  const uploadFileMutation = useMutation({
    mutationFn: handleUploadFile,
  });

  const onSubmit = async (formData) => {
    if (selectedFiles.image || selectedFiles.logo) await uploadFileMutation.mutate();
    await uploadMutation.mutate(formData);
  };

  const updateFormDetails = (value) => {
    setStep1FormData((prevState) => ({
      ...prevState,
      ...value,
    }));
  };
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <Dialog open={open} fullWidth maxWidth="md">
      <DialogTitle sx={{ position: 'sticky', top: 0, backgroundColor: 'background.paper', zIndex: 1 }}>
        <Box
          component="img"
          src={theme.palette.mode == 'light' ? AppExternalLinks.appLogoLight : AppExternalLinks.appLogoDark}
          sx={{ height: 40, objectFit: 'contain' }}
          alt="logo"
        />
      </DialogTitle>
      <DialogContent sx={{ flex: 1, backgroundColor: 'background.paper' }}>
        <Grid container direction="row" spacing={2} p={1}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <Stack
                direction="row"
                sx={{ backgroundColor: 'background.default', p: 1, borderRadius: 25 }}
                alignItems="center"
                spacing={isSmallScreen ? 1 : 3}>
                <Avatar src={previews.logoPreview} sx={{ width: 75, height: 75 }} />
                <Box>
                  <Typography sx={formLabel}>{t('profile.profileImage')}</Typography>
                  <Button variant="text" size="small" startIcon={<AiOutlineCloudUpload />} component="label">
                    {t('profile.updateImage')}
                    <input type="file" accept="image/*" hidden onChange={(e) => handleFileChange(e, 'logo')} />
                  </Button>
                </Box>
              </Stack>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <Stack
                direction="row"
                sx={{ backgroundColor: 'background.default', p: 1, borderRadius: 25 }}
                alignItems="center"
                flexWrap={'nowrap'}
                spacing={isSmallScreen ? 1 : 3}>
                <Avatar alt="Avatar" src={previews.imagePreview} sx={{ width: 75, height: 75 }} />
                <Box>
                  <Typography sx={{ ...formLabel, textWrap: 'nowrap' }}>{t('profile.organizationImage')}</Typography>
                  <Button variant="text" size="small" startIcon={<AiOutlineCloudUpload />} component="label">
                    {t('profile.updateImage')}
                    <input type="file" accept="image/*" hidden onChange={(e) => handleFileChange(e, 'image')} />
                  </Button>
                </Box>
              </Stack>
            </FormControl>
          </Grid>
          {currentStep === 1 && (
            <PersonalStep
              masterData={masterData}
              updateDetails={updateFormDetails}
              setCurrentStep={setCurrentStep}
              step1formData={step1formData}
              currentStep={currentStep}
            />
          )}

          {currentStep === 2 && (
            <AdditionalStep
              masterData={masterData}
              step1formData={step1formData}
              isLoading={uploadMutation.isPending || uploadFileMutation.isPending}
              onSubmit={onSubmit}
              setCurrentStep={setCurrentStep}
            />
          )}
        </Grid>
      </DialogContent>
    </Dialog>
  );
};

export default CandidateUpdateForm;
