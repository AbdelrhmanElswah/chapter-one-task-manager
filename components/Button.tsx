import { Pressable, StyleSheet } from 'react-native';

import { radius, spacing } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';

type Props = {
  label: string;
  icon?: IconName;
  onPress: () => void;
};

export function Button({ label, icon, onPress }: Props) {
  const colors = useColors();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.primary },
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {icon && <Icon name={icon} size={20} color="onPrimary" />}
      <AppText variant="bodyStrong" color="onPrimary">
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.full,
  },
  pressed: { opacity: 0.8 },
});
