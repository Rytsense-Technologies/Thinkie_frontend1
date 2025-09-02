import { Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';

const CountdownTimer = ({ targetDate = '' }) => {
  const calculateTimeLeft = () => {
    const targetDateObj = dayjs(targetDate);
    const now = dayjs(); // Get the current time as a Day.js object

    const difference = targetDateObj.diff(now); // Difference in milliseconds
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        D: targetDateObj.diff(now, 'day'), // Calculate days
        H: targetDateObj.diff(now, 'hour') % 24, // Calculate hours remaining
        M: targetDateObj.diff(now, 'minute') % 60, // Calculate minutes remaining
        S: targetDateObj.diff(now, 'second') % 60, // Calculate seconds remaining
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = [];

  Object.keys(timeLeft).forEach((interval, index, array) => {
    timerComponents.push(
      <Typography key={timerComponents.length + 1}>
        {`${timeLeft[interval] < 10 ? `0${timeLeft[interval]}` : timeLeft[interval]} ${interval}`}
        {index !== array.length - 1 && ' : '} {/* Add colon between intervals, but not at the end */}
      </Typography>,
    );
  });

  const { t } = useTranslation();
  return (
    <Stack direction={'row'} flexWrap={'nowrap'} spacing={1}>
      {timerComponents.length ? timerComponents : <Typography variant="subtitle2">-</Typography>}
    </Stack>
  );
};

export default CountdownTimer;
