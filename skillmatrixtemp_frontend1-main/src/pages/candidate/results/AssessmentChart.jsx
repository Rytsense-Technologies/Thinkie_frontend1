import React from 'react';
import ReactECharts from 'echarts-for-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/material';

const AssessmentChart = ({ totalScore, score, label }) => {
  const { t } = useTranslation();
  const theme = useTheme(); 
  const option = {
    series: [
      {
        type: 'gauge',
        min: 0, // Minimum value (e.g., Beginner level starts from 0)
        max: totalScore, // Dynamic maximum value based on totalScore
        center: ['50%', '60%'], // Center the gauge vertically and horizontally
        radius: '100%',
        axisLine: {
          lineStyle: {
            width: 100,
            height: 20,
            color: [
              [0.337, '#ff0000'], // Red for "Beginner"
              [0.34, 'white'], // Gap between sections
              [0.657, '#f4ca16'], // Yellow for "Intermediate"
              [0.66, 'white'], // Gap
              [1, '#32cd32'], // Green for "Advanced"
            ],
          },
        },
        startAngle: 180,
        endAngle: 0, 
        pointer: {
          itemStyle: {
            color: theme.palette.text.primary, // Black pointer
          },
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          color: 'white', // White labels
          distance: 0, // Adjust distance for better positioning
          padding: [10, 0, 100, 0], // Center the text
          fontSize: 16,
          fontWeight: 600,
          formatter: function (value) {
            if (value === 0) {
              return t('report.beginner');
            } else if (value === totalScore / 2) {
              return t('report.Intermediate');
            } else if (value == totalScore) {
              return t('report.Advanced');
            }
            return '';
          },
          rich: {
            alignCenter: {
              align: 'center',
            },
          },
        },

        detail: {
          show: true,
          fontSize: 20,
          fontWeight: 'bold',
          color: theme.palette.text.primary,
          offsetCenter: [0, '15%'], // Position the value closer below the needle
          formatter: '{value}', // Display the actual score value
        },
        data: [
          {
            value: score, // Dynamic value based on the score passed as a prop
          },
        ],
      },
    ],
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Render the gauge chart */}
      <div style={{ width: 350, height: 300 }}>
        <ReactECharts option={option} />
      </div>

      {/* Add custom legend */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: -60 }}>
        <div style={{ marginRight: '10px' }}>
          <div
            style={{
              backgroundColor: '#ff0000',
              width: '10px',
              height: '10px',
              display: 'inline-block',
              marginRight: '5px',
            }}></div>
          <span> {t('report.beginner')} : 0 to 198</span>
        </div>
        <div style={{ marginRight: '10px' }}>
          <div
            style={{
              backgroundColor: '#f4ca16',
              width: '10px',
              height: '10px',
              display: 'inline-block',
              marginRight: '5px',
            }}></div>
          <span>{t('report.Intermediate')} : 204 to 396</span>
        </div>
        <div>
          <div
            style={{
              backgroundColor: '#32cd32',
              width: '10px',
              height: '10px',
              display: 'inline-block',
              marginRight: '5px',
            }}></div>
          <span>{t('report.Advanced')} : 402 to 600</span>
        </div>
      </div>
    </div>
  );
};

export default AssessmentChart;
