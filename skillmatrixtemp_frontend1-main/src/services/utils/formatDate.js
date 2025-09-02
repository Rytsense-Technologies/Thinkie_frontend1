import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

export const formatDate = (dateStr) => {
  // Parse the date string using Day.js
  const date = dayjs(dateStr);

  // Check if the date is valid
  if (!date.isValid()) {
    return '-';
  }

  return date.format('DD-MM-YYYY');
};
