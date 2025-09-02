import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  linearProgressClasses,
  Stack,
  styled,
  Tooltip,
  tooltipClasses,
  Typography,
  useTheme,
} from '@mui/material';
import React, { useState } from 'react';
import { LuCalendarMinus, LuCalendarPlus } from 'react-icons/lu';
import { IoCheckmarkDoneSharp } from 'react-icons/io5';
import { LiaHourglassStartSolid } from 'react-icons/lia';
import { useStore } from '../../../hooks/useContextStore';
import { useTranslation } from 'react-i18next';
import { formatDate } from '../../../services/utils/formatDate';
import CountdownTimer from '../../../components/TimeCount/CountdownTimer';
import { MdSportsScore } from 'react-icons/md';
import { FaPersonRunning } from 'react-icons/fa6';
import dayjs from 'dayjs';

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  width: '100%',
  borderRadius: 5,
  position: 'relative',
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[theme.palette.mode === 'light' ? 200 : 800],
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundImage: theme.palette.background.gradient,
  },
}));

const DotIndicator = styled(Box)(({ theme, position }) => ({
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: theme.palette.primary.main,
  position: 'absolute',
  top: 1,
  left: `calc(${position}% - 7px)`, // Centers the dot at the correct position
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
}));

const RunningIcon = styled(FaPersonRunning)(({ theme, position }) => ({
  color: theme.palette.primary.main,
  position: 'absolute',
  top: -20, // Position above the progress bar
  left: `calc(${position}% - 10px)`, // Centers the icon at the current progress
  fontSize: 20,
}));

const FinishIcon = styled(MdSportsScore)(({ theme }) => ({
  position: 'absolute',
  top: -20, // Position above the progress bar
  left: `calc(${100}% - 10px)`, // Centers the flag icon
  fontSize: 20,
}));

const CustomTooltip = styled(({ className, ...props }) => <Tooltip {...props} classes={{ popper: className }} />)(
  ({ theme }) => ({
    [`&.${tooltipClasses.popper}`]: {
      zIndex: 100,
    },
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: theme.palette.background.paper,
      boxShadow: theme.shadows[1],
    },
    [`& .${tooltipClasses.arrow}`]: {
      color: theme.palette.background.paper,
    },
  }),
);

const Activity = () => {
  const theme = useTheme();
  const { userData } = useStore();
  const { t } = useTranslation();
  const assessmentList = userData?.isAssessment == 1 ? userData?.assessmentDetails?.activityDetails ?? [] : [];
  const totalSteps = assessmentList.length;
  const completedSteps = assessmentList.filter((item) => item?.isCompleted && item?.isCompleted == 1).length;
  const progressValue = (completedSteps / totalSteps) * 100;
  const now = dayjs(); // Get the current time as a Day.js object

  const dots = assessmentList.map((item, index) => ({
    id: index + 1,
    position: ((index + 1) / totalSteps) * 100,
    completed: item.isCompleted === 1,
    sample: item.domainName,
  }));

  const [openTooltip, setOpenTooltip] = useState(0);
  const handleTooltipOpen = (id) => {
    setOpenTooltip(id);
  };

  const handleTooltipClose = () => {
    setOpenTooltip(null); // Close tooltip when clicking away
  };

  return (
    <Card variant="elevation" sx={{ width: '100%', height: '100%' }}>
      <CardContent>
        <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
          {t('dashboard.myActivity')}
        </Typography>

        <Typography mt={1}>
          {t('profile.sector')} : <Chip label={userData?.sectorName} color="primary" variant="filled" size="small" />
        </Typography>

        <Grid container direction={'row'} spacing={2} mt={1}>
          <Grid item xs={12}>
            <Box sx={{ backgroundColor: 'background.default', p: 2, borderRadius: 5 }}>
              <Stack direction={'row'} spacing={2} alignItems={'center'}>
                <IoCheckmarkDoneSharp color={theme.palette.warning.main} size={30} />
                <Stack direction={'column'} flexGrow={1}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                    {t('dashboard.testCompletion')}
                  </Typography>

                  {assessmentList.length > 0 ? (
                    <Box position="relative" sx={{ display: 'block', mt: 3 }}>
                      <BorderLinearProgress variant="determinate" value={progressValue} />

                      {/* Flag at the end */}
                      <FinishIcon />
                      {dots.map((dot) => (
                        <CustomTooltip
                          key={dot.id}
                          title={
                            <>
                              <Box sx={{ p: 1 }}>
                                <Stack direction={'row'} spacing={1} alignItems={'center'}>
                                  <Typography variant="subtitle2" fontWeight={500} fontSize={12}>
                                    {t('dashboard.domain')}:
                                  </Typography>
                                  <Typography
                                    variant="subtitle2"
                                    sx={{
                                      maxWidth: 100,
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                      whiteSpace: 'nowrap',
                                    }}
                                    fontSize={12}>
                                    {dot.sample}
                                  </Typography>
                                </Stack>
                                <Stack direction={'row'} spacing={1} alignItems={'center'}>
                                  <Typography variant="subtitle2" fontWeight={500} fontSize={12}>
                                    {t('assessments.status')}:
                                  </Typography>
                                  <Typography
                                    variant="subtitle2"
                                    fontSize={12}
                                    color={dot.completed ? 'success.main' : 'warning.main'}>
                                    {dot.completed ? t('common.completed') :t('common.inProgress')}
                                  </Typography>
                                </Stack>
                              </Box>
                            </>
                          }
                          arrow
                          open={dot.id === openTooltip}
                          onMouseEnter={() => handleTooltipOpen(dot.id)}
                          onClose={handleTooltipClose}
                          placement="bottom">
                          <DotIndicator
                            position={dot.position}
                            sx={{ backgroundColor: dot.completed ? 'grey.400' : 'grey.400' }}
                          />
                        </CustomTooltip>
                      ))}
                      {completedSteps == totalSteps ? null : <RunningIcon position={progressValue} />}
                    </Box>
                  ) : (
                    <Typography variant="subtitle2">-</Typography>
                  )}
                </Stack>
              </Stack>
            </Box>
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ backgroundColor: 'background.default', p: 2, borderRadius: 5 }}>
              <Stack direction={'row'} spacing={2} alignItems={'center'}>
                <LiaHourglassStartSolid color={theme.palette.primary.main} size={30} />
                <Box sx={{ flex: 1 }}>
                  {now.isBefore(dayjs(userData?.startDate)) ? (
                    <>
                      <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                        {t('dashboard.testActive')}
                      </Typography>
                      <Typography variant="subtitle2" sx={{ fontWeight: 400 }}>
                        {userData?.isAssessment == 1 && userData?.assessmentDetails?.startDate ? (
                          <CountdownTimer targetDate={userData?.assessmentDetails?.startDate} />
                        ) : (
                          '-'
                        )}
                      </Typography>
                    </>
                  ) : (
                    <>
                      <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                        {t('dashboard.testEnd')}
                      </Typography>

                      <Typography variant="subtitle2" sx={{ fontWeight: 400 }}>
                        {userData?.isAssessment == 1 ? (
                          userData?.isAssessmentCompleted == 1 ? (
                            t('dashboard.assessmentCompleted')
                          ) : now.isAfter(dayjs(userData?.assessmentDetails?.endDate).endOf('day')) ? (
                            t('dashboard.assessmentExpired')
                          ) : (
                            <CountdownTimer
                              targetDate={dayjs(userData?.assessmentDetails?.endDate).add(1, 'day').toISOString()}
                            />
                          )
                        ) : (
                          '-'
                        )}
                      </Typography>
                    </>
                  )}
                </Box>
              </Stack>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Box sx={{ backgroundColor: 'background.default', p: 2, borderRadius: 5 }}>
              <Stack direction={'row'} spacing={1} alignItems={'center'}>
                <LuCalendarPlus color={theme.palette.success.main} size={30} />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                    {t('dashboard.startDate')}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 400 }}>
                    {userData?.isAssessment == 1 && userData?.assessmentDetails?.startDate
                      ? formatDate(userData?.assessmentDetails?.startDate)
                      : '-'}
                  </Typography>
                </Box>
              </Stack>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Box sx={{ backgroundColor: 'background.default', p: 2, borderRadius: 5 }}>
              <Stack direction={'row'} spacing={1} alignItems={'center'}>
                <LuCalendarMinus color={theme.palette.error.main} size={30} />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                    {t('dashboard.endDate')}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 400 }}>
                    {userData?.isAssessment == 1 && userData?.assessmentDetails?.endDate
                      ? formatDate(userData?.assessmentDetails?.endDate)
                      : '-'}
                  </Typography>
                </Box>
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default Activity;
