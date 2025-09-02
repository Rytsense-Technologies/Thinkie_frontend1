import { Autocomplete, Box, Button, Card, CardContent, Grid, Stack, TextField, Typography } from '@mui/material';
import React, { useState } from 'react';
import { BiSolidReport } from 'react-icons/bi';
import AssessmentScore from './AssessmentScore';
import AssessmentChart from './AssessmentChart';
import { useTranslation } from 'react-i18next';
import AssessmentReport from './AssessmentReport';

const AssessmentResult = ({ data }) => {
  const { t } = useTranslation();
  const [openReport, setOpenReport] = useState(false);

  const domainOptions = data?.scoreDetails?.map((domain) => ({
    label: domain.domainName,
    value: domain.domainId,
  }));

  const [selectedOption, setSelectedOption] = useState(domainOptions[0]);

  const handleDropdownChange = (event, newValue) => {
    setSelectedOption(newValue);
  };

  const selectedDomain = data?.scoreDetails?.find((domain) => domain.domainId === selectedOption?.value);

  return (
    <>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Typography gutterBottom mt={1} variant="h6">
          {t('assessments.assessmentOverview')}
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
      </Stack>{' '}
      <Grid container direction={'row'} spacing={2}>
        <Grid item xs={12} sm={12} container direction={'row'} spacing={2}>
          <Grid item xs={12} sm={12} md={6}>
            <Card variant="outlined" sx={{ width: '100%', minHeight: 200 }}>
              <CardContent>
                <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
                  <Typography variant="subtitle1" sx={{ fontWeight: '500' }}>
                    {t('assessments.assessmentResult')}
                  </Typography>

                  {/* Dropdown */}
                  <Box>
                    <Autocomplete
                      options={domainOptions}
                      value={selectedOption}
                      onChange={handleDropdownChange}
                      getOptionLabel={(option) => option.label}
                      disableClearable
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={t('assessments.selectDomain')}
                          variant="outlined"
                          InputProps={{
                            ...params.InputProps,
                            sx: { width: 250, height: 28 },
                          }}
                          inputProps={{
                            ...params.inputProps,
                            sx: { padding: '5px 10px' },
                          }}
                        />
                      )}
                    />
                  </Box>
                </Stack>

                <Box mb={3} sx={{ height: { xs: 380, sm: 400, md: 350 }, width: '100%' }}>
                  <AssessmentChart totalScore={selectedDomain?.totalRawScore} score={selectedDomain?.rawScore || 0} />
                </Box>

                <Stack
                  direction={'row'}
                  mt={-5}
                  justifyContent={'center'}
                  alignItems={'center'}
                  sx={{ backgroundColor: 'background.default', borderRadius: 5, py: 1 }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: '500' }}>
                      {t('assessments.totalTime')}
                    </Typography>
                    <Typography variant="subtitle2">{data?.totalTimeTaken ?? '04 HH : 24 MM : 05 SS'}</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={12} md={6}>
            <Card variant="outlined" sx={{ width: '100%', minHeight: 300 }}>
              <CardContent>
                <Box sx={{ width: '100%' }}>
                  <AssessmentScore score={data?.scoreDetails} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Grid>
      <AssessmentReport open={openReport} close={setOpenReport} />
    </>
  );
};

export default AssessmentResult;
