import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  InputAdornment,
  Radio,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import React, { useState, useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { FaRegCommentDots } from 'react-icons/fa';
import { GrFormNextLink } from 'react-icons/gr';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AppUrl } from '../../constants/apiUrlConstants';
import { useAlert } from '../../hooks/useContextStore';
import DataNotFound from '../Api/DataNotFound';
import { getData, postData } from '../../services/api/apiService';
import PageLoader from '../Loader/PageLoader';
import { BiSolidNotepad } from 'react-icons/bi';

const AssessmentFeedback = ({ open, close }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const { showAlert, showPopup } = useAlert();
  const { t, i18n } = useTranslation();

  const {
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm({
    mode: 'onChange', // Validation will trigger on change, not just submit
  });

  const getQuestion = async () => {
    try {
      const response = await getData(AppUrl.getFeedback);

      if (response?.status == '1') {
        return response?.data;
      } else {
        return [];
      }
    } catch (error) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
      close();

    }
  };

  const { data, isFetching, refetch } = useQuery({
    queryKey: ['getFeedbackQuestion', i18n.language],
    queryFn: getQuestion,
    enabled: false,
  });

  const onSubmit = async (value) => {
    try {
      const inputData = {
        feedback: data?.map((q) => {
          const answerValue = value[`question_${q.questionId}`];

          // For checkbox questions
          if (q.questionType == 1) {
            return {
              questionId: q.questionId,
              questionType: 1,
              answers: answerValue ?? null,
            };
          }

          // For text input questions
          if (q.questionType == 2) {
            return {
              questionId: q.questionId,
              questionType: 2,
              answers: answerValue,
            };
          }

          return null;
        }),
      };

      const res = await postData(AppUrl.submitFeedback, inputData);
      if (res?.status == 1) {
        showPopup({
          title: t(`common.success`),
          message: res?.message,
          status: 'success',
          allowOutsideClick: true,
        }).finally(() => close());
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

  const handleFinish = async () => {
    const valid = await trigger();
    if (valid) {
      handleSubmit(onSubmit)();
    }
  };

  const updateSubmitMutation = useMutation({
    mutationFn: handleFinish,
  });

  useEffect(() => {
    if (open) {
      refetch();
    }
  }, [open]);
  return (
    <>
      {isFetching ? (
        <PageLoader />
      ) : (
        <Dialog fullWidth open={open} maxWidth={'md'}>
          <DialogTitle>
            <Typography textAlign={'center'} fontWeight={'500'}>
              Welcome to Our NEST Feedback Survey
            </Typography>
            <Divider sx={{ mt: 2 }} />
          </DialogTitle>
          <DialogContent>
            {currentStep === 1 ? (
              <Stack spacing={2} direction={'column'}>
                <Typography variant="subtitle1" color="primary">
                  Purpose / Tujuan:
                </Typography>
                <Typography variant="subtitle2">
                  This survey aims to gather your thoughts on the online assessment for our Entrepreneur Development Program.
                  Your feedback will help improve the process.
                </Typography>
                <Typography variant="subtitle2">
                  Kaji selidik ini bertujuan untuk mengumpul pandangan anda mengenai penilaian dalam talian untuk Program
                  Pembangunan Usahawan kami. Maklum balas anda akan membantu memperbaiki proses ini.
                </Typography>
                <Typography variant="subtitle1" color="primary">
                  Instructions / Arahan:
                </Typography>
                <Typography variant="subtitle2">
                  Please answer the questions below, choosing the response that best reflects your experience. Your input is
                  confidential and greatly valued.
                </Typography>
                <Typography variant="subtitle2">
                  Sila jawab soalan-soalan di bawah dengan memilih respons yang paling mencerminkan pengalaman anda. Maklum
                  balas anda adalah sulit dan sangat dihargai.
                </Typography>
                <Typography variant="subtitle1" textAlign={'end'}>
                  Thank you!
                </Typography>
              </Stack>
            ) : (
              <>
                {data?.length > 0 ? (
                  data?.map((q) => (
                    <Box key={q?.questionId} mb={3}>
                      <Typography dangerouslySetInnerHTML={{ __html: q?.question }} variant="subtitle1" />
                      {errors[`question_${q?.questionId}`] && (
                        <Typography variant="subtitle2" color="error">
                          {errors[`question_${q?.questionId}`].message}
                        </Typography>
                      )}
                      {q?.questionType == 1 && (
                        <Box sx={{ mt: 1 }}>
                          <Controller
                            name={`question_${q?.questionId}`}
                            control={control}
                            rules={{ required: t('validation.selectOption') }}
                            render={({ field }) => (
                              <Stack direction={'column'}>
                                {q?.options.map((option) => (
                                  <FormControlLabel
                                    key={option?.id}
                                    sx={{ pl: 2, width: 'fit-content' }}
                                    control={
                                      <Radio
                                        {...field}
                                        checked={field.value == option?.id}
                                        onChange={() => field.onChange(option?.id)}
                                      />
                                    }
                                    label={option?.name}
                                  />
                                ))}
                              </Stack>
                            )}
                          />
                        </Box>
                      )}
                      {q?.questionType == 2 && (
                        <Controller
                          name={`question_${q?.questionId}`}
                          control={control}
                          defaultValue=""
                          rules={{ required: t('validation.requiredField') }}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              variant="standard"
                              placeholder="Fill your comments here..."
                              fullWidth
                              sx={{ mt: 1 }}
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <FaRegCommentDots size={20} />
                                  </InputAdornment>
                                ),
                              }}
                              error={!!errors[`question_${q?.questionId}`]}
                            />
                          )}
                        />
                      )}
                    </Box>
                  ))
                ) : (
                  <Stack direction={'row'} justifyContent={'center'} alignItems={'center'} height={350}>
                    <DataNotFound />
                  </Stack>
                )}
              </>
            )}
          </DialogContent>
          <DialogActions sx={{ justifyContent: 'space-between' }}>
            <>
              <Button variant="contained" color="primary" onClick={close}>
                {t('common.cancel')}
              </Button>
            </>
            {data?.length > 0 ? (
              <>
                {currentStep === 1 ? (
                  <Button variant="contained" endIcon={<GrFormNextLink />} color="primary" onClick={() => setCurrentStep(2)}>
                    {t('common.continue')}
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    disabled={updateSubmitMutation.isPending}
                    color="primary"
                    startIcon={<BiSolidNotepad />}
                    onClick={handleFinish}>
                    {updateSubmitMutation.isPending ? t('common.pleaseWait') : t('buttons.submit')}
                  </Button>
                )}
              </>
            ) : null}
          </DialogActions>
        </Dialog>
      )}
    </>
  );
};

export default AssessmentFeedback;
