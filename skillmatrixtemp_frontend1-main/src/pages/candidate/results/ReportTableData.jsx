import React, { useEffect, useState } from 'react';
import { Button, Box, TableCell, Typography, TableRow, TextField, Tooltip, IconButton, useTheme } from '@mui/material';
import { NumericFormat } from 'react-number-format';
import AddReportComment from './AddReportComment';
import { useTranslation } from 'react-i18next';
import { IoIosInformationCircleOutline } from 'react-icons/io';
const ReportTableData = ({ index, detail, reportDetails, setReportDetails, dropdownValue }) => {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const [openDialog, setOpenDialog] = useState(false);
  const [currentComment, setCurrentComment] = useState('');
  const [commentIndex, setCommentIndex] = useState(null); // To track which row's comment is being

  const [overAllValue, setOverAllValue] = useState(0);

  const start = detail?.createAt ? new Date(detail.createAt) : null;

  var timeGap = 0;
  const today = new Date();

  if (start) {
    // Calculate the difference in milliseconds
    const diff = today - start;

    // Convert the difference to days
    const diffInDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    timeGap = diffInDays;
  } else {
  }

  useEffect(() => {
    let initialValue;
    switch (dropdownValue) {
      case 'Value1':
        initialValue = detail?.month6Income || 0;
        break;
      case 'Value2':
        initialValue = detail?.month12Income || 0;
        break;
      case 'Value3':
        initialValue = detail?.month18Income || 0;
        break;
      case 'Value4':
        initialValue = detail?.month24Income || 0;
        break;
      default:
        initialValue = 0;
        return;
    }
    const finalValue =
      detail?.kickOffAmount && initialValue
        ? (((initialValue - detail?.kickOffAmount) / detail?.kickOffAmount) * 100).toFixed(2)
        : 0;
    setOverAllValue(finalValue);
  }, [detail, dropdownValue]);

  const handleOpenDialog = (index) => {
    const currentField = reportDetails[index];

    const existingComment = currentField.command || '';
    const hasZeroField =
      currentField.kickOffAmountIsEdited == '1' ||
      currentField.month6IncomeIsEdited == '1' ||
      currentField.month12IncomeIsEdited == '1' ||
      currentField.month18IncomeIsEdited == '1';

    if (hasZeroField) {
      setCommentIndex(index);
      setCurrentComment(existingComment);
      setOpenDialog(true);
    }
  };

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

  const calculatePerf = (detail) => {
    const { kickOffAmount, month6Income, month12Income, month18Income, month24Income } = detail;

    return {
      month1To6Performance:
        kickOffAmount && month6Income
          ? (((month6Income - kickOffAmount) / kickOffAmount) * 100).toFixed(2) // Round to 2 decimal places
          : 0,
      month6To12Performance:
        month6Income && month12Income ? (((month12Income - month6Income) / month6Income) * 100).toFixed(2) : 0,

      month12To18Performance:
        month12Income && month18Income ? (((month18Income - month12Income) / month12Income) * 100).toFixed(2) : 0,

      month18To24Performance:
        month18Income && month24Income ? (((month24Income - month18Income) / month18Income) * 100).toFixed(2) : 0,
    };
  };
  const handleInputChange = (index, fieldKey, value) => {
    const updatedDetails = [...reportDetails];

    updatedDetails[index] = {
      ...updatedDetails[index],
      [fieldKey]: value,
    };

    // Recalculate performance for the updated detail
    const updatedPerformance = calculatePerf(updatedDetails[index]);

    // Merge the calculated performance into the detail object
    updatedDetails[index] = {
      ...updatedDetails[index],
      ...updatedPerformance,
    };

    // Update the state with the new details
    setReportDetails(updatedDetails);
  };
  const commonSx = {
    '& .MuiOutlinedInput-notchedOutline': {
      border: 'none',
      fontSize: '12',
    },
    padding: '1',
    backgroundColor: theme.palette.paper,
    borderRadius: '1',
    width: '100px',
    height: '40px',
    textAlign: 'center',
    boxShadow: 'none',
  };

  const descriptions = {
    Revenue: {
      en: 'Input the total amount of money your business has generated from sales of products or services for each 6-month period.',
      ms: 'Masukkan jumlah wang yang diperoleh perniagaan anda daripada penjualan produk atau perkhidmatan untuk setiap tempoh 6 bulan.',
    },
    Expenses: {
      en: 'Record the total costs incurred by your business, including both direct costs (e.g., raw materials, labor) and indirect costs (e.g., administrative expenses, utilities) for each period. Please consult your accountant if you need more detailed breakdowns.',
      ms: 'Catatkan jumlah kos yang ditanggung oleh perniagaan anda, termasuk kos langsung (cth: bahan mentah, buruh) dan kos tidak langsung (cth: perbelanjaan pentadbiran, utiliti) untuk setiap tempoh. Sila rujuk akauntan anda jika anda memerlukan perincian yang lebih terperinci.',
    },
    'P&L (Operating Margin)': {
      en: 'Enter the net profit or loss for your business, calculated as revenue minus expenses, for each 6-month period. Please consult your accountant if you need more details.',
      ms: 'Masukkan keuntungan atau kerugian bersih untuk perniagaan anda, yang dikira sebagai pendapatan tolak perbelanjaan, untuk setiap tempoh 6 bulan. Sila rujuk akauntan anda jika anda memerlukan maklumat lanjut.',
    },
    Headcount: {
      en: 'Record the total number of employees or staff members working for your business during each 6-month period.',
      ms: 'Catatkan jumlah pekerja atau kakitangan yang bekerja untuk perniagaan anda dalam setiap tempoh 6 bulan.',
    },
  };

  return (
    <>
      <TableRow key={detail.name}>
        <TableCell align="center" sx={{ display: 'flex' }}>
          <Typography>
            {detail?.name}
            <Tooltip
              title={
                i18n.language == 'ms'
                  ? descriptions[detail?.name]?.ms
                  : descriptions[detail?.name]?.en || 'No additional information'
              }>
              <IconButton>
                <IoIosInformationCircleOutline />{' '}
              </IconButton>
            </Tooltip>
          </Typography>
        </TableCell>
        <TableCell key="kickOffAmount" align="center">
          <NumericFormat
            value={detail?.kickOffAmount}
            thousandSeparator
            onValueChange={(values) => handleInputChange(index, 'kickOffAmount', values.floatValue)}
            customInput={TextField}
            decimalScale={2}
            allowNegative={true}
            InputProps={{
              disabled: detail?.kickOffAmountIsEdited != 1,

              sx: commonSx,
            }}
          />
        </TableCell>
        {/* 2 */}

        <TableCell key="month6Income" align="center">
          <NumericFormat
            value={detail?.month6Income}
            thousandSeparator
            onValueChange={(values) => handleInputChange(index, 'month6Income', values.floatValue)}
            customInput={TextField}
            decimalScale={2}
            allowNegative={true}
            InputProps={{
              disabled: detail?.month6IncomeIsEdited != '1',
              sx: commonSx,
            }}
          />
        </TableCell>

        <TableCell key="month12Income" align="center">
          <NumericFormat
            value={detail?.month12Income}
            thousandSeparator
            onValueChange={(values) => handleInputChange(index, 'month12Income', values.floatValue)}
            customInput={TextField}
            decimalScale={2}
            allowNegative={true}
            InputProps={{
              disabled: detail.month12IncomeIsEdited != '1',

              sx: commonSx,
            }}
          />
        </TableCell>

        {/* 3 */}
        <TableCell key="month18Income" align="center">
          <NumericFormat
            value={detail?.month18Income}
            thousandSeparator
            onValueChange={(values) => handleInputChange(index, 'month18Income', values.floatValue)}
            customInput={TextField}
            decimalScale={2}
            allowNegative={true}
            InputProps={{
              disabled: detail.month18IncomeIsEdited != '1',

              sx: commonSx,
            }}
          />
        </TableCell>

        {/* 4 */}
        <TableCell key="month24Income" align="center">
          <NumericFormat
            value={detail?.month24Income}
            thousandSeparator
            onValueChange={(values) => handleInputChange(index, 'month24Income', values.floatValue)}
            customInput={TextField}
            decimalScale={2}
            allowNegative={true}
            InputProps={{
              disabled: detail.month24IncomeIsEdited != '1',
              sx: commonSx,
            }}
          />
        </TableCell>

        {/* Display performance values */}
        <TableCell align="center">
          <Box
            sx={{
              backgroundColor: detail?.month1To6Performance >= 0 ? '#D7FFD9' : '#FFBCBF',
              border: detail?.month1To6Performance >= 0 ? '1px solid #00B33D' : ' 1px solid #FC0000',
              borderRadius: 2,
              width: 80,
              height: 40,
              justifyContent: 'center',
              alignItems: 'center',
              display: 'flex',
              color: '#000',
            }}>
            {detail?.month1To6Performance ? detail?.month1To6Performance : '0'}%
          </Box>
        </TableCell>
        <TableCell align="center">
          <Box
            sx={{
              backgroundColor: detail?.month6To12Performance >= 0 ? '#D7FFD9' : '#FFBCBF',
              border: detail?.month6To12Performance >= 0 ? '1px solid #00B33D' : ' 1px solid #FC0000',
              borderRadius: 2,
              width: 80,
              height: 40,
              justifyContent: 'center',
              alignItems: 'center',
              display: 'flex',
              color: '#000',
            }}>
            {detail?.month6To12Performance ? detail?.month6To12Performance : '0'}%
          </Box>
        </TableCell>
        <TableCell align="center">
          <Box
            sx={{
              backgroundColor: detail?.month12To18Performance >= 0 ? '#D7FFD9' : '#FFBCBF',
              border: detail?.month12To18Performance >= 0 ? '1px solid #00B33D' : ' 1px solid #FC0000',
              borderRadius: 2,
              width: 80,
              height: 40,
              justifyContent: 'center',
              alignItems: 'center',
              display: 'flex',
              color: '#000',
            }}>
            {detail?.month12To18Performance ? detail?.month12To18Performance : '0'}%
          </Box>
        </TableCell>
        <TableCell align="center">
          <Box
            sx={{
              backgroundColor: detail?.month18To24Performance >= 0 ? '#D7FFD9' : '#FFBCBF',
              border: detail?.month18To24Performance >= 0 ? '1px solid #00B33D' : ' 1px solid #FC0000',
              borderRadius: 2,
              width: 80,
              height: 40,
              justifyContent: 'center',
              alignItems: 'center',
              display: 'flex',
              color: '#000',
            }}>
            {detail?.month18To24Performance ? detail?.month18To24Performance : '0'}%
          </Box>
        </TableCell>
        <TableCell align="center">
          <Box
            sx={{
              backgroundColor: overAllValue >= 0 ? '#D7FFD9' : '#FFBCBF',
              border: overAllValue >= 0 ? '1px solid #00B33D' : ' 1px solid #FC0000',
              borderRadius: 2,
              width: 80,
              height: 40,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color: '#000',
            }}>
            {overAllValue ?? 0}%
          </Box>
        </TableCell>
        <TableCell align="center">
          <Button
            variant="contained"
            disabled={detail?.kickOffAmountIsEdited == '0' && detail?.month6IncomeIsEdited == '0'}
            onClick={() => handleOpenDialog(index)}>
            {t('report.comment')}
          </Button>{' '}
        </TableCell>
      </TableRow>

      <AddReportComment
        open={openDialog}
        onClose={handleCloseDialog}
        currentComment={currentComment}
        setCurrentComment={setCurrentComment}
        handleCommentSubmit={handleCommentSubmit}
      />
    </>
  );
};

export default ReportTableData;
