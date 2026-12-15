import { I18nManager } from 'react-native';

import { getTextDirection, isRtlText } from '../lib/textDirection';

it.each([
  ['مراجعة التصميم', true],
  ['123 - مراجعة', true],
  ['مراجعة React', true],
  ['שלום', true],
  ['Review التصميم', false],
  ['Buy milk', false],
  ['123', false],
  ['', false],
])('detects the direction of "%s"', (text, expected) => {
  expect(isRtlText(text)).toBe(expected);
});

it('aligns Arabic to the right in a left-to-right layout', () => {
  expect(getTextDirection('مهمة')).toEqual({ textAlign: 'right', writingDirection: 'rtl' });
  expect(getTextDirection('Task')).toEqual({ textAlign: 'left', writingDirection: 'ltr' });
});

it('allows for React Native swapping left and right in a right-to-left layout', () => {
  const isRTL = jest.replaceProperty(I18nManager, 'isRTL', true);
  expect(getTextDirection('مهمة').textAlign).toBe('left');
  expect(getTextDirection('Task').textAlign).toBe('right');
  isRTL.restore();
});
