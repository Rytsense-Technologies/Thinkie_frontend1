import { Box, Container, Stack } from '@mui/material';
import React, { useEffect, useState } from 'react';
import AssessmentCard from './AssessmentCard';
import AssessmentAgree from './AssessmentAgree';
import DataNotFound from '../../../components/Api/DataNotFound';
import DisableRefreshPage from '../../../services/tools/DisableRefreshPage';
import DisableContentMenu from '../../../services/tools/DisableContentMenu';
import { useStore } from '../../../hooks/useContextStore';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';

const CandidateAssessment = () => {
  const { userData } = useStore();
  const [AssessmentStage, setAssessmentStage] = useState(userData?.assessmentDetails?.isAgree ?? 0);
  const navigate = useNavigate();

  useEffect(() => {
    const compareDates = () => {
      // Convert startDate and endDate from API and add the specific time
      let start = dayjs(userData?.assessmentDetails?.startDate);
      let end = dayjs(userData?.assessmentDetails?.endDate); // End of the day

      const today = dayjs().startOf('day');

      if (start <= today && end >= today) {
        return false;
      } else {
        return true;
      }
    };

    if (
      userData?.isProfileStatus == 0 ||
      userData?.isAssessment == 0 ||
      userData?.isAssessmentCompleted == 1 ||
      (userData?.assessmentDetails?.startDate && compareDates())
    ) {
      navigate('/candidate/dashboard');
    } else {
      setAssessmentStage(userData?.assessmentDetails?.isAgree ?? 1);
    }
  }, [userData]);

  return (
    <Box sx={{ minHeight: '80vh', backgroundColor: 'background.default' }}>
      {/* disable page refresh  */}
      <DisableRefreshPage />

      {/* disable content menu  */}
      {/* <DisableContentMenu /> */}

      <Container sx={{ pt: 3 }}>
        {AssessmentStage == 0 ? (
          <AssessmentAgree />
        ) : AssessmentStage == 1 ? (
          <AssessmentCard />
        ) : (
          <Stack sx={{ minHeight: '100vh' }} direction={'row'} alignItems={'center'} justifyContent={'center'}>
            <DataNotFound />
          </Stack>
        )}
      </Container>
    </Box>
  );
};

export default CandidateAssessment;
