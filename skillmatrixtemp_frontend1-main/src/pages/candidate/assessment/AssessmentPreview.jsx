import { Box, Button, Container, Divider, IconButton, Stack, Typography, useTheme } from '@mui/material';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { MdNavigateNext } from 'react-icons/md';

const AssessmentPreview = ({ data, setOpenPreview, setCurrentQuestion }) => {
  const theme = useTheme();

  const getColor = (item) => {
    // Check if any sub-question is unanswered
    const hasUnansweredSubQuestion = item?.subQuestion?.some((subItem) => subItem?.answer === '');

    if (item.mark_for_review) {
      return theme.palette.warning.main; // Color for questions marked for review
    }

    if (hasUnansweredSubQuestion) {
      return theme.palette.error.main; // Color for unanswered sub-questions
    }

    switch (item.status) {
      case 'answered':
        return theme.palette.success.main; // Answered questions
      case 'skipped':
        return theme.palette.error.main; // Skipped questions
      case 'not_attempted':
        return 'lightgray'; // Not attempted questions
      default:
        return 'lightgray'; // Default border color
    }
  };

  const { t, i18n } = useTranslation();

  return (
    <Container sx={{ mt: 5, minHeight: 650 }}>
      <Typography variant="h6" gutterBottom>
        {t('assessments.previewQuestions')}
      </Typography>
      <Divider />
      <Stack direction={'column'} spacing={2} sx={{ maxHeight: '70vh', overflowY: 'scroll', my: 2 }} flexWrap={'nowrap'}>
        {data?.map((item, index) => (
          <Stack
            key={index}
            direction={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            spacing={2}
            sx={{ backgroundColor: 'background.paper', p: 2, borderRadius: 5 }}>
            <Stack
              direction={'row'}
              alignItems={'center'}
              flexWrap={'nowrap'}
              spacing={2}
              sx={{ width: { xs: '100%', sm: '80%' } }}>
              <IconButton
                sx={{
                  border: `1px solid ${getColor(item)}`,
                  backgroundColor: getColor(item),
                  width: 50,
                  height: 50,
                }}>
                <Typography>{item?.questionNumber}</Typography>
              </IconButton>

              <Box>
                {/* Display main question if no sub-questions */}
                {item?.subQuestion?.length === 0 ? (
                  <>
                    <Typography
                      dangerouslySetInnerHTML={{
                        __html: i18n.language === 'ms' ? item?.question?.malay : item?.question?.english,
                      }}
                      variant="h6"
                    />
                    <Typography variant="subtitle2">
                      {t('assessments.yourAnswer')}: {item?.answer || '-'}
                    </Typography>
                  </>
                ) : (
                  // Display each sub-question if sub-questions exist
                  item?.subQuestion.map((subItem, subIndex) => (
                    <Box key={subIndex} sx={{ mt: 1 }}>
                      <Box display={'flex'} alignItems={'center'} gap={1}>
                        <Typography>
                          {item.questionNumber}.{subIndex + 1}
                        </Typography>
                        <Typography
                          dangerouslySetInnerHTML={{
                            __html: i18n.language === 'ms' ? subItem?.question?.malay : subItem?.question?.english,
                          }}
                          variant="h6"
                        />
                      </Box>
                      <Typography variant="subtitle2">
                        {t('assessments.yourAnswer')}: {subItem?.answer || '-'}
                      </Typography>
                    </Box>
                  ))
                )}
              </Box>
            </Stack>
            <Button
              variant="contained"
              endIcon={<MdNavigateNext />}
              onClick={() => {
                setCurrentQuestion(item?.questionNumber);
                setOpenPreview(false);
              }}
              sx={{ minWidth: { xs: '90%', sm: 120 } }}>
              {item?.status == 'answered' ? t('buttons.edit') : t('common.answer')}
            </Button>
          </Stack>
        ))}
      </Stack>
    </Container>
  );
};

export default AssessmentPreview;
