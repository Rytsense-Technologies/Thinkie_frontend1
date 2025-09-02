import { Box, Stack, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import ResultsSideBar from './ResultsSideBar';
import DataNotFound from '../../../components/Api/DataNotFound';
import AssessmentResult from './AssessmentResult';
import { useStore } from '../../../hooks/useContextStore';
import { useNavigate } from 'react-router-dom';
import ReviewResult from './ReviewResult';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { AppImages } from '../../../constants/imageConstants';
import ReportResult from './ReportResult';

const CandidateResults = () => {
  const [activePage, setActivePage] = useState();
  const [currentStep, setCurrentStep] = useState();

  const { userData } = useStore();
  const navigate = useNavigate();
  useEffect(() => {
    if (userData?.isSection) {
      const DefaultStage =
        userData?.sectionDetails?.sectionStages?.find((stage) => stage?.sectionStageId == userData?.sectionStageId) ?? {};
      setActivePage(DefaultStage);
      setCurrentStep(DefaultStage?.orderBy ?? 0);
    }
  }, [userData]);
  useEffect(() => {
    if (userData?.isProfileStatus == 0 ? true : false) {
      navigate('/candidate/dashboard');
    }
  }, [userData]);

  return (
    <>
      <Box sx={{ p: { xs: 2, sm: 5 } }}>
        <ResultsSideBar
          setActivePage={setActivePage}
          activePage={activePage}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
        />

        <Box mt={3}>
          {activePage?.stageTypeId == 20 ? (
            <>
              {activePage?.status == 1 ? (
                <AssessmentResult data={activePage} />
              ) : (
                <Stack sx={{ minHeight: '50vh' }} direction={'row'} alignItems={'center'} justifyContent={'center'}>
                  {activePage?.messages ? (
                    <>
                      <DotLottieReact
                        style={{ height: 250, width: '100%', objectFit: 'contain' }}
                        src={AppImages.processLottie}
                        loop={true}
                        autoplay
                      />
                      <Typography sx={{ width: '80%' }} variant="h6" textAlign={'center'}>
                        {activePage?.messages}
                      </Typography>
                    </>
                  ) : (
                    <DataNotFound />
                  )}
                </Stack>
              )}
            </>
          ) : activePage?.stageTypeId == 71 ? (
            activePage?.status == 1 && activePage?.biAnnualReportData ? (
              <ReportResult data={activePage} />
            ) : (
              <Stack sx={{ minHeight: '50vh' }} direction={'row'} alignItems={'center'} justifyContent={'center'}>
                {activePage?.messages ? (
                  <>
                    <DotLottieReact
                      style={{ height: 250, width: '100%', objectFit: 'contain' }}
                      src={AppImages.processLottie}
                      loop={true}
                      autoplay
                    />
                    <Typography sx={{ width: '80%' }} variant="h6" textAlign={'center'}>
                      {activePage?.messages}
                    </Typography>
                  </>
                ) : (
                  <DataNotFound />
                )}
              </Stack>
            )
          ) : activePage?.stageTypeId == 23 ? (
            activePage?.status == 1 ? (
              <ReviewResult score={activePage} />
            ) : (
              <Stack sx={{ minHeight: '50vh' }} direction={'row'} alignItems={'center'} justifyContent={'center'}>
                {activePage?.messages ? (
                  <>
                    <DotLottieReact
                      style={{ height: 250, width: '100%', objectFit: 'contain' }}
                      src={AppImages.processLottie}
                      loop={true}
                      autoplay
                    />
                    <Typography sx={{ width: '80%' }} variant="h6" textAlign={'center'}>
                      {activePage?.messages}
                    </Typography>
                  </>
                ) : (
                  <DataNotFound />
                )}
              </Stack>
            )
          ) : (
            <Stack sx={{ minHeight: '50vh' }} direction={'row'} alignItems={'center'} justifyContent={'center'}>
              {activePage?.messages ? (
                <>
                  <DotLottieReact
                    style={{ height: 250, width: '100%', objectFit: 'contain' }}
                    src={AppImages.processLottie}
                    loop={true}
                    autoplay
                  />
                  <Typography sx={{ width: '80%' }} variant="h6" textAlign={'center'}>
                    {activePage?.messages}
                  </Typography>
                </>
              ) : (
                <DataNotFound />
              )}
            </Stack>
          )}
        </Box>
      </Box>
    </>
  );
};

export default CandidateResults;
