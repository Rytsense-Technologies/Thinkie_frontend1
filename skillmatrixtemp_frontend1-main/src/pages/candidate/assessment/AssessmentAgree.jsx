import React, { useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { IoClose } from 'react-icons/io5';
import { MdOutlineStickyNote2, MdOutlineTimer } from 'react-icons/md';
import { handleFullscreen } from '../../../hooks/useFullScreenMode';
import { useTranslation } from 'react-i18next';
import { postData } from '../../../services/api/apiService';
import { AppUrl } from '../../../constants/apiUrlConstants';
import { useAlert, useStore } from '../../../hooks/useContextStore';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import LanguageSelector from '../../../lang/LanguageSelector';

const AssessmentAgree = () => {
  const [checked, setChecked] = useState(true);
  const [notesModel, setNotesModel] = useState(false);
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();
  const { userData } = useStore();
  // const handleChangeCheckBox = (event) => {
  //   setChecked(event.target.checked);
  // };

  const handleChangeAgree = async () => {
    try {
      const res = await postData(AppUrl.updateAssessmentAgree);
      if (res?.status == 1) {
        queryClient.invalidateQueries({ queryKey: ['Insight'] });
      } else {
        showAlert({
          message: res?.message,
          status: 'error',
        });
      }
    } catch (err) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
    }
  };

  const updateAgreeMutation = useMutation({
    mutationFn: handleChangeAgree,
  });

  const handleSubmit = () => {
    if (checked) {
      handleFullscreen();
      updateAgreeMutation.mutate();
    }
  };
  const { t } = useTranslation();
  return (
    <>
      <Container>
        <Typography variant="h6" sx={{ textAlign: 'center' }}>
          {t('assessments.assessmentDetails')}
        </Typography>
        <Typography variant="subtitle1" sx={{ textAlign: 'center' }}>
          {userData?.assessmentDetails?.name}
        </Typography>
        <Stack direction={'row'} justifyContent={'end'}>
          <Button startIcon={<MdOutlineStickyNote2 />} disableRipple variant="text" onClick={() => setNotesModel(true)}>
            {t('assessments.viewNotes')}
          </Button>
        </Stack>
        <Grid container direction={'row'} spacing={2}>
          <Grid item xs={12}>
            <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
              Before you begin
            </Typography>
            <Stack direction={'column'} spacing={1} p={2}>
              <Typography component={'li'} variant="subtitle2">
                Please complete this assessment in <b>one continuous browser session.</b>You cannot pause, restart or re-take
                it once you start the assessment.
              </Typography>
              <Typography component={'li'} variant="subtitle2">
                <b>Do not navigate away </b>from the test browser or open new tabs. These actions may lead to{' '}
                <b>disqualification.</b>
              </Typography>
              <Typography component={'li'} variant="subtitle2">
                Once a section is submitted, you <b>cannot revisit and edit your responses.</b>
              </Typography>
              <Typography component={'li'} variant="subtitle2">
                You can use the <b>Next</b> and <b>Previous</b> buttons or the keyboard shortcuts{' '}
                <b>(Enter, Space, ArrowRight for Next, ArrowLeft for Previous)</b> to navigate.
              </Typography>
              <Typography component={'li'} variant="subtitle2">
                Alternatively, use the question numbers provided to navigate quickly.
              </Typography>
              <Typography component={'li'} variant="subtitle2">
                You can also <b>Mark</b> questions to visit them later.
              </Typography>
            </Stack>

            <Stack>
              <Typography pb={1} gutterBottom>
                {t('common.selectLanguage')}
              </Typography>
              <LanguageSelector />
            </Stack>

        

            <Stack direction={'row'} justifyContent={'end'} m={2} mb={5}>
              <Button
                startIcon={<MdOutlineTimer />}
                variant="contained"
                onClick={handleSubmit}
                disabled={!checked || updateAgreeMutation.isPending}
                sx={{ minWidth: 150 }}>
                {updateAgreeMutation.isPending ? t('common.pleaseWait') : t('dashboard.startAssessment')}
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {/* assessment notes  */}
      <Dialog open={notesModel} fullWidth maxWidth="sm">
        <DialogTitle>
          <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
            <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
              {t('assessments.note')} :
            </Typography>
            <IconButton color="primary" size="small" onClick={() => setNotesModel(false)}>
              <IoClose size={20} />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Typography variant="subtitle1" sx={{ textAlign: 'justify' }}>
            {t('assessments.noteDescription1')}
          </Typography>

          <Typography variant="subtitle1">{t('assessments.noteDescription2')}</Typography>
          <Box ml={{ xs: 2, sm: 2, md: 4 }} sx={{ mt: 2 }}>
            <Typography variant="subtitle1" mt={1} component={'li'}>
              {t('assessments.noteDescription3')}
            </Typography>
            <Typography variant="subtitle1" mt={1} component={'li'}>
              {t('assessments.noteDescription4')}
            </Typography>
            <Typography variant="subtitle1" mt={1} component={'li'}>
              {t('assessments.noteDescription5')}
            </Typography>
          </Box>

          <Typography variant="subtitle1" sx={{ textAlign: 'end', mt: 2 }}>
            {t('assessments.allTheBest')}
          </Typography>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AssessmentAgree;
