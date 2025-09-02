import { Button, Card, CardContent, Divider, Grid, Stack, Typography, useTheme } from '@mui/material';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { MdOutlineEventNote, MdOutlineTimer } from 'react-icons/md';
import { handleFullscreen } from '../../../hooks/useFullScreenMode';
import { LuClipboardList } from 'react-icons/lu';
import { IoMdLogIn } from 'react-icons/io';

const AssessmentItem = ({ pauseOption, item, setAssessmentTestPage, setSelectedDomain }) => {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <>
      <Grid item xs={12} sm={6} md={6}>
        <Card variant="outlined">
          <CardContent>
            <Stack direction={'row'} alignItems={'center'} justifyContent={'space-between'}>
              <Stack direction={'row'} spacing={1} flexWrap={'nowrap'} overflow={'hidden'} alignItems={'center'}>
                <MdOutlineEventNote color={theme.palette.primary.main} size={25} />
                <Typography variant="subtitle1">{item?.domainName}</Typography>
              </Stack>
              <Button
                size="small"
                disableRipple
                sx={{
                  backgroundColor: `${item?.isCompleted == 1 ? '#D7FFD9' : '#FFD179'} !important`,
                  minWidth: 100,
                }}
                color={item?.isCompleted == 1 ? 'success' : 'error'}
                variant="outlined">
                {item?.isCompleted == 1 ? t('common.completed') : t('common.inProgress')}
              </Button>
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
              {item?.timeDuration > 0 ? (
                <Stack direction={'row'} spacing={1} flexWrap={'nowrap'} overflow={'hidden'} alignItems={'center'}>
                  <MdOutlineTimer color={theme.palette.primary.main} size={20} />
                  <Typography variant="subtitle2">
                    {item?.timeDuration} {t('assessments.mins')}
                  </Typography>
                </Stack>
              ) : (
                '-'
              )}
              <Stack direction={'row'} spacing={1} flexWrap={'nowrap'} overflow={'hidden'} alignItems={'center'}>
                <LuClipboardList color={theme.palette.primary.main} size={20} />
                <Typography variant="subtitle2">
                  {item?.totalQuestion} {t('assessments.questions')}
                </Typography>
              </Stack>
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Button
              disabled={item?.isCompleted == 1 || (pauseOption && item.isCompleted == 0)}
              onClick={() => {
                handleFullscreen();
                setAssessmentTestPage(true);
                setSelectedDomain(item);
              }}
              startIcon={<IoMdLogIn />}
              variant="contained"
              fullWidth
              size="small">
              {item?.isCompleted == 2
                ? t('common.resume')
                : item?.isCompleted == 1
                  ? t('common.completed')
                  : t('common.startNow')}
            </Button>
          </CardContent>
        </Card>
      </Grid>
    </>
  );
};

export default AssessmentItem;
