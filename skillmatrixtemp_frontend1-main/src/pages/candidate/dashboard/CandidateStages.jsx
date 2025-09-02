import React from 'react';
import { styled } from '@mui/material/styles';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';
import { PiNotepadFill } from 'react-icons/pi';
import { MdBubbleChart, MdClear, MdOutlineManageSearch } from 'react-icons/md';
import { Box, Button, Card, CardContent, Typography, Stack, Stepper, Step, StepLabel } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../../hooks/useContextStore';
import { TbClipboardCheck, TbTargetArrow } from 'react-icons/tb';
import { FaFileWaveform } from 'react-icons/fa6';
import { VscFeedback } from 'react-icons/vsc';

const StageConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage: theme.palette.background.gradient,
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage: theme.palette.background.gradient,
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
    borderRadius: 1,
  },
}));

const StageStepIconRoot = styled('div')(({ theme, ownerState }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#ccc',
  zIndex: 1,
  color: '#fff',
  width: 40,
  height: 40,
  display: 'flex',
  borderRadius: '50%',
  justifyContent: 'center',
  alignItems: 'center',
  ...(ownerState.active && {
    background: theme.palette.background.gradient,
    boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
  }),
  ...(ownerState.completed && {
    background: theme.palette.background.gradient,
  }),
}));

const StageStepIcon = (props) => {
  const { active, completed, className, icon } = props;

  const icons = {
    20: <PiNotepadFill size={18} color="white" />,
    21: <VscFeedback size={18} color="#fff" />,
    22: <TbClipboardCheck size={18} color="#fff" />,
    23: <MdBubbleChart size={18} color="white" />,
    69: <TbTargetArrow size={18} color="white" />,
    70: <MdClear size={18} color="white" />,
    71: <FaFileWaveform size={18} color="white" />,
  };

  return (
    <StageStepIconRoot ownerState={{ completed, active }} className={className}>
      {icons[icon]}
    </StageStepIconRoot>
  );
};

const CandidateStages = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { userData } = useStore();

  // Sort stages based on orderBy
  const sortedStages =
    userData?.isSection == 1 ? userData?.sectionDetails?.sectionStages?.sort((a, b) => a.orderBy - b.orderBy) : [];

  // Find the index of the active step
  const activeStep = sortedStages?.findIndex((stage) => stage?.sectionStageId === userData?.sectionStageId);
  return (
    <>
      <Card sx={{ width: '100%', minHeight: 200 }}>
        <CardContent>
          <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
            <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
              {t('dashboard.stages')}
            </Typography>
            {userData?.isSection == 1 && sortedStages?.length ? (
              <Button
                startIcon={<MdOutlineManageSearch />}
                variant="contained"
                size="small"
                onClick={() => navigate('/candidate/results')}>
                {t('dashboard.viewMore')}
              </Button>
            ) : (
              ''
            )}
          </Stack>
          <Box sx={{ mt: 5, overflowX: 'scroll' }}>
            {userData?.isSection == 1 && sortedStages?.length ? (
              <Stepper alternativeLabel activeStep={activeStep} connector={<StageConnector />} sx={{ minWidth: 500 }}>
                {sortedStages.map((step, index) => (
                  <Step key={index}>
                    <StepLabel StepIconComponent={(props) => <StageStepIcon {...props} icon={step?.stageTypeId} />}>
                      {step?.name}
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>
            ) : (
              <Typography textAlign={'center'} sx={{ width: '100%', mt: 1 }}>
                {t('dashboard.noStage')}
              </Typography>
            )}
          </Box>
        </CardContent>
      </Card>
    </>
  );
};

export default CandidateStages;
