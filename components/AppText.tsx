import { Text, type TextProps } from 'react-native';

import { typography, type ColorToken } from '../constants/theme';
import { useColors } from '../hooks/useColors';
import { getTextDirection } from '../lib/textDirection';

type Props = TextProps & {
  variant?: keyof typeof typography;
  color?: ColorToken;
  /** Pass text a person typed here, so Arabic and Hebrew read from the right. */
  userText?: string;
};

export function AppText({
  variant = 'body',
  color = 'text',
  userText,
  style,
  children,
  ...props
}: Props) {
  const colors = useColors();
  return (
    <Text
      style={[
        typography[variant],
        { color: colors[color] },
        userText === undefined ? { textAlign: 'left' } : getTextDirection(userText),
        style,
      ]}
      {...props}
    >
      {userText ?? children}
    </Text>
  );
}
