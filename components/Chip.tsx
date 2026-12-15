import { Pressable, StyleSheet } from 'react-native';

import { radius, spacing } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';

type Props = {
  label: string;
  icon?: IconName;
  selected: boolean;
  /** 'radio' picks one of a group, 'button' switches a filter on and off. */
  role?: 'radio' | 'button';
  accessibilityLabel?: string;
  onPress: () => void;
};

export function Chip({
  label,
  icon,
  selected,
  role = 'button',
  accessibilityLabel = label,
  onPress,
}: Props) {
  const colors = useColors();
  const color = selected ? 'primary' : 'textMuted';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? colors.primarySoft : colors.surface,
          borderColor: selected ? colors.primary : colors.border,
        },
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      hitSlop={spacing.xs}
      accessibilityRole={role}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={role === 'radio' ? { checked: selected } : { selected }}
      {...(role === 'radio' ? { 'aria-checked': selected } : { 'aria-pressed': selected })}
    >
      {icon && <Icon name={icon} size={15} color={color} />}
      <AppText variant="label" color={color}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderRadius: radius.full,
  },
  pressed: { opacity: 0.7 },
});
