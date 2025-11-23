export const ItemType = {
  PHARMACY: 'PHARMACY',
  LABORATORY_MATERIAL: 'LABORATORY_MATERIAL',
  SERVICE: 'SERVICE',
  LABORATORY: 'LABORATORY'
} as const;

export function isPharmacy(value: string): boolean {
  return value === ItemType.PHARMACY;
}

export type ItemTypeValue = (typeof ItemType)[keyof typeof ItemType];
