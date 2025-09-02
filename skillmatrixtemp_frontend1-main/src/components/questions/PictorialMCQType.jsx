import {
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  Grid,
  Typography,
  useTheme,
} from '@mui/material';
import React from 'react';
import { IoBookmark } from 'react-icons/io5';
import { CiCircleList } from 'react-icons/ci';
import { useTranslation } from 'react-i18next';
import { AppUrl } from '../../constants/apiUrlConstants';
import { AppExternalLinks } from '../../constants/linksConstants';

const PictorialMCQType = ({ question, toggleDrawer, handleMarkForReviewToggle, handleAnswerChange }) => {
  const theme = useTheme();
  const { t, i18n } = useTranslation();

  const apiImage = question?.imagePath;
  const questionImage = `${AppExternalLinks.imageBaseUrl}/${apiImage}`;

  return (
    <Box sx={{ minWidth: 600 }}>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'} pb={4}>
        <Stack direction={'row'} alignItems={'center'} sx={{ border: '1px solid lightgray', borderRadius: 25 }}>
          <IconButton sx={{ backgroundColor: `${theme.palette.primary.main} !important`, p: 1, borderRadius: 25 }}>
            <CiCircleList color="#fff" />
          </IconButton>
          <Typography variant="subtitle1" sx={{ pr: 2, pl: 1, fontWeight: '600' }}>
            {t('assessments.questionNo')} : {question?.questionNumber}
          </Typography>
          <Divider orientation="vertical" variant="middle" flexItem />
          <Button variant="text" onClick={toggleDrawer}>
            {t('common.viewAll')}
          </Button>
        </Stack>
        <Button
          variant={question?.mark_for_review ? 'contained' : 'outlined'}
          onClick={() => handleMarkForReviewToggle(question?.questionNumber)}
          startIcon={<IoBookmark />}>
          {t('assessments.markReview')}
        </Button>
      </Stack>
      <Typography variant="subtitle1" pb={1}>
        {question?.typeName}
      </Typography>

      <Stack direction={'row'} spacing={2}>
        <Box sx={{ height: { xs: 100, sm: 200, md: 300 } }}>
          <img src={questionImage} style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
        </Box>
        <Stack direction={'column'} spacing={4}>
          <Typography
            dangerouslySetInnerHTML={{
              __html: i18n.language == 'ms' ? question?.question?.malay : question?.question?.english,
            }}
            variant="h5"
          />
          <FormControl key={question?.questionId} component="fieldset">
            <RadioGroup
              name={String(question?.questionNumber)}
              value={question.answer ?? ''}
              onChange={(e) => {
                handleAnswerChange(e.target.value);
              }}>
              <Grid container spacing={1}>
                {Object.entries(question?.option).map(([key, option]) =>
                  option?.english && option?.malay ? (
                    <Grid item xs={12} sm={6} md={6} key={key}>
                      <FormControlLabel
                        value={key}
                        control={<Radio color="success" />}
                        label={i18n.language == 'ms' ? option?.malay : option?.english}
                        sx={{
                          color: question?.answer == key ? theme.palette.success.main : 'text.secondary',
                          borderWidth: '2px',
                          borderStyle: 'solid',
                          borderColor: question?.answer == key ? theme.palette.success.main : 'text.secondary',
                          maxWidth: 450,
                          width: '100%',
                          m: 0.5,
                          borderRadius: 25,
                        }}
                      />
                    </Grid>
                  ) : null,
                )}
              </Grid>
            </RadioGroup>
          </FormControl>
        </Stack>
      </Stack>
    </Box>
  );
};

export default PictorialMCQType;
