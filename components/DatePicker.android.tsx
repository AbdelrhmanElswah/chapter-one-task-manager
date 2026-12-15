import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useEffect, useEffectEvent } from 'react';

import { fromDateKey, toDateKey } from '../lib/dates';
import type { DatePickerProps } from './DatePicker';

/** Opens the system dialog once. The library's component can reopen it when the form renders again. */
export function DatePicker({ value, onChange, onClose }: DatePickerProps) {
  const open = useEffectEvent(() => {
    DateTimePickerAndroid.open({
      mode: 'date',
      value: value ? fromDateKey(value) : new Date(),
      onValueChange: (_event, date) => {
        onChange(toDateKey(date));
        onClose();
      },
      onDismiss: onClose,
    });
  });

  useEffect(() => {
    open();
  }, []);

  return null;
}
