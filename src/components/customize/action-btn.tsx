import { OverridableStringUnion } from '@mui/types';
import Button, {
  ButtonPropsColorOverrides,
  ButtonPropsVariantOverrides,
} from '@mui/material/Button';

import Iconify from '../iconify';

type prop = {
  onClick: VoidFunction;
  title: string;
  sIcon?: string;
  variant?: OverridableStringUnion<'text' | 'outlined' | 'contained', ButtonPropsVariantOverrides>;
  color?: OverridableStringUnion<
    'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning',
    ButtonPropsColorOverrides
  >;
};

export default function ActionBtn({
  onClick,
  title,
  sIcon,
  variant = 'contained',
  color = 'inherit',
}: prop) {
  return (
    <Button
      color={color}
      onClick={onClick}
      variant={variant}
      startIcon={sIcon && <Iconify icon={sIcon} />}
    >
      {title}
    </Button>
  );
}
