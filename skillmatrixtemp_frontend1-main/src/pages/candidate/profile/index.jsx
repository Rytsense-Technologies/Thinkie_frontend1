import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { BiSolidMessageSquareEdit, BiSolidUser } from 'react-icons/bi';
import { MdBusinessCenter, MdEmail, MdLanguage } from 'react-icons/md';
import { IoBusiness, IoSchoolSharp } from 'react-icons/io5';
import { FaBabyCarriage, FaBusinessTime, FaLocationDot, FaPhone } from 'react-icons/fa6';
import { IoMdSync, IoMdTransgender } from 'react-icons/io';
import { BsTelephoneFill } from 'react-icons/bs';
import { useAlert, useStore } from '../../../hooks/useContextStore';
import { useTranslation } from 'react-i18next';
import { putData } from '../../../services/api/apiService';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AppUrl } from '../../../constants/apiUrlConstants';
import { AppImages } from '../../../constants/imageConstants';
import { useNavigate } from 'react-router-dom';
import { AppExternalLinks } from '../../../constants/linksConstants';
import UploadImage from './UploadImage';

const CandidateProfile = () => {
  const theme = useTheme();
  const { showAlert } = useAlert();
  const { t } = useTranslation();
  const { userData } = useStore();
  const navigate = useNavigate();
  const [openMobile, setOpenMobile] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [openCompany, setOpenCompany] = useState(false);
  const [mobile, setMobile] = useState(userData?.phoneNumber);

  const [selectedFiles, setSelectedFiles] = useState({ image: null, logo: null });
  const profileImage = userData?.profilePath
    ? `${AppExternalLinks.imageBaseUrl}/${userData.profilePath}?${new Date().getTime()}`
    : null;
  const companyImage = userData?.companyLogoPath
    ? `${AppExternalLinks.imageBaseUrl}/${userData.companyLogoPath}?${new Date().getTime()}`
    : null;

  useEffect(() => {
    setMobile(userData?.phoneNumber);
  }, [userData?.phoneNumber]);
  const handleFileChange = (event, type) => {
    const file = event.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      setSelectedFiles((prev) => ({ ...prev, [type]: file }));
    }
  };

  const handleUploadFile = async ({ key, value, close }) => {
    try {
      const formData = new FormData();
      formData.append(key, value ?? '');

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };
      const res = await putData(AppUrl.updateProfileLogo, formData, config);

      if (res?.status == 1) {
        showAlert({
          message: res?.message,
          status: 'success',
        });
        queryClient.invalidateQueries({ queryKey: ['Insight'] });
        close();
      } else {
        showAlert({
          message: res?.message,
          status: 'error',
        });
      }
    } catch (error) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
      throw error;
    }
  };

  const handleUpdateProfile = async ({ value, close }) => {
    try {
      const res = await putData(AppUrl.updateProfileDetails, value);
      if (res?.status == 1) {
        // Invalidate and refetch
        queryClient.invalidateQueries({ queryKey: ['Insight'] });
        showAlert({
          message: res?.message,
          status: 'success',
        });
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

  const queryClient = useQueryClient();

  const uploadFileMutation = useMutation({
    mutationFn: handleUploadFile,
  });

  const updateProfileMutation = useMutation({
    mutationFn: handleUpdateProfile,
  });

  const closeProfileModel = () => {
    setOpenProfile(false);
    setSelectedFiles({ ...selectedFiles, logo: null });
  };

  const closeCompanyModel = () => {
    setOpenCompany(false);
    setSelectedFiles({ ...selectedFiles, image: null });
  };

  const closeMobileModel = () => {
    setOpenMobile(false);
    setMobile(userData?.phoneNumber);
  };

  const handleUpdateMobile = () => {
    if (mobile.length) {
      updateProfileMutation.mutate({ value: { phoneNumber: mobile }, close: closeMobileModel });
    } else {
      showAlert({
        message: t('validation.fillMobile'),
        status: 'error',
      });
    }
  };

  useEffect(() => {
    if (userData?.isProfileStatus == 0 ? true : false) {
      navigate('/candidate/dashboard');
    }
  }, [userData?.isProfileStatus]);
  return (
    <Box sx={{ minHeight: '87vh', px: { xs: 2, sm: 5 } }}>
      <Stack direction={'row'} justifyContent={'center'} mt={5}>
        <Grid container direction={'row'} spacing={2} sx={{ width: '100%' }}>
          <Grid item container direction={'row'} xs={12} md={8.5} spacing={2}>
            <Grid item container xs={12}>
              <Card variant="outlined" sx={{ minHeight: 210, width: '100%' }}>
                <CardContent>
                  <Box sx={{ width: '100%', height: 100, borderRadius: 5 }}>
                    <img
                      src={AppExternalLinks.profileBackgroundBanner}
                      style={{ objectFit: 'cover', height: '100%', width: '100%', borderRadius: 20 }}
                    />
                  </Box>

                  <Grid container p={2} pb={0} spacing={2}>
                    <Grid item xs={12} sm={3} md={3} sx={{ position: 'relative' }}>
                      <Box sx={{ position: 'absolute', top: -45, left: { xs: '35%', sm: 20 } }}>
                        <Avatar sx={{ height: 100, width: 100 }} alt={userData?.name} src={profileImage} />
                        <IconButton
                          size="small"
                          disableFocusRipple
                          disableRipple
                          disableTouchRipple
                          onClick={() => setOpenProfile(true)}
                          sx={{
                            position: 'absolute',
                            bottom: 0,
                            left: 75,
                            backgroundColor: 'background.paper',
                          }}>
                          <FiPlus
                            style={{
                              backgroundColor: theme.palette.primary.main,
                              color: '#fff',
                              padding: 4,
                              height: 25,
                              width: 25,
                              borderRadius: 25,
                            }}
                          />
                        </IconButton>
                      </Box>
                    </Grid>
                    <Grid item xs={12} sm={4.5} md={4.5} sx={{ mt: { xs: 5, sm: 0 } }}>
                      <Stack direction={'row'} alignItems={'center'} spacing={3} flexWrap={'nowrap'}>
                        <IconButton
                          disableRipple
                          sx={{ backgroundColor: `${theme.palette.primary.main} !important`, borderRadius: 3 }}>
                          <BiSolidUser size={25} color="#fff" />
                        </IconButton>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 400, fontSize: 14 }}>
                            {t('profile.name')}
                          </Typography>
                          <Typography
                            gutterBottom
                            variant="subtitle2"
                            sx={{
                              fontWeight: 500,
                              fontSize: 15,
                              width: 200,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}>
                            {userData?.name ?? '-'}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid>
                    <Grid item xs={12} sm={4.5} md={4.5}>
                      <Stack direction={'row'} alignItems={'center'} spacing={3} flexWrap={'nowrap'}>
                        <IconButton
                          disableRipple
                          sx={{ backgroundColor: `${theme.palette.primary.main} !important`, borderRadius: 3 }}>
                          <MdEmail size={25} color="#fff" />
                        </IconButton>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 400, fontSize: 14 }}>
                            {t('login.emailLabel')}
                          </Typography>
                          <Typography
                            gutterBottom
                            variant="subtitle2"
                            sx={{
                              fontWeight: 500,
                              fontSize: 15,
                              maxWidth: 250,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}>
                            {userData?.email ?? '-'}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
            <Grid item container xs={12} spacing={2}>
              <Grid item xs={12} sm={6} md={6}>
                <Card variant="outlined" sx={{ width: '100%', minHeight: 320, p: 2 }}>
                  <CardContent>
                    <Typography sx={{ color: theme.palette.primary.main, fontWeight: 500 }}>
                      {t('profile.personalInformation')}
                    </Typography>
                    <Stack mt={3} direction={'row'} alignItems={'center'} spacing={3} flexWrap={'nowrap'}>
                      <IconButton
                        disableRipple
                        sx={{ backgroundColor: `${theme.palette.primary.main} !important`, borderRadius: 3 }}>
                        <IoMdTransgender size={25} color="#fff" />
                      </IconButton>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 400, fontSize: 14 }}>
                          {t('profile.gender')}
                        </Typography>
                        <Typography gutterBottom variant="subtitle2" sx={{ fontWeight: 500, fontSize: 15 }}>
                          {userData?.gender ?? '-'}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack mt={3} direction={'row'} alignItems={'center'} spacing={3} flexWrap={'nowrap'}>
                      <IconButton
                        disableRipple
                        sx={{ backgroundColor: `${theme.palette.primary.main} !important`, borderRadius: 3 }}>
                        <FaBabyCarriage size={25} color="#fff" />
                      </IconButton>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 400, fontSize: 14 }}>
                          {t('profile.age')}
                        </Typography>
                        <Typography gutterBottom variant="subtitle2" sx={{ fontWeight: 500, fontSize: 15 }}>
                          {userData?.age ?? '-'}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack mt={3} direction={'row'} alignItems={'center'} spacing={3} flexWrap={'nowrap'}>
                      <IconButton
                        disableRipple
                        sx={{ backgroundColor: `${theme.palette.primary.main} !important`, borderRadius: 3 }}>
                        <BsTelephoneFill size={25} color="#fff" />
                      </IconButton>
                      <Box sx={{ width: '60%' }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 400, fontSize: 14 }}>
                          {t('profile.mobile')}
                        </Typography>
                        <Typography gutterBottom variant="subtitle2" sx={{ fontWeight: 500, fontSize: 15 }}>
                          {userData?.phoneNumber ?? '-'}
                        </Typography>
                      </Box>
                      <IconButton onClick={() => setOpenMobile(true)}>
                        <BiSolidMessageSquareEdit />
                      </IconButton>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <Card variant="outlined" sx={{ width: '100%', height: 320, p: 2 }}>
                  <CardContent>
                    <Typography sx={{ color: theme.palette.primary.main, fontWeight: 500 }}>
                      {t('profile.additionalInformation')}
                    </Typography>

                    <Stack mt={3} direction={'row'} alignItems={'center'} spacing={3} flexWrap={'nowrap'}>
                      <IconButton
                        disableRipple
                        sx={{ backgroundColor: `${theme.palette.primary.main} !important`, borderRadius: 3 }}>
                        <IoSchoolSharp size={25} color="#fff" />
                      </IconButton>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 400, fontSize: 14 }}>
                          {t('profile.education')}
                        </Typography>
                        <Typography gutterBottom variant="subtitle2" sx={{ fontWeight: 500, fontSize: 15 }}>
                          {userData?.education ?? '-'}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack mt={3} direction={'row'} alignItems={'center'} spacing={3} flexWrap={'nowrap'}>
                      <IconButton
                        disableRipple
                        sx={{ backgroundColor: `${theme.palette.primary.main} !important`, borderRadius: 3 }}>
                        <FaLocationDot size={25} color="#fff" />
                      </IconButton>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 400, fontSize: 14 }}>
                          {t('profile.state')}
                        </Typography>
                        <Typography gutterBottom variant="subtitle2" sx={{ fontWeight: 500, fontSize: 15 }}>
                          {userData?.state ?? '-'}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack mt={3} direction={'row'} alignItems={'center'} spacing={3} flexWrap={'nowrap'}>
                      <IconButton
                        disableRipple
                        sx={{ backgroundColor: `${theme.palette.primary.main} !important`, borderRadius: 3 }}>
                        <MdLanguage size={25} color="#fff" />
                      </IconButton>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 400, fontSize: 14 }}>
                          {t('profile.ethnic')}
                        </Typography>
                        <Typography gutterBottom variant="subtitle2" sx={{ fontWeight: 500, fontSize: 15 }}>
                          {userData?.ethnicity ?? '-'}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} md={3.5}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ position: 'relative', height: 190, width: '100%' }}>
                  <Box sx={{ position: 'absolute', top: 0, width: '100%' }}>
                    <Avatar sx={{ height: 190, width: '100%', borderRadius: 5 }} alt="company" src={companyImage} />
                    <IconButton
                      size="small"
                      disableFocusRipple
                      disableRipple
                      disableTouchRipple
                      onClick={() => setOpenCompany(true)}
                      sx={{
                        position: 'absolute',
                        bottom: -5,
                        right: -5,
                        backgroundColor: 'background.paper',
                      }}>
                      <FiPlus
                        style={{
                          backgroundColor: theme.palette.primary.main,
                          color: '#fff',
                          padding: 4,
                          height: 25,
                          width: 25,
                          borderRadius: 25,
                        }}
                      />
                    </IconButton>
                  </Box>
                </Box>

                <Typography
                  gutterBottom
                  textAlign={'center'}
                  variant="subtitle2"
                  sx={{ fontWeight: 800, fontSize: 15, mt: 3 }}>
                  {userData?.companyName ?? '-'}
                </Typography>
                <Divider sx={{ mt: 2, mb: 2 }} />

                <Box sx={{ p: 1, backgroundColor: 'background.default', mt: 2, borderRadius: 25 }}>
                  <Stack direction={'row'} alignItems={'center'} spacing={3} flexWrap={'nowrap'}>
                    <IconButton disableRipple sx={{ backgroundColor: `${theme.palette.primary.main} !important` }}>
                      <MdBusinessCenter size={25} color="#fff" />
                    </IconButton>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 400, fontSize: 14 }}>
                        {t('profile.jobTitle')}
                      </Typography>
                      <Typography
                        gutterBottom
                        variant="subtitle2"
                        sx={{
                          fontWeight: 500,
                          fontSize: 15,
                        }}>
                        {userData?.jobTitle ?? '-'}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
                <Box sx={{ p: 1, backgroundColor: 'background.default', mt: 2, borderRadius: 25 }}>
                  <Stack direction={'row'} alignItems={'center'} spacing={3} flexWrap={'nowrap'}>
                    <IconButton disableRipple sx={{ backgroundColor: `${theme.palette.primary.main} !important` }}>
                      <IoBusiness size={25} color="#fff" />
                    </IconButton>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 400, fontSize: 14 }}>
                        {t('profile.sector')}
                      </Typography>
                      <Typography
                        gutterBottom
                        variant="subtitle2"
                        sx={{
                          fontWeight: 500,
                          fontSize: 15,
                        }}>
                        {userData?.sectorName ?? '-'}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
                <Box sx={{ p: 1, backgroundColor: 'background.default', mt: 2, borderRadius: 25 }}>
                  <Stack direction={'row'} alignItems={'center'} spacing={3} flexWrap={'nowrap'}>
                    <IconButton disableRipple sx={{ backgroundColor: `${theme.palette.primary.main} !important` }}>
                      <FaBusinessTime size={25} color="#fff" />
                    </IconButton>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 400, fontSize: 14 }}>
                        {t('profile.experienceCurrentSector')}
                      </Typography>
                      <Typography gutterBottom variant="subtitle2" sx={{ fontWeight: 500, fontSize: 15 }}>
                        {userData?.yearsExp ?? '-'}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Stack>
      <Dialog open={openMobile}  maxWidth={'xs'} fullWidth>
        <DialogTitle>
          <Typography variant="subtitle1">{t('profile.updateMobile')}</Typography>
        </DialogTitle>
        <DialogContent>
          <Typography variant="subtitle2" sx={{ fontWeight: 400 }} mb={3}>
            {t('profile.updateMobileDescription')}
          </Typography>

          <TextField
            autoFocus
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => {
              if (e.target.value.length <= 11) {
                setMobile(e.target.value);
              }
            }}
            type="tel"
            fullWidth
            sx={{ flexGrow: 1 }}
            variant="outlined"
            onKeyPress={(event) => {
              if (!/[0-9]/.test(event.key)) {
                event.preventDefault();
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
          />
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={closeMobileModel}>
            {t('buttons.cancel')}
          </Button>
          <Button
            disabled={updateProfileMutation?.isPending}
            startIcon={<IoMdSync />}
            onClick={handleUpdateMobile}
            variant="contained"
            color="primary">
            {updateProfileMutation.isPending ? t('common.pleaseWait') : t('buttons.update')}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openProfile}  maxWidth={'xs'} fullWidth>
        <DialogTitle>
          <Typography variant="subtitle1">{t('profile.updateProfile')}</Typography>
        </DialogTitle>
        <DialogContent>
          <UploadImage onFileChange={(file) => handleFileChange({ target: { files: [file] } }, 'logo')} />
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={closeProfileModel}>
            {t('buttons.cancel')}
          </Button>
          <Button
            disabled={uploadFileMutation?.isPending}
            startIcon={<IoMdSync />}
            onClick={() =>
              uploadFileMutation.mutate({
                key: 'fileProfile',
                value: selectedFiles.logo,
                close: closeProfileModel,
              })
            }
            variant="contained"
            color="primary">
            {uploadFileMutation.isPending ? t('common.pleaseWait') : t('buttons.update')}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openCompany}  maxWidth={'xs'} fullWidth>
        <DialogTitle>
          <Typography variant="subtitle1">{t('profile.updateCompany')}</Typography>
        </DialogTitle>
        <DialogContent>
          <UploadImage onFileChange={(file) => handleFileChange({ target: { files: [file] } }, 'image')} />
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={closeCompanyModel}>
            {t('buttons.cancel')}
          </Button>
          <Button
            disabled={uploadFileMutation?.isPending}
            startIcon={<IoMdSync />}
            onClick={() =>
              uploadFileMutation.mutate({
                key: 'fileCompanyLogo',
                value: selectedFiles.image,
                close: closeCompanyModel,
              })
            }
            variant="contained"
            color="primary">
            {uploadFileMutation.isPending ? t('common.pleaseWait') : t('buttons.update')}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CandidateProfile;
