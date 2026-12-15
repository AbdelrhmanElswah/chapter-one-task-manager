import { I18nManager, type TextStyle } from 'react-native';

// Matches when a Hebrew or Arabic-script letter comes before any Latin, Greek or Cyrillic one.
const STARTS_RTL = /^[^A-Za-z\u00C0-\u058F]*[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFC]/;

export function isRtlText(text: string): boolean {
  return STARTS_RTL.test(text);
}

/** Aligns text by its own language, whatever direction the device layout uses. */
export function getTextDirection(text: string): TextStyle {
  const isRtl = isRtlText(text);
  // React Native swaps left and right in RTL layouts, so 'left' means the start edge.
  const matchesLayout = isRtl === Boolean(I18nManager.isRTL);
  return {
    textAlign: matchesLayout ? 'left' : 'right',
    writingDirection: isRtl ? 'rtl' : 'ltr',
  };
}
