import { Typography, Box, Stack, Card, CardContent, CircularProgress, Grid, Button } from '@mui/material';
import React, { useState } from 'react';
import { BiSolidReport } from 'react-icons/bi';

import { useTranslation } from 'react-i18next';
import AssessmentReport from './AssessmentReport';

const ReviewResult = ({ score }) => {
  const { t } = useTranslation();
  const overallScore = score?.scoreDetails ?? [];
  const [openReport, setOpenReport] = useState(false);

  return (
    <>
      <Box>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Typography gutterBottom m={1} variant="h6">
            {t('assessments.overallScoreCard')}
          </Typography>

          <Button
            size="small"
            variant="contained"
            startIcon={<BiSolidReport />}
            onClick={() => setOpenReport(true)}
            sx={{
              minWidth: 110,
            }}>
            {t('common.scoreReport')}
          </Button>
        </Stack>

        <Grid container spacing={2} direction={'row'}>
          {overallScore?.map((value, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  border: '1px solid lightgray',
                  borderRadius: 5,
                  backgroundColor: 'background.paper',
                }}>
                <CardContent>
                  <Stack direction="column" spacing={2} alignItems="center">
                    <Box position="relative" display="inline-flex" sx={{ padding: 2 }}>
                      <CircularProgress
                        size={100}
                        variant="determinate"
                        sx={{
                          color: 'secondary.main',
                          backgroundColor: 'background.default',
                          borderRadius: '50%',
                        }}
                        value={(value?.score / value?.totalScore) * 100 || 0}
                      />
                      <Box
                        top={0}
                        left={0}
                        bottom={0}
                        right={0}
                        position="absolute"
                        display="flex"
                        alignItems="center"
                        justifyContent="center">
                        <Typography variant="subtitle2">
                          {value?.score ?? 0} / {value?.totalScore ?? 0}
                        </Typography>
                      </Box>
                    </Box>

                    <Typography variant="subtitle2" sx={{ textAlign: 'center', fontWeight: 500 }}>
                      {value?.question}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Typography variant="subtitle1" mt={2}>
          <b> {t('assessments.note')}: </b> &nbsp; {t('report.reviewScore')} {score?.evaluators?.length ?? 0}{' '}
          {t('report.evaluators')} .
        </Typography>
      </Box>
      <AssessmentReport open={openReport} close={setOpenReport} />
    </>
  );
};

export default ReviewResult;
