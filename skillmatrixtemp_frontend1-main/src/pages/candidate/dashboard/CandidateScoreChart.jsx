import React from 'react';
import ReactECharts from 'echarts-for-react';
import { useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';

const CandidateScoreChart = ({ data }) => {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down('sm'));
  const { t } = useTranslation();


  const option = {
    tooltip: {
      trigger: 'item',
    },
    legend: {
      show: !isXs,
      top: 0,
      left: 0,
      orient: 'horizontal',
      // orient: 'vertical',
      textStyle: {
        color: theme.palette.text.primary,
        fontFamily: 'Poppins',
      },
    },
    series: [
      {
        name: t('report.score'),
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '65%'], // Center the gauge vertically and horizontally

        avoidLabelOverlap: true,
        itemStyle: {
          borderWidth: 0,
        },
        label: {
          show: true,
          position: 'outside',
          borderWidth: 0,
          fontFamily: 'Poppins',
          color: theme.palette.text.primary,
        },
        emphasis: {
          label: {
            show: true,
            fontFamily: 'Poppins',
            borderWidth: 0,
          },
        },
        labelLine: {
          show: true,
        },
        data: [...data],
      },
    ],
  };
  return <ReactECharts option={option} style={{ width: '100%', height: '100%' }} />;
};

export default CandidateScoreChart;
