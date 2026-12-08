const { withGradleProperties } = require('expo/config-plugins');

/**
 * Pustaka native disimpan terkompres di APK (expo.useLegacyPackaging=true), jadi unduhan kira-kira
 * separuhnya: APK rilis universal sekitar 28 MB, bukan 55 MB. Sesudah dipasang, Android membongkarnya
 * sekali, jadi ruang terpakai di HP sedikit lebih besar.
 *
 * Rilis hanya berisi satu APK universal untuk HP ARM (armeabi-v7a dan arm64-v8a, lihat
 * .github/workflows/build-android.yml). APK per jenis prosesor tidak lagi dirakit: selisihnya hanya
 * sekitar 7 MB, dan pengguna tidak perlu memilih berkas. Pembaruan dalam aplikasi (src/utils/apkSelect.ts)
 * otomatis memakai APK universal bila APK per prosesor tidak ada.
 */
module.exports = function withCompressedNativeLibs(config) {
  return withGradleProperties(config, (modConfig) => {
    const props = modConfig.modResults.filter((p) => !(p.type === 'property' && p.key === 'expo.useLegacyPackaging'));
    props.push({ type: 'property', key: 'expo.useLegacyPackaging', value: 'true' });
    modConfig.modResults = props;
    return modConfig;
  });
};
