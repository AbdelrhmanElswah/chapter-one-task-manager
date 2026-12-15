import { useColorScheme } from 'react-native';

import { colors, type Colors } from '../constants/theme';

export function useColors(): Colors {
  return useColorScheme() === 'dark' ? colors.dark : colors.light;
}
