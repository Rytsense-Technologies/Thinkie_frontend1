import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { IoWarning } from 'react-icons/io5';
import AssessmentItem from './AssessmentItem';
import { getData, postData } from '../../../services/api/apiService';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AppUrl } from '../../../constants/apiUrlConstants';
import { useTranslation } from 'react-i18next';
import DataLoading from '../../../components/Api/DataLoading';
import DataNotFound from '../../../components/Api/DataNotFound';
import { BiSolidNotepad } from 'react-icons/bi';
import { useAlert } from '../../../hooks/useContextStore';
import AssessmentTest from './AssessmentTest';
import { useNavigate } from 'react-router-dom';
import { RiSearch2Line } from 'react-icons/ri';
import { MdSpaceDashboard } from 'react-icons/md';
import LanguageSelector from '../../../lang/LanguageSelector';
import { GrLanguage } from 'react-icons/gr';

const AssessmentCard = () => {
  const [searchTitle, setSearchTitle] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [assessmentTestPage, setAssessmentTestPage] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [submitFinalModel, setSubmitFinalModel] = useState(false);
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const { showAlert, showPopup } = useAlert();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const currentLanguage = i18n.language;

  const handleLanguageChange = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  const [canPause, setCanPause] = useState(true);

  const [dialogContent, setDialogContent] = useState({
    title: '',
    message: '',
    warning: false,
  });

  const GetAssessmentDetails = async () => {
    try {
      const response = await getData(AppUrl.getAssessmentDomain);

      if (response?.status == '1') {
        return response?.data;
      } else {
        return {};
      }
    } catch (error) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
    }
  };

  const handleSubmitAssessment = async () => {
    try {
      const res = await postData(AppUrl.assessmentFinalSubmit);

      if (res?.status == 1) {
        showPopup({
          title: t(`common.success`),
          message: res?.message,
          status: 'success',
          allowOutsideClick: true,
        }).finally(() => {
          // Invalidate and refetch
          queryClient.invalidateQueries({ queryKey: ['getAssessmentDomain'] });
          queryClient.invalidateQueries({ queryKey: ['Insight'] });

          if (document.fullscreenElement) {
            document.exitFullscreen();
          }

          navigate('/candidate');
        });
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

  const { data, isLoading } = useQuery({
    queryKey: ['getAssessmentDomain'],
    queryFn: GetAssessmentDetails,
  });

  const updateSubmitMutation = useMutation({
    mutationFn: handleSubmitAssessment,
  });

  useEffect(() => {
    if (data?.domains && data?.domains?.length) {
      const domainToContinue = data?.domains.some((domain) => domain?.isCompleted == 2);
      setCanPause(domainToContinue);
    }
  }, [data]);

  useEffect(() => {
    if (data?.domains && data?.domains?.length) {
      setFilteredData([...data?.domains]);
    }
  }, [data]);

  const filterFunction = (value) => {
    setSearchTitle(value);
    if (value) {
      setFilteredData(data?.domains.filter((item) => item?.domainName.toLowerCase().includes(value.toLowerCase())));
    } else {
      setFilteredData(data?.domains);
    }
  };
  const handleCloseAssessmentTest = () => {
    setAssessmentTestPage(false);
    setSelectedDomain(false);
  };

  const submitAssessment = async () => {
    const allDomainCompleted = data.domains.every((domain) => domain.isCompleted == 1);

    setSubmitFinalModel(true);
    if (data.isAttendAllQuestion == '1' && allDomainCompleted) {
      // If all domain questions are completed
      setDialogContent({
        title: t('assessments.finalSubmitTitle'),
        message: t('assessments.finalSubmitDescription'),
        warning: false,
      });
    } else if (data.isAttendAllQuestion == '0') {
      setDialogContent({
        title: t('assessments.finalSubmitTitle'),
        message: t('assessments.finalSubmitDescription'),
        warning: false,
      });
    } else {
      // If not domain questions are answered
      setDialogContent({
        title: t('common.warning'),
        message: t('assessments.allquestionsWarning'),
        warning: true,
      });
    }
  };

  const handleDashboard = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    }

    navigate('/candidate');
  };
  return (
    <>
      {assessmentTestPage ? (
        <AssessmentTest
          closeTest={handleCloseAssessmentTest}
          isAttendAllQuestion={data?.isAttendAllQuestion}
          domainData={selectedDomain}
          AssessmentID={data?.assId}
        />
      ) : (
        <Stack direction={'row'} justifyContent={'center'} mt={3} minHeight={'80vh'}>
          <Box sx={{ width: '100%' }}>
            <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
              <Button variant="contained" startIcon={<MdSpaceDashboard />} onClick={handleDashboard}>
                {t('common.dashboard')}
              </Button>

              <Box>
                <FormControl variant="outlined">
                  <Select
                    fullWidth
                    startAdornment={
                      <InputAdornment position="start">
                        <IconButton disableRipple>
                          <GrLanguage />
                        </IconButton>
                      </InputAdornment>
                    }
                    labelId="language-selector-label"
                    value={currentLanguage}
                    onChange={handleLanguageChange}
                    sx={{
                      height: 30, // Adjust the height as needed
                      '.MuiSelect-select': {},
                    }}>
                    <MenuItem value="en">English</MenuItem>
                    <MenuItem value="ms">Melayu</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>

            <Grid container spacing={2} alignItems={'center'}>
              <Grid item xs={12}>
                <Typography variant="h6" p={1} fontWeight={500}>
                  {t('assessments.myAssessments')}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={8}>
                <TextField
                  size="small"
                  variant="outlined"
                  fullWidth
                  value={searchTitle}
                  autoComplete="off"
                  InputProps={{
                    startAdornment: <RiSearch2Line style={{ marginRight: 5 }} />,
                  }}
                  placeholder={`${t('common.search')}...`}
                  onChange={(e) => filterFunction(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                {!isLoading || filteredData?.length ? (
                  <Stack direction={'row'} justifyContent={'end'} width={'100%'}>
                    <Button
                      variant="contained"
                      disabled={updateSubmitMutation.isPending}
                      onClick={submitAssessment}
                      startIcon={<BiSolidNotepad />}>
                      {t('assessments.submitAssessment')}
                    </Button>
                  </Stack>
                ) : (
                  ''
                )}
              </Grid>
            </Grid>

            {isLoading || updateSubmitMutation.isPending || !filteredData?.length ? (
              <Stack direction={'row'} justifyContent={'center'} alignItems={'center'} sx={{ minHeight: '70vh' }}>
                <Typography color={'text.secondary'}>
                  {isLoading || updateSubmitMutation.isPending ? (
                    <DataLoading />
                  ) : !filteredData?.length ? (
                    <DataNotFound />
                  ) : (
                    ''
                  )}
                </Typography>
              </Stack>
            ) : (
              <Grid container direction={'row'} spacing={2} mt={2}>
                {filteredData?.map((item, index) => (
                  <AssessmentItem
                    key={index}
                    pauseOption={canPause}
                    item={item}
                    setAssessmentTestPage={setAssessmentTestPage}
                    setSelectedDomain={setSelectedDomain}
                  />
                ))}
              </Grid>
            )}
          </Box>
        </Stack>
      )}

      <Dialog open={submitFinalModel} maxWidth={'xs'}>
        <DialogTitle>
          <Stack direction={'row'} alignItems={'center'}>
            {dialogContent.warning && (
              <IconButton
                size="small"
                disableRipple
                disableFocusRipple
                disableTouchRipple
                sx={{ color: theme.palette.warning[theme.palette.mode] }}>
                <IoWarning size={23} />
              </IconButton>
            )}
            <Typography
              color={dialogContent.warning ? theme.palette.warning[theme.palette.mode] : 'text.primary'}
              variant="h6">
              {dialogContent.title}
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Typography variant="subtitle1" gutterBottom>
            {dialogContent.message}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={() => setSubmitFinalModel(false)}>
            {t('buttons.cancel')}
          </Button>
          {!dialogContent.warning && (
            <Button
              variant="contained"
              disabled={updateSubmitMutation.isPending}
              onClick={() => updateSubmitMutation.mutate()}>
              {t('buttons.continue')}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AssessmentCard;
