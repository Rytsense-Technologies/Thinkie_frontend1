import { Box, Card, CardContent, Grid, Stack, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import WelcomeBanner from './welcomeBanner';
import Activity from './Activity';
import CandidateStages from './CandidateStages';
import CandidateScoreChart from './CandidateScoreChart';
import AssessmentCard from './AssessmentCard';
import { useStore } from '../../../hooks/useContextStore';
import { useTranslation } from 'react-i18next';
import CandidateUpdateForm from '../../../components/CandiateForms/CandidateUpdateForm';
import AssessmentFeedback from '../../../components/FeedbackForm/AssessmentFeedback';

const CandidateDashboard = () => {
  const { userData } = useStore();
  const { t } = useTranslation();

  // update profile form state
  const [openProfileUpdate, setOpenProfileUpdate] = useState(userData?.isProfileStatus == 0 ? true : false);
  useEffect(() => {
    setOpenProfileUpdate(userData?.isProfileStatus == 0 ? true : false);
  }, [userData?.isProfileStatus]);

  // feedback form state
  const [openFeedbackModel, setOpenFeedbackModel] = useState(false);
  useEffect(() => {
    if (userData?.isAssessmentCompleted == 1 && userData?.isFeedbackStatus == 0) {
      setOpenFeedbackModel(true);
    }
  }, [userData?.isAssessmentCompleted, userData?.isFeedbackStatus]);

  const ScoreData = userData?.sectionDetails?.sectionStages?.find((item) => item.stageTypeId == 20);

  const chartData = ScoreData?.scoreDetails
    ? ScoreData?.scoreDetails?.map((detail) => ({
        value: parseFloat(detail?.score ?? 0) ?? 0,
        name: detail?.domainName,
      }))
    : [];

  const handleCloseProfileUpdate = () => {
    setOpenProfileUpdate(false);
  };
  const handleCloseFeedback = () => {
    setOpenFeedbackModel(false);
  };
  return (
    <>
      {openProfileUpdate ? <CandidateUpdateForm open={openProfileUpdate} close={handleCloseProfileUpdate} /> : ''}
      {openFeedbackModel ? <AssessmentFeedback open={openFeedbackModel} close={handleCloseFeedback} /> : ''}

      <Grid container direction={'row'} spacing={2} p={2}>
        <Grid item container direction={'row'} spacing={2} xs={12} sm={12} md={8}>
          <Grid item xs={12}>
            <WelcomeBanner />
          </Grid>
          <Grid item xs={12}>
            <CandidateStages />
          </Grid>
        </Grid>
        <Grid item xs={12} sm={12} md={4}>
          <AssessmentCard />
        </Grid>
        <Grid item xs={12} sm={12} md={4}>
          <Activity />
        </Grid>
        <Grid item xs={12} sm={12} md={8}>
          <Card variant="elevation" sx={{ width: '100%' }}>
            <CardContent sx={{ width: '100%' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                {t('dashboard.scoreOverview')}
              </Typography>
              <Box sx={{ height: { xs: 200, sm: 350 }, width: '100%' }}>
                {chartData.length ? (
                  <CandidateScoreChart data={chartData} />
                ) : (
                  <Stack direction={'row'} alignItems={'center'} justifyContent={'center'} height={'100%'}>
                    <Typography>{t('common.dataNotFound')}</Typography>
                  </Stack>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
};

export default CandidateDashboard;
