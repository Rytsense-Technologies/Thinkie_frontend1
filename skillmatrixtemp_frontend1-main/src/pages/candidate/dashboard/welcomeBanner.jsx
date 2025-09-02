import React from 'react';
import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import { AppImages } from '../../../constants/imageConstants';
import { useStore } from '../../../hooks/useContextStore';
import { useTranslation } from 'react-i18next';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

function WelcomeBanner() {
  const { t } = useTranslation();
  const { userData } = useStore();

  const assessmentList = userData?.isAssessment == 1 ? userData?.assessmentDetails?.activityDetails ?? [] : [];
  const totalSteps = assessmentList.length;
  const completedSteps = assessmentList.filter((item) => item?.isCompleted && item?.isCompleted == 1).length;
  const pendingSteps = totalSteps - completedSteps;
  const progressValue = Math.floor((completedSteps / totalSteps || 0) * 100);
  return (
    <>
      <Card variant="elevation" sx={{ width: '100%', minHeight: 150 }}>
        <CardContent>
          <Grid container direction={'row'} alignItems={'center'}>
            <Grid item xs={12} sm={4}>
              <Box sx={{ height: { xs: 150, md: 100 }, marginTop: '-50px' }}>
                <DotLottieReact
                  style={{ height: 200, width: '100%' }}
                  src={AppImages.DashboardBannerLottie}
                  loop={true}
                  autoplay
                />
              </Box>
            </Grid>
            <Grid item xs={12} sm={8}>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 500,
                  color: 'primary.main',
                  borderRadius: 5,
                  pt: 1,
                }}>
                {t('common.welcome')}, {userData?.name}!
              </Typography>
              <Typography variant="subtitle2" sx={{ color: '#A6A6A6', mt: 2 }}>
                {t('banner.youHave')}{' '}
                <em style={{ color: '#50BD98' }}>
                  {pendingSteps} {t('banner.task')}
                </em>{' '}
                {t('banner.toFinish')} <em style={{ color: '#50BD98' }}>{progressValue}%</em> {t('banner.lastPart')}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}

export default WelcomeBanner;
