import {
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import React from 'react';
import { IoBookmark } from 'react-icons/io5';
import { CiCircleList } from 'react-icons/ci';
import { useTranslation } from 'react-i18next';
const OpenEndedType = ({ question, toggleDrawer, handleMarkForReviewToggle, handleAnswerChange }) => {
  const theme = useTheme();
  const { t, i18n } = useTranslation();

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

      <Typography variant="h6">Description</Typography>
      <Typography
        dangerouslySetInnerHTML={{
          __html: i18n.language == 'ms' ? question?.question?.malay : question?.question?.english,
        }}
        variant="subtitle1"
      />
      <Typography mt={2} variant="h6">
        Questions
      </Typography>
      <Stack direction={'column'} spacing={2}>
        {question?.subQuestion?.map((item, index) => {
          return (
            <React.Fragment key={item?.questionId}>
              <Typography
                dangerouslySetInnerHTML={{
                  __html:
                    i18n.language == 'ms'
                      ? `${index + 1}. ${item?.question?.malay}`
                      : `${index + 1}. ${item?.question?.english}`,
                }}
                variant="subtitle1"
              />
              {item?.questionType == 1 ? (
                <FormControl component="fieldset">
                  <RadioGroup
                    name={String(question?.questionNumber)}
                    value={item?.answer || ''} // Ensuring the answer state is managed correctly
                    onChange={(e) => handleAnswerChange(e.target.value, item?.questionId)}>
                    <Grid container spacing={1}>
                      {Object.entries(item?.option).map(([key, option]) =>
                        option?.english && option?.malay ? (
                          <Grid item xs={12} sm={6} md={6} key={key}>
                            <FormControlLabel
                              value={key}
                              control={<Radio color="success" />}
                              label={i18n.language == 'ms' ? option?.malay : option?.english}
                              sx={{
                                color: item?.answer === key ? theme.palette.success.main : 'text.secondary',
                                borderWidth: '2px',
                                borderStyle: 'solid',
                                borderColor: item?.answer === key ? theme.palette.success.main : 'text.secondary',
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
              ) : item?.questionType == 2 ? (
                <TextField
                  multiline
                  minRows={4}
                  fullWidth
                  placeholder="..."
                  maxRows={4}
                  value={item?.answer || ''}
                  onChange={(e) => {
                    if (e.target.value.length <= 500) {
                      handleAnswerChange(e.target.value, item?.questionId);
                    }
                  }}
                  inputProps={{ maxLength: 500 }}
                />
              ) : null}
            </React.Fragment>
          );
        })}
      </Stack>
    </Box>
  );
};

export default OpenEndedType;
