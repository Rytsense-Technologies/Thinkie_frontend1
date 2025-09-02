import { Card, CardContent, IconButton, Typography, useTheme, Stack } from '@mui/material';
import React, { useState, useEffect } from 'react';
import { MdBubbleChart, MdClear, MdOutlineAssessment } from 'react-icons/md';
import { PiNotepadFill } from 'react-icons/pi';
import { useStore } from '../../../hooks/useContextStore';
import { VscFeedback } from 'react-icons/vsc';
import { TbClipboardCheck, TbTargetArrow } from 'react-icons/tb';
import { FaFileWaveform } from 'react-icons/fa6';

const iconMapping = {
  20: <PiNotepadFill size={18} color="white" />,
  21: <VscFeedback size={18} color="#fff" />,
  22: <TbClipboardCheck size={18} color="#fff" />,
  23: <MdBubbleChart size={18} color="white" />,
  69: <TbTargetArrow size={18} color="white" />,
  70: <MdClear size={18} color="white" />,
  71: <FaFileWaveform size={18} color="white" />,
};

const ResultsSideBar = ({ setActivePage, activePage, currentStep, setCurrentStep }) => {
  const theme = useTheme();
  const [steps, setSteps] = useState([]);
  const { userData } = useStore();

  const fetchStages = () => {
    const validData = userData?.isSection
      ? userData?.sectionDetails?.sectionStages
          ?.filter((stage) => stage?.name && typeof stage?.orderBy === 'number')
          ?.sort((a, b) => a?.orderBy - b?.orderBy)
      : [];

    const formattedSteps = validData.map((stage, index) => ({
      id: index + 1,
      label: stage?.name,
      icon: iconMapping[stage?.stageTypeId] || <MdOutlineAssessment color="white" />,
      page: stage?.name,
      type: stage,
    }));

    setSteps(formattedSteps);
  };
  useEffect(() => {
    fetchStages();
  }, [activePage, userData]);

  return (
    <Stack direction="row" overflow="scroll" flexWrap="nowrap" spacing={2} alignItems="center" mt={2}>
      {steps.map((step, index) => (
        <Card
          key={index}
          variant="outlined"
          sx={{
            minWidth: 250,
            cursor: 'pointer',
            borderColor: currentStep == index + 1 ? theme.palette.primary.main : 'transparent',
            borderWidth: 2,
            '&:hover': {
              borderColor: theme.palette.primary.main,
            },
          }}
          onClick={() => {
            setCurrentStep(index + 1);
            setActivePage(step.type);
          }}>
          <CardContent
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}>
            <IconButton
              size="medium"
              sx={{
                backgroundImage: theme.palette.background.gradient,
                mb: 3,
              }}>
              {step.icon}
            </IconButton>
            <Typography variant="subtitle1" sx={{ fontWeight: 500, fontSize: 15 }}>
              {step.label}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
};

export default ResultsSideBar;
