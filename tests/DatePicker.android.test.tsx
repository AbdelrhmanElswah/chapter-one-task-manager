import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { render } from '@testing-library/react-native';

import { DatePicker } from '../components/DatePicker.android';

jest.mock('@react-native-community/datetimepicker', () => ({
  DateTimePickerAndroid: { open: jest.fn() },
}));

it('opens the Android dialog once and reports the chosen day', async () => {
  const onChange = jest.fn();
  const onClose = jest.fn();
  const picker = () => <DatePicker value="2030-01-05" onChange={onChange} onClose={onClose} />;
  const { rerender } = await render(picker());
  await rerender(picker());

  const open = jest.mocked(DateTimePickerAndroid.open);
  expect(open).toHaveBeenCalledTimes(1);
  const { value, onValueChange } = open.mock.calls[0][0];
  expect(value).toEqual(new Date(2030, 0, 5));

  onValueChange!({ nativeEvent: { timestamp: 0, utcOffset: 0 } }, new Date(2030, 1, 1));
  expect(onChange).toHaveBeenCalledWith('2030-02-01');
  expect(onClose).toHaveBeenCalledTimes(1);
});
