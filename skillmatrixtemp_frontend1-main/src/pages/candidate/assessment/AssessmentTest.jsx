import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Drawer,
  Grid,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import WeightedMCQType from '../../../components/questions/WeightedMCQType';
import { IoChevronBackSharp, IoChevronForwardSharp, IoWarning } from 'react-icons/io5';
import { BiSolidNotepad } from 'react-icons/bi';
import { MdTimer } from 'react-icons/md';
import TimeCount from '../../../components/TimeCount/TimeCount';
import { TiThList } from 'react-icons/ti';
import PictorialMCQType from '../../../components/questions/PictorialMCQType';
import OpenEndedType from '../../../components/questions/OpenEndedType';
import AssessmentPreview from './AssessmentPreview';
import { AppUrl } from '../../../constants/apiUrlConstants';
import { postData } from '../../../services/api/apiService';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import DataNotFound from '../../../components/Api/DataNotFound';
import { useTranslation } from 'react-i18next';
import OfflinePageTrack from '../../../services/tools/OfflinePageTrack';
import PageLoader from '../../../components/Loader/PageLoader';
import { useAlert } from '../../../hooks/useContextStore';
import { BorderLinearProgress } from '../../../theme/styles/CustomStyles';
import DataLoading from '../../../components/Api/DataLoading';

const DrawerList = ({ questionData, currentQuestion, setCurrentQuestion, updateQuestionStatus, toggleDrawer, getColor }) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const { t } = useTranslation();
  return (
    <Box
      sx={{
        maxWidth: { xs: 300, sm: 300, md: 350 },
        width: '100%',
        overflow: 'auto',
      }}
      role="presentation"
      onClick={toggleDrawer}>
      <Stack direction="row" alignItems="center" p={2}>
        <IconButton color="primary">
          <TiThList size={20} />
        </IconButton>
        <Typography>{t('assessments.listQuestions')}</Typography>
      </Stack>
      <Divider />
      <Grid container spacing={isSmallScreen ? 2 : 3} p={2.5}>
        {questionData
          ?.sort((a, b) => a.questionNumber - b.questionNumber)
          .map((item, index) => (
            <Grid item key={index + 1}>
              <IconButton
                onClick={() => {
                  setCurrentQuestion(item?.questionNumber);
                  updateQuestionStatus();
                }}
                sx={{
                  border: `1px solid ${item.questionNumber === currentQuestion ? theme.palette.primary.main : getColor(item)}`,
                  backgroundColor: `${currentQuestion == item?.questionNumber ? theme.palette.primary.main : 'background.paper'} !important`,
                  color: getColor(item, currentQuestion == item?.questionNumber),
                  width: 40,
                  height: 40,
                }}>
                <Typography>{item?.questionNumber}</Typography>
              </IconButton>
            </Grid>
          ))}
      </Grid>
    </Box>
  );
};

const AssessmentTest = ({ isAttendAllQuestion, closeTest, domainData, AssessmentID }) => {
  const { t, i18n } = useTranslation();
  const [questionData, setQuestionData] = useState([]);
  const { showPopup, showAlert } = useAlert();
  const [progressValue, setProgressValue] = useState(0);
  const [answeredCountQuestions, setAnsweredCountQuestions] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [open, setOpen] = useState(false);
  const [openPreview, setOpenPreview] = useState(false);
  const queryClient = useQueryClient();
  const theme = useTheme();
  const [submitFinalModel, setSubmitFinalModel] = useState(false);
  const [pauseModel, setPauseModel] = useState(false);
  const [pausedQuestions, setPausedQuestions] = useState([]);
  const [time, setTime] = useState(0);
  const [dialogContent, setDialogContent] = useState({
    title: '',
    message: '',
    warning: false,
  });

  const getPausedAssessmentQuestions = async () => {
    const data = {
      assId: String(AssessmentID),
      domainId: String(domainData?.domainId),
    };
    try {
      const response = await postData(AppUrl.savedAssessment, data);

      if (response?.status == '1') {
        setPausedQuestions(response?.data);
      } else {
        showPopup({
          title: 'Error',
          message: response?.message,
          status: 'error',
          allowOutsideClick: true,
        }).finally(() => {
          setPausedQuestions([]);
          closeTest();
        });
      }
    } catch (error) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
    }
  };

  useEffect(() => {
    if (domainData?.isCompleted == 2) {
      getPausedAssessmentQuestions();
    }
  }, [domainData]);

  const GetAssessmentQuestions = async () => {
    const data = {
      assId: AssessmentID,
      domainId: String(domainData?.domainId),
    };
    try {
      const response = await postData(AppUrl.assessmentQuestions, data);

      if (response?.status == '1') {
        return response?.data;
      } else {
        showPopup({
          title: 'Error',
          message: response?.message,
          status: 'error',
          allowOutsideClick: true,
        }).finally(() => {
          setQuestionData([]);
          closeTest();
        });
        return {};
      }
    } catch (error) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
    }
  };

  const { data, isLoading } = useQuery({
    queryKey: ['getAssessmentQuestions', domainData, AssessmentID],
    queryFn: GetAssessmentQuestions,
    staleTime: 0,
    cacheTime: 0,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (data?.questions && data?.questions?.length) {
      let updatedQuestions = data?.questions?.map((question) => ({
        ...question,
        answer: '',
        mark_for_review: false,
        status: 'not_attempted',
        // Initialize sub-question answers only for type 11
        subQuestion:
          question?.questionTypeId === 11
            ? question?.subQuestion?.map((subQ) => ({
                ...subQ,
                answer: '', // Initialize answer for each sub-question
              }))
            : [], // No sub-questions for non-type-11 questions
      }));

      // Merge with paused questions if present
      if (pausedQuestions?.length) {
        updatedQuestions = updatedQuestions.map((question) => {
          const matchingQues = pausedQuestions.find(
            (pausedQuestion) =>
              pausedQuestion?.questionId === question?.questionId &&
              (pausedQuestion?.answerType.startsWith('answered') || pausedQuestion?.answerType.startsWith('skipped')),
          );

          if (matchingQues) {
            const isAnswered = matchingQues.answerType.startsWith('answered');
            const isMarkedForReview = matchingQues.answerType.endsWith('true');

            // Handle merging sub-question answers for type 11
            const mergedSubQuestions =
              question?.questionTypeId === 11
                ? question?.subQuestion?.map((subQ) => {
                    const matchingSubQ = matchingQues?.subQuestion?.find(
                      (pausedSubQ) => pausedSubQ?.questionId === subQ?.questionId,
                    );
                    return matchingSubQ ? { ...subQ, answer: matchingSubQ?.answer } : subQ;
                  })
                : [];

            return {
              ...question,
              answer: matchingQues?.answer,
              subQuestion: mergedSubQuestions,
              status: isAnswered ? 'answered' : 'skipped',
              mark_for_review: isMarkedForReview,
            };
          }

          return question;
        });
      }

      setQuestionData(updatedQuestions);
    }
  }, [data?.questions, pausedQuestions]);

  const handleSubmitAssessment = async (submitType) => {
    const minutes = Math.floor(time / 60);

    try {
      const data = {
        assId: AssessmentID,
        domainId: String(domainData?.domainId),
        submitType: submitType,
        timeDuration: minutes || 0,
        questionAnswer: questionData?.map((question) => {
          if (question?.questionTypeId === 11) {
            // For type 11, handle sub-question answers
            return {
              domainId: String(domainData?.domainId),
              subDomainId: question?.subDomainId?.toString() || '',
              questionType: question?.questionTypeId?.toString() || '',
              questionId: question?.questionId || '',
              question: {
                english: question?.question?.english,
                malay: question?.question?.malay,
              },
              // Sub-question answers are handled here
              subQuestion: question?.subQuestion?.map((subQ) => ({
                questionId: subQ?.questionId || '',
                questionType: subQ?.questionType?.toString() || '',
                question: {
                  english: subQ?.question?.english,
                  malay: subQ?.question?.malay,
                },
                answer: subQ?.answer || '',
              })),
              answer: '',
              answerType:
                question?.status === 'answered'
                  ? `answered_${question?.mark_for_review ? 'true' : 'false'}`
                  : `skipped_${question?.mark_for_review ? 'true' : 'false'}`,
            };
          } else {
            // For non-type-11 questions
            return {
              domainId: String(domainData?.domainId),
              subDomainId: question?.subDomainId?.toString() || '',
              questionType: question?.questionTypeId?.toString() || '',
              questionId: question?.questionId || '',
              question: {
                english: question?.question?.english,
                malay: question?.question?.malay,
              },
              answer: question?.answer || '',
              answerType:
                question?.status === 'answered'
                  ? `answered_${question?.mark_for_review ? 'true' : 'false'}`
                  : `skipped_${question?.mark_for_review ? 'true' : 'false'}`,
            };
          }
        }),
      };

      const res = await postData(AppUrl.assessmentSectionSubmit, data);
      if (res?.status == 1) {
        showPopup({
          title: t(`common.success`),
          message: res?.message,
          status: 'success',
          allowOutsideClick: true,
        });
        // Invalidate and refetch
        queryClient.invalidateQueries({ queryKey: ['Insight'] });
        queryClient.invalidateQueries({ queryKey: ['getAssessmentDomain'] });
        setQuestionData([]);
        closeTest();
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

  const updateSubmitMutation = useMutation({
    mutationFn: (submitType) => handleSubmitAssessment(submitType),
  });

  const submitAssessment = async () => {
    const allAnswered = questionData.every((question) => question.status == 'answered');

    if (openPreview) {
      setSubmitFinalModel(true);
    } else {
      setOpenPreview(true);
    }
    if (isAttendAllQuestion == 1 && allAnswered) {
      // If all questions are answered
      setDialogContent({
        title: t('common.confirm'),
        message: t('assessments.finalSubmitDescription'),
        warning: false,
      });
    } else if (isAttendAllQuestion == '0') {
      setDialogContent({
        title: t('common.confirm'),
        message: t('assessments.finalSubmitDescription'),
        warning: false,
      });
    } else {
      // If not all questions are answered
      setDialogContent({
        title: t('common.warning'),
        message: t('assessments.allquestionsWarning'),
        warning: true,
      });
    }
  };

  const toggleDrawer = () => {
    setOpen(!open);
  };

  // Handle answer change
  const handleAnswerChange = (answer, subQuestionId = null) => {
    setQuestionData((prevData) =>
      prevData.map((q) => {
        if (q?.questionNumber === currentQuestion) {
          // Check if the question type is 11
          if (q?.questionTypeId === 11) {
            // Handle sub-question answer change for type 11 questions
            const updatedSubQuestions = q.subQuestion.map((sq) => {
              if (sq.questionId === subQuestionId) {
                return { ...sq, answer };
              }
              return sq;
            });

            // Check if all or some sub-questions are answered
            const allAnswered = updatedSubQuestions.every((sq) => sq.answer && sq.answer !== '');
            const someAnswered = updatedSubQuestions.some((sq) => sq.answer && sq.answer !== '');

            let newStatus = 'skipped'; // Default to skipped if no answers
            if (allAnswered) {
              newStatus = 'answered';
            } else if (someAnswered) {
              newStatus = 'in_progress';
            }

            return {
              ...q,
              subQuestion: updatedSubQuestions,
              status: newStatus, // Set status based on sub-questions
            };
          } else if (subQuestionId) {
            // Handle sub-question answer change for non-type-11 questions
            return {
              ...q,
              subQuestion: q.subQuestion.map((sq) => (sq.questionId === subQuestionId ? { ...sq, answer } : sq)),
            };
          }

          // Default handling for non-type-11 questions
          return { ...q, answer, status: 'answered' };
        }
        return q;
      }),
    );
  };

  // Function to update the status of a question
  const updateQuestionStatus = () => {
    setQuestionData((prevData) =>
      prevData.map((q) => {
        if (q.questionNumber === currentQuestion) {
          if (q?.questionTypeId === 11) {
            // For Type 11: Check sub-question status
            const allAnswered = q?.subQuestion?.every((sq) => sq.answer && sq.answer !== '');
            const someAnswered = q?.subQuestion?.some((sq) => sq.answer && sq.answer !== '');

            let newStatus = 'skipped'; // Default to skipped if no answers
            if (allAnswered) {
              newStatus = 'answered';
            } else if (someAnswered) {
              newStatus = 'in_progress'; // If some are answered but not all
            }

            return { ...q, status: newStatus };
          } else {
            // Non-type-11 questions: Simply check the main answer field
            return { ...q, status: q?.answer === '' ? 'skipped' : 'answered' };
          }
        }
        return q;
      }),
    );
  };

  // Handle mark for review toggle
  const handleMarkForReviewToggle = () => {
    setQuestionData((prevData) =>
      prevData.map((q) => (q?.questionNumber == currentQuestion ? { ...q, mark_for_review: !q.mark_for_review } : q)),
    );
  };

  const currentQuestionData = questionData?.find((q) => q?.questionNumber == currentQuestion);

  // Update progress based on the number of answered questions
  useEffect(() => {
    if (questionData) {
      // Count answered questions
      const answeredCount = questionData?.filter((q) => q?.status == 'answered').length;
      setAnsweredCountQuestions(answeredCount);
      // Calculate progress percentage
      let progress = (answeredCount / (domainData?.totalQuestion ?? 0)) * 100;
      progress = Math.round(progress);

      // Update the progress state
      setProgressValue(progress);
    }
  }, [questionData, currentQuestion]);

  const getColor = (item, isSelected) => {
    if (isSelected) {
      return '#fff'; // Text color for the currently selected question
    }
    if (item.mark_for_review) {
      return theme.palette.warning.main; // Color for questions marked for review
    }
    switch (item.status) {
      case 'answered':
        return theme.palette.success.main; // Answered questions
      case 'skipped':
        return theme.palette.error.main; // Skipped questions
      case 'not_attempted':
        return 'lightgray'; // Not attempted questions
      default:
        return 'lightgray'; // Default border color
    }
  };
  // Render component conditionally based on the question type
  const renderQuestion = (question) => {
    switch (question?.questionTypeId) {
      case 6:
      case 7:
      case 8:
      case 10:
      case 59:
      case 60:
        return (
          <WeightedMCQType
            handleMarkForReviewToggle={handleMarkForReviewToggle}
            handleAnswerChange={handleAnswerChange}
            question={question}
            toggleDrawer={toggleDrawer}
          />
        );
      case 9:
        return (
          <PictorialMCQType
            handleMarkForReviewToggle={handleMarkForReviewToggle}
            handleAnswerChange={handleAnswerChange}
            question={question}
            toggleDrawer={toggleDrawer}
          />
        );
      case 11:
        return (
          <OpenEndedType
            handleMarkForReviewToggle={handleMarkForReviewToggle}
            handleAnswerChange={handleAnswerChange}
            question={question}
            toggleDrawer={toggleDrawer}
          />
        );
      default:
        return <DataNotFound />;
    }
  };

  useEffect(() => {
    if (data?.timeDuration) {
      setTime(domainData?.timeDuration * 60);
    }
  }, [data]);

  useEffect(() => {
    const handleKeyPress = (event) => {
      const currentQuestionData = questionData.find((question) => question.questionNumber === currentQuestion);

      // For non-11 question types, prevent default behavior for all specified keys
      if (['Tab', 'ArrowRight'].includes(event.key)) {
        event.preventDefault(); // Prevent default behavior

        // Logic to navigate to the next question or open preview
        if (currentQuestion < domainData?.totalQuestion) {
          updateQuestionStatus(currentQuestion);
          setCurrentQuestion(currentQuestion + 1);
        } else if (domainData?.totalQuestion === currentQuestion) {
          setOpenPreview(true);
        }
      }
      // For previous question: ArrowLeft
      else if (['ArrowLeft'].includes(event.key)) {
        event.preventDefault(); // Prevent default behavior
        if (currentQuestion > 1) {
          setCurrentQuestion(currentQuestion - 1);
        }
      } else if (['Enter', ' '].includes(event.key)) {
        if (currentQuestionData?.questionTypeId != 11) {
          event.preventDefault(); // Prevent default behavior

          // Logic to navigate to the next question or open preview
          if (currentQuestion < domainData?.totalQuestion) {
            updateQuestionStatus(currentQuestion);
            setCurrentQuestion(currentQuestion + 1);
          } else if (domainData?.totalQuestion === currentQuestion) {
            setOpenPreview(true);
          }
        }
      }
    };

    // Attach the event listener when the component mounts
    window.addEventListener('keydown', handleKeyPress);

    // Cleanup the event listener when the component unmounts
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [currentQuestion, domainData?.totalQuestion, updateQuestionStatus, setCurrentQuestion, setOpenPreview]);

  const confirmPause = () => {
    setPauseModel(true);
  };

  const handlePause = () => {
    updateSubmitMutation.mutate('save', time);
  };

  return (
    <>
      {data?.isOffTabTracking == 1 ? <OfflinePageTrack /> : null}

      {isLoading || updateSubmitMutation.isPending || !questionData.length ? (
        <Stack direction={'row'} justifyContent={'center'} alignItems={'center'} sx={{ minHeight: '70vh' }}>
          <Typography color={'text.secondary'}>
            {isLoading || updateSubmitMutation.isPending ? <PageLoader /> : !questionData?.length ? <DataNotFound /> : ''}
          </Typography>
        </Stack>
      ) : (
        <>
          <Drawer open={open} onClose={toggleDrawer}>
            <DrawerList
              questionData={questionData}
              currentQuestion={currentQuestion}
              getColor={getColor}
              setCurrentQuestion={setCurrentQuestion}
              toggleDrawer={toggleDrawer}
              updateQuestionStatus={updateQuestionStatus}
            />
          </Drawer>
          <Grid container alignItems={'center'} mt={3} justifyContent={'center'}>
            <Grid item xs={12} sm={5}>
              <Typography gutterBottom variant="h6">
                {domainData?.domainName}
              </Typography>
            </Grid>
            <Grid item xs={6} sm={4} md={4}>
              {data?.isTimeDuration == 1 ? (
                <Stack
                  direction={'row'}
                  alignItems={'center'}
                  justifyContent={'center'}
                  spacing={1}
                  sx={{ width: 150, backgroundColor: 'background.default', height: 40, borderRadius: 25 }}>
                  <MdTimer size={20} />
                  <TimeCount submitFn={() => updateSubmitMutation.mutate()} time={time} setTime={setTime} />
                </Stack>
              ) : (
                ''
              )}
            </Grid>
            <Grid item xs={6} sm={3} md={3}>
              <Box display={'flex'} justifyContent={'space-between'}>
                <Button variant="contained" onClick={confirmPause}>
                  {t('assessments.save')}
                </Button>

                <Button
                  variant={'contained'}
                  onClick={submitAssessment}
                  disable={updateSubmitMutation.isPending}
                  startIcon={<BiSolidNotepad />}>
                  {t('assessments.submitSection')}
                </Button>
              </Box>
            </Grid>
          </Grid>
          {!openPreview ? (
            <>
              <Box sx={{ mt: 3 }}>
                <Stack direction={'row'} justifyContent={'end'} alignItems={'center'} p={1}>
                  <Typography variant="subtitle">{`${answeredCountQuestions}/${domainData?.totalQuestion}`}</Typography>
                </Stack>
                <BorderLinearProgress variant="determinate" value={progressValue} />
              </Box>
              <Card variant="elevation" sx={{ width: '100%', mt: 3 }}>
                <CardContent sx={{ p: 5, minHeight: { md: 300 }, overflowX: 'scroll' }}>
                  {renderQuestion(currentQuestionData)}
                </CardContent>
                <CardActions sx={{ justifyContent: currentQuestion == 1 ? 'end' : 'space-between', p: 5, pt: 0 }}>
                  {currentQuestion == 1 ? null : (
                    <Button
                      variant="outlined"
                      startIcon={<IoChevronBackSharp />}
                      disabled={currentQuestion == 1}
                      onClick={() => setCurrentQuestion(currentQuestion - 1)}>
                      {t('buttons.back')}
                    </Button>
                  )}

                  {domainData?.totalQuestion == currentQuestion ? (
                    <Button variant="contained" onClick={() => setOpenPreview(true)} endIcon={<IoChevronForwardSharp />}>
                      {t('buttons.finish')}
                    </Button>
                  ) : (
                    <Button
                      variant="contained"
                      endIcon={<IoChevronForwardSharp />}
                      onClick={() => {
                        updateQuestionStatus(currentQuestion);
                        setCurrentQuestion(currentQuestion + 1);
                      }}>
                      {t('buttons.next')}
                    </Button>
                  )}
                </CardActions>
              </Card>
            </>
          ) : (
            <AssessmentPreview data={questionData} setOpenPreview={setOpenPreview} setCurrentQuestion={setCurrentQuestion} />
          )}
        </>
      )}

      <Dialog open={pauseModel} maxWidth={'xs'}>
        <DialogTitle>
          <Stack direction={'row'} alignItems={'center'}>
            <IconButton
              size="small"
              disableRipple
              disableFocusRipple
              disableTouchRipple
              sx={{ color: theme.palette.warning[theme.palette.mode] }}>
              <IoWarning size={23} />
            </IconButton>
            <Typography color={theme.palette.warning[theme.palette.mode]} variant="h6">
              {t('common.warning')}
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Typography variant="subtitle1" gutterBottom>
            {t('assessments.pauseAssessmentTitle')}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={() => setPauseModel(false)}>
            {t('buttons.cancel')}
          </Button>
          <Button variant="contained" onClick={handlePause}>
            {t('buttons.continue')}
          </Button>
        </DialogActions>
      </Dialog>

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

export default AssessmentTest;
