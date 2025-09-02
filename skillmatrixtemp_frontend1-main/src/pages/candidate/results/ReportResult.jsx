import React, { useEffect, useState } from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, MenuItem, Select } from '@mui/material';
import { postData } from '../../../services/api/apiService';
import { AppUrl } from '../../../constants/apiUrlConstants';
import { useAlert } from '../../../hooks/useContextStore';
import { useTranslation } from 'react-i18next';
import AddReportComment from './AddReportComment';
import SubmitReportConfirmation from './SubmitReportConfirmation';
import ReportTableData from './ReportTableData';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { HiOutlineDownload } from 'react-icons/hi';
import { getAccessToken } from '../../../hooks/useLocalStorage';
import axios from 'axios';

const ReportResult = ({ data }) => {
  const { t, i18n } = useTranslation();
  const { showAlert, showPopup } = useAlert();
  const [openDialog, setOpenDialog] = useState(false);
  const [currentComment, setCurrentComment] = useState('');
  const [commentIndex, setCommentIndex] = useState(null); // To track which row's comment is being
  const [confirmOpen, setConfirmOpen] = useState(false);
  const queryClient = useQueryClient();
  const [isAnyEdited, setIsAnyEdited] = useState(false);
  const [isDataEntered,setIsDataEntered]=useState(false)

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setCurrentComment('');
    setCommentIndex(null);
  };

  const handleCommentSubmit = () => {
    if (commentIndex !== null) {
      const updatedDetails = [...reportDetails];
      updatedDetails[commentIndex].command = currentComment; // Store the comment
      setReportDetails(updatedDetails);
    }
    handleCloseDialog();
  };

  const [reportDetails, setReportDetails] = useState([]);

  const [dropdownValue, setDropdownValue] = useState('Value1');

  useEffect(() => {
    const repoData = data?.biAnnualReportData;

    if (repoData) {
      const formData = repoData.map((item) => ({
        reportType: item.reportType || 0,
        name: item?.name || '',
        sectionId: data?.sectionId || 0,
        sectionStageId: data?.sectionStageId || 0,
        command: item?.command,
        kickOffAmount: item?.kickOffAmount,
        kickOffAmountIsEdited: item?.kickOffAmountIsEdited,
        month1To6Performance: item?.month1To6Performance,
        month6Income: item?.month6Income,
        month6IncomeIsEdited: item?.month6IncomeIsEdited,
        month6To12Performance: item?.month6To12Performance,
        month12Income: item?.month12Income,
        month12IncomeIsEdited: item?.month12IncomeIsEdited,
        month12To18Performance: item?.month12To18Performance,
        month18Income: item?.month18Income,
        month18IncomeIsEdited: item?.month18IncomeIsEdited,
        month18To24Performance: item?.month18To24Performance,
        month24Income: item?.month24Income,
        month24IncomeIsEdited: item?.month24IncomeIsEdited,
        createAt: item?.createAt,
      }));

      setReportDetails(formData);
    }
  }, [isDataEntered]);

  const handleDropdownChange = (event) => {
    setDropdownValue(event.target.value);
  };

  const handleSubmitReportApi = async () => {
    const formattedData = {
      request: reportDetails.map((item) => ({
        reportType: item?.reportType || 0,
        sectionId: data?.sectionId || 0,
        sectionStageId: data?.sectionStageId || 0,
        command: item.command,
        kickOffAmount: String(item.kickOffAmount),
        month6Income: String(item.month6Income),
        month1To6Performance: String(item.month1To6Performance),
      })),
    };

    const url = `${AppUrl.postReportData}`;
    try {
      const res = await postData(url, formattedData);
      setConfirmOpen(false);
      if (res?.status == '1') {
        queryClient.invalidateQueries({ queryKey: ['Insight'] });
        showPopup({
          title: t(`common.success`),
          status: 'success',
          message: res?.message,
        }).finally(() => {
          // window.location.reload(true);
          setIsDataEntered(true)
        });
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

  const submitReportMutation = useMutation({
    mutationFn: handleSubmitReportApi,
  });

  const handleConfirmSubmit = () => {
    let isValid = true;
    let errorMessage = '';

    for (let i = 0; i < reportDetails.length; i++) {
      const { kickOffAmountIsEdited, month6IncomeIsEdited, kickOffAmount, month6Income } = reportDetails[i];

      if (kickOffAmountIsEdited == '1' && !kickOffAmount) {
        isValid = false;
        errorMessage = t('report.KickoffAmountError');
        break;
      }

      if (month6IncomeIsEdited == '1' && !month6Income) {
        isValid = false;
        errorMessage = t('report.month6IncomeError');
        break;
      }
    }

    if (!isValid) {
      showAlert({
        message: errorMessage,
        status: 'error',
      });
      return;
    }
    if (isValid) {
      setConfirmOpen(true);
    }
  };

  const DownloadReportApi = async () => {
    const cacheBuster = new Date().getTime();
    const config = {
      headers: {
        [AppUrl.apiTokenHeaders]: getAccessToken(),
        'Accept-Language': i18n.language,
      },
      responseType: 'blob',
    };
    const url = `${AppUrl.baseUrl}${AppUrl.ReportDownload}?cacheBuster=${cacheBuster}`;
    try {
      const response = await axios.get(url, config);

      if (response?.status != 200) {
        showAlert({
          message: t('apiMessages.unknownError'),
          status: 'error',
        });
      } else {
        const contentDisposition = response.headers['content-disposition'];
        let fileName = 'Report.pdf';
        if (contentDisposition) {
          const fileNameMatch = contentDisposition.match(/filename="?(.*)"?/);
          if (fileNameMatch && fileNameMatch[1]) {
            fileName = fileNameMatch[1];
          }
        }
        // Create a Blob with the PDF type
        const blob = new Blob([response.data], { type: 'application/pdf' });
        const fileUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = fileUrl;
        link.setAttribute('download', fileName);
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
        return fileUrl;
      }
    } catch (error) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
    }
  };

  const { refetch, isFetching } = useQuery({
    queryKey: ['getBiAnnualReport'],
    queryFn: DownloadReportApi,
    enabled: false,
  });

  useEffect(() => {
    const anyEdited = data?.biAnnualReportData?.some(
      (item) => item.kickOffAmountIsEdited == '1' || item.month6IncomeIsEdited == '1',
    );

    setIsAnyEdited(anyEdited);
  }, [data?.biAnnualReportData]);

  return (
    <>
      <Stack direction="row" mb={1} justifyContent="end" alignItems="center" spacing={2}>
        <Button
          startIcon={<HiOutlineDownload />}
          onClick={() => refetch()}
          disabled={isFetching || isAnyEdited}
          variant="contained">
          {isFetching ? t('report.downloading') : t('report.downloadReport')}
        </Button>
      </Stack>

      <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ bgcolor: '#3F51B5' }} colSpan={12} align="center">
                <Typography variant="h6" component="div" sx={{ color: 'white', fontWeight: 'bold' }}>
                  {t('report.reportTitle')}
                </Typography>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell align="center">{t('report.item')}</TableCell>
              <TableCell align="center" colSpan={5}>
                {t('report.figureinput')}
              </TableCell>
              <TableCell align="center" colSpan={4}>
                {t('report.performance')}
              </TableCell>
              <TableCell>{t('report.toDate')}</TableCell>
              <TableCell>{t('report.comments')}</TableCell>
            </TableRow>
            <TableRow sx={{ bgcolor: 'warning.dark', fontWeight: 'bold' }}>
              <TableCell></TableCell>
              {/* Figures Input Subcolumns */}
              <TableCell align="center">
                <Typography color={'#fff'}>Kick-Off </Typography>
              </TableCell>
              <TableCell align="center">
                <Typography color={'#fff'}>M6 </Typography>
              </TableCell>

              <TableCell align="center">
                <Typography color={'#fff'}>M12</Typography>
              </TableCell>
              <TableCell align="center">
                <Typography color={'#fff'}> M18</Typography>
              </TableCell>

              <TableCell align="center">
                <Typography color={'#fff'}> M24</Typography>
              </TableCell>
              {/* Performance Every 6 Months Subcolumns */}
              <TableCell align="center">
                <Typography color={'#fff'}> M 1-6</Typography>
              </TableCell>
              <TableCell align="center">
                <Typography color={'#fff'}> M 6-12 </Typography>
              </TableCell>
              <TableCell align="center">
                <Typography color={'#fff'}>M 12-18 </Typography>
              </TableCell>
              <TableCell align="center">
                <Typography color={'#fff'}> M 18-24</Typography>
              </TableCell>
              {/* To-Date Column with Dropdown */}
              <TableCell align="center">
                <Select size="small" value={dropdownValue} onChange={handleDropdownChange} displayEmpty>
                  <MenuItem value="Value1">M1-6</MenuItem>
                  <MenuItem value="Value2" disabled>
                    M1-12
                  </MenuItem>
                  <MenuItem value="Value3" disabled>
                    M1-18
                  </MenuItem>
                  <MenuItem value="Value4" disabled>
                    M1-24
                  </MenuItem>
                </Select>
              </TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* Add table rows as needed */}

            {/* <ReportTableData /> */}

            {reportDetails?.map((detail, index) => (
              <ReportTableData
                key={index}
                index={index}
                detail={detail}
                reportDetails={reportDetails}
                setReportDetails={setReportDetails}
                dropdownValue={dropdownValue}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box mt={2} display={'flex'} justifyContent={'center'}>
        <Button disabled={!isAnyEdited} variant="contained" onClick={handleConfirmSubmit}>
          {t('common.submit')}
        </Button>
      </Box>

      {/* dialog for comments */}

      <AddReportComment
        open={openDialog}
        onClose={handleCloseDialog}
        currentComment={currentComment}
        setCurrentComment={setCurrentComment}
        handleCommentSubmit={handleCommentSubmit}
      />

      {/*submit confirmation */}
      <SubmitReportConfirmation
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        isLoading={submitReportMutation.isPending}
        handleConfirmSubmit={() => submitReportMutation.mutate()}
      />
    </>
  );
};

export default ReportResult;
