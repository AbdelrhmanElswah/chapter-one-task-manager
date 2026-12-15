import { Feather } from '@react-native-vector-icons/feather';
import type { ComponentProps } from 'react';

import type { ColorToken } from '../constants/theme';
import { useColors } from '../hooks/useColors';

export type IconName = ComponentProps<typeof Feather>['name'];

type Props = {
  name: IconName;
  size?: number;
  color?: ColorToken;
};

/** Decorative only: the control or text beside it carries the accessible name. */
export function Icon({ name, size = 18, color = 'text' }: Props) {
  const colors = useColors();
  return <Feather name={name} size={size} color={colors[color]} aria-hidden />;
}
