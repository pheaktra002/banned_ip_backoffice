// utils/format.ts
import dayjs from 'dayjs';

export const formatAge = (dob: number): string => {
  const birthDate = dayjs(dob);
  const now = dayjs();

  const years = now.diff(birthDate, 'year');
  const months = now.diff(birthDate, 'month') % 12;

  if (years === 0) {
    return `${months} month${months !== 1 ? 's' : ''}`;
  }

  return `${years} year${years !== 1 ? 's' : ''} ${months} month${months !== 1 ? 's' : ''}`;
};

export const formattedDob = (dob: number): string =>
  dayjs(dob).format('YYYY-MM-DD');
