import { Button, Stack, Typography, Box, Card, CardContent } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../../hooks/useContextStore';
import { RiLinksLine } from 'react-icons/ri';
import dayjs from 'dayjs';

const AssessmentCard = () => {
  const basePath = import.meta.env.VITE_BASE_PATH || '/';

  const url = `${basePath}/candidate/assessment`;

  const openInNewWindow = () => {
    const windowFeatures = [
      'toolbar=0', // Hide toolbar
      'location=0', // Hide location bar
      'status=0', // Hide status bar
      'menubar=0', // Hide menu bar
      'scrollbars=1', // Enable scrollbars
      'resizable=1', // Allow window resizing
      'width=' + screen.width, // Set width to screen width
      'height=' + screen.height, // Set height to screen height
      'top=0', // Position window at the top
      'left=0', // Position window at the left
    ].join(',');

    window.open(url, '_blank', windowFeatures);
  };

  const { t } = useTranslation();
  const { userData } = useStore();
  const [startAssessment, setStartAssessment] = useState(true);

  useEffect(() => {
    const compareDates = () => {
      // Convert startDate and endDate from API and add the specific time
      let start = dayjs(userData?.assessmentDetails?.startDate);
      let end = dayjs(userData?.assessmentDetails?.endDate); // End of the day

      const today = dayjs().startOf('day');

      if (start <= today && end >= today) {
        setStartAssessment(false);
      } else {
        setStartAssessment(true);
      }
    };
    if (userData?.isAssessment == 1 && userData?.assessmentDetails?.startDate) {
      compareDates();
    }
  }, [userData]);

  return (
    <>
      <Card variant="elevation" sx={{ width: '100%', minHeight: 250, height: '100%' }}>
        <CardContent sx={{ height: '100%' }}>
          <Stack direction={'column'} spacing={2} justifyContent={'space-between'} height={'100%'}>
            <Box>
              <Typography variant={'subtitle1'} sx={{ fontWeight: 500, fontSize: 17, mb: 2 }}>
                {t('dashboard.assessment')}
              </Typography>
              {userData?.isAssessment == 1 ? (
                <Typography
                  dangerouslySetInnerHTML={{ __html: userData?.assessmentDetails?.description }}
                  variant="subtitle2"
                  sx={{ fontWeight: 400, textAlign: 'justify' }}></Typography>
              ) : (
                <Stack direction={'row'} height={250} justifyContent={'center'} alignItems={'center'}>
                  <Typography>{t('dashboard.noAssessment')}</Typography>
                </Stack>
              )}
            </Box>
            {userData?.isAssessment == 1 ? (
              <Button
                disabled={userData?.isAssessmentCompleted == 1 || startAssessment ? true : false}
                variant="contained"
                startIcon={<RiLinksLine />}
                onClick={openInNewWindow}
                fullWidth>
                {t('dashboard.startAssessment')}
              </Button>
            ) : (
              ''
            )}
          </Stack>
        </CardContent>
      </Card>
    </>
  );
};
export default AssessmentCard;
