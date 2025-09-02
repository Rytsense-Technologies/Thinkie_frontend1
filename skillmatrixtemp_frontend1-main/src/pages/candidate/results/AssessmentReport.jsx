import React, { useEffect } from 'react';
import { getAccessToken } from '../../../hooks/useLocalStorage';
import { AppUrl } from '../../../constants/apiUrlConstants';
import axios from 'axios';
import { useAlert } from '../../../hooks/useContextStore';
import { useQuery } from '@tanstack/react-query';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography, Stack } from '@mui/material';
import DataLoading from '../../../components/Api/DataLoading';
import { useTranslation } from 'react-i18next';

const AssessmentReport = ({ open, close }) => {
  const { showAlert } = useAlert();
  const { t, i18n } = useTranslation();

  const getReport = async () => {
    const cacheBuster = new Date().getTime();
    const config = {
      headers: {
        'X-Entrepreneur-Key': getAccessToken(),
        'Accept-Language': i18n.language,
      },
      responseType: 'blob',
    };
    const url = `${AppUrl.baseUrl}${AppUrl.assessmentReport}?cacheBuster=${cacheBuster}`;

    try {
      const response = await axios.get(url, config);

      if (response?.status == -1) {
        return '';
      } else {
        const contentDisposition = response.headers['content-disposition'];
        let fileName = `Assessment_Report.pdf`;
        if (contentDisposition) {
          const fileNameMatch = contentDisposition.match(/filename\*=utf-8''(.+)/);
          if (fileNameMatch) {
            fileName = decodeURIComponent(fileNameMatch);
          }
        }

        const blob = new Blob([response.data], { type: 'application/pdf' });
        const fileUrl = URL.createObjectURL(blob);

        return { preview: fileUrl, download: fileName };
      }
    } catch (error) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
      close();
    }
  };

  const { data, isFetching, refetch } = useQuery({
    queryKey: ['getAssessmentReport'],
    queryFn: getReport,
    enabled: false,
  });

  const handleDownload = () => {
    if (data) {
      const link = document.createElement('a');
      link.href = data?.preview;
      link.setAttribute('download', data?.download);
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  useEffect(() => {
    if (open) {
      refetch();
    }
  }, [open]);
  return (
    <Dialog open={open} fullWidth maxWidth={'md'}>
      <DialogTitle>
        <Typography>{t('common.assessmentReport')}</Typography>
      </DialogTitle>
      <DialogContent>
        {isFetching ? (
          <Stack direction={'row'} justifyContent={'center'} alignItems={'center'} height={450}>
            <DataLoading />
          </Stack>
        ) : (
          <embed src={data?.preview} style={{ objectFit: 'contain' }} width="100%" height={450} type="application/pdf" />
        )}
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'space-between' }}>
        <Button variant="outlined" onClick={() => close(false)}>
          {t('buttons.close')}
        </Button>
        <div>
          <Button variant="contained" onClick={handleDownload} disabled={isFetching}>
            {t('common.download')}
          </Button>
        </div>
      </DialogActions>
    </Dialog>
  );
};

export default AssessmentReport;
