import dayjs from 'dayjs';
import { format, getTime, formatDistanceToNow } from 'date-fns';

// ----------------------------------------------------------------------

type InputValue = Date | string | number | null | undefined;

export function fDate(date: InputValue, newFormat?: string) {
  const fm = newFormat || 'dd MMM yyyy';

  return date ? format(new Date(date), fm) : '';
}

export function fTime(date: InputValue, newFormat?: string) {
  const fm = newFormat || 'p';

  return date ? format(new Date(date), fm) : '';
}

export function fDateTime(date: InputValue, newFormat?: string) {
  const fm = newFormat || 'dd MMM yyyy p';

  return date ? format(new Date(date), fm) : '';
}

export function fTimestamp(date: InputValue) {
  return date ? getTime(new Date(date)) : '';
}

export function fToNow(date: InputValue) {
  return date
    ? formatDistanceToNow(new Date(date), {
      addSuffix: true,
    })
    : '';
}

export function isBetween(inputDate: Date | string | number, startDate: Date, endDate: Date) {
  const date = new Date(inputDate);

  const results =
    new Date(date.toDateString()) >= new Date(startDate.toDateString()) &&
    new Date(date.toDateString()) <= new Date(endDate.toDateString());

  return results;
}

export function isAfter(startDate: Date | null, endDate: Date | null) {
  const results =
    startDate && endDate ? new Date(startDate).getTime() > new Date(endDate).getTime() : false;

  return results;
}

export function fromDatabase(date: number) {
  const dates = dayjs(date).format('MMM DD, YYYY')

  return dates;
}

export function fromDatabaseWithTime(date?: number) {
  if (date) {
    const dates = dayjs(date).format('MMM DD, YYYY h:mm A')

    return dates;
  }

  return null;
}

export function toAge(dob: number): string {
  if (dob) {
    const birthDate = dayjs(dob);
    const now = dayjs();

    const years = now.diff(birthDate, 'year');
    const months = now.diff(birthDate.add(years, 'year'), 'month');

    let ageString = '';
    if (years > 0 && months > 0) {
      ageString = `${years} years ${months} months`;
    } else if (years > 0) {
      ageString = `${years} years`;
    } else {
      ageString = `${months} months`;
    }

    return ageString;
  }
  return '';

}

export function toTimestamp(date: InputValue) {
  if (!date) return '';

  return format(new Date(date), 'yyyy-MM-dd HH:mm:ss');
}
