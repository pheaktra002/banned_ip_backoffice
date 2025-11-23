import { fromDatabaseWithTime } from 'src/utils/format-time';

import { _mock } from './_mock';

export const _listFollowUp123 = [...Array(5)].map((_, index) => ({
    followupDate: _mock.id(index),
    note: `INV-199${index}`,
    doctorName: `INV-199${index}`,
  }));

const followup = [
  {
    id: '1894595047148490752',
    createdBy: 1,
    updatedBy: null,
    deletedBy: null,
    createdAt: 1740541633791,
    updatedAt: null,
    deletedAt: null,
    patientId: '1891728043538386944',
    treatmentId: '1894592371983650816',
    visitId: '1894581660146470912',
    doctorId: '1891754944881496064',
    doctorName: 'Mr. Sok Dana',
    followUpDate: 1638316800000,
    note: 'Please come again next week',
  },
  {
    id: '1894595047148490752',
    createdBy: 1,
    updatedBy: null,
    deletedBy: null,
    createdAt: 1740541633791,
    updatedAt: null,
    deletedAt: null,
    patientId: '1891728043538386944',
    treatmentId: '1894592371983650816',
    visitId: '1894581660146470912',
    doctorId: '1891754944881496064',
    doctorName: 'Mr. Bora',
    followUpDate: 1638316800000,
    note: 'Please come again next week',
  },
];

export const _listFollowUp = followup.map((item) => ({
  id: item.id,
  followUpDate: fromDatabaseWithTime(item.followUpDate),
  note: item.note,
  doctorName: item.doctorName,
}));
