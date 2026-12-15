import { radius, spacing, typography } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import type { DatePickerProps } from './DatePicker';

export function DatePicker({ value, onChange }: DatePickerProps) {
  const colors = useColors();

  return (
    <input
      type="date"
      aria-label="Due date"
      value={value ?? ''}
      max="9999-12-31"
      onChange={(event) => onChange(event.target.value || null)}
      style={{
        fontFamily: 'system-ui',
        fontSize: typography.bodyStrong.fontSize,
        padding: spacing.md,
        color: colors.text,
        backgroundColor: colors.surface,
        border: `1px solid ${colors.border}`,
        borderRadius: radius.md,
      }}
    />
  );
}
