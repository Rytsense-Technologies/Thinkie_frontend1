import React from 'react';
import { Box, Typography, LinearProgress, IconButton, Stack, linearProgressClasses } from '@mui/material';
import { styled } from '@mui/system';
import Divider from '@mui/material/Divider';
import { BiSolidCategory } from 'react-icons/bi';
import { useTranslation } from 'react-i18next';

const ScrollContainer = styled(Box)({
  borderRadius: 5,
  backgroundColor: 'background.paper',
  display: 'flex',
  padding: 10,
  flexDirection: 'column',
  gap: 10,
  overflowY: 'auto',
  maxHeight: 400,
});

const CategoryBox = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: 15,
  height: 100,
  padding: 8,
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'scale(1.01)',
  },
  cursor: 'pointer',
});

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[500],
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    background: theme.palette.background.gradient,
  },
}));

const AssessmentScore = ({ score }) => {
  const { t } = useTranslation();

  const scoreData =
    score?.map((item) => {
      return {
        name: item?.domainName,
        score: item?.percentage ?? 0,
        image: <BiSolidCategory />,
      };
    }) ?? [];

  return (
    <Box>
      <Typography variant="subtitle1" sx={{ fontWeight: '500', fontSize: 16 }}>
        {t('assessments.categoryScore')}
      </Typography>
      <ScrollContainer>
        {scoreData.map((category, index) => (
          <React.Fragment key={index}>
            <CategoryBox>
              <Stack direction={'row'} alignItems={'center'} justifyContent={'space-between'}>
                <Stack direction={'row'} alignItems={'center'} justifyContent={'center'} gap={1}>
                  <IconButton size="small"> {category?.image}</IconButton>
                  <Box sx={{ maxWidth: 250 }}>
                    <Typography variant="subtitle2">{category?.name ?? '-'}</Typography>
                  </Box>
                </Stack>
                <Typography variant="subtitle2">{category?.score}%</Typography>
              </Stack>
              <Box>
                <BorderLinearProgress variant="determinate" value={category?.score ?? 0} />
              </Box>
            </CategoryBox>
            <Divider />
          </React.Fragment>
        ))}
      </ScrollContainer>
    </Box>
  );
};

export default AssessmentScore;
