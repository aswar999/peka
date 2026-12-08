import { useWindowDimensions } from 'react-native';

import { TAB_BAR_HEIGHT } from '../theme/themeTokens';
import { useAccessibleTheme } from './A11yPrimitives';

/** Label tab terpanjang. Semua label memakai ukuran yang sama supaya bilah tab terlihat rapi. */
const LONGEST_TAB_LABEL = 'Pengaturan';
const TAB_COUNT = 5;

/**
 * Ukuran label dan tinggi bilah tab bawah.
 *
 * Huruf diperbesar sesuai pengaturan HP dan PeKa, tetapi dibatasi lebar tab tersempit supaya
 * "Pengaturan" tetap satu baris. Semua label memakai ukuran itu (sebelumnya label pendek membesar
 * dan label panjang mengecil sendiri-sendiri). Tinggi bilah mengikuti tinggi huruf, jadi label
 * tidak terpotong di bagian bawah.
 */
export function useTabBarMetrics(): { height: number; labelFontSize: number } {
  const { scale } = useAccessibleTheme();
  const { width, fontScale } = useWindowDimensions();
  const wanted = 15 * Math.min(scale, 1.15) * fontScale;
  // Lebar rata-rata huruf Atkinson Hyperlegible sekitar 0,58 kali ukuran huruf, ditambah jarak 8 di kiri-kanan.
  const fits = (width / TAB_COUNT - 8) / (LONGEST_TAB_LABEL.length * 0.58);
  const shown = Math.min(wanted, fits);
  // Ukuran dalam satuan RN sebelum dikali ukuran huruf HP.
  const labelFontSize = shown / fontScale;
  const height = Math.max(TAB_BAR_HEIGHT, Math.ceil(12 + 24 + 4 + shown * 1.35));
  return { height, labelFontSize };
}
