const { withAndroidStyles } = require('expo/config-plugins');

/**
 * Tombol di kotak konfirmasi bawaan Android (Alert) tidak lagi ditulis huruf besar semua.
 * Gaya bawaan Android menulis "TIDAK JADI" dan "YA, BATALKAN NOTA"; PeKa memakai Huruf Besar di
 * Awal Kata seperti tombol lain ("Tidak Jadi", "Ya, Batalkan Nota").
 *
 * Kotak konfirmasi tetap memakai dialog bawaan, karena TalkBack membacanya dengan benar.
 */
const DIALOG_STYLE = 'PeKaAlertDialog';
const BUTTON_STYLE = 'PeKaAlertDialogButton';

function upsertItem(style, name, value) {
  style.item = (style.item || []).filter((i) => i.$.name !== name);
  style.item.push({ $: { name }, _: value });
}

function upsertStyle(styles, name, parent) {
  let style = styles.find((s) => s.$.name === name);
  if (!style) {
    style = { $: { name, parent }, item: [] };
    styles.push(style);
  }
  style.$.parent = parent;
  return style;
}

module.exports = function withDialogButtonCase(config) {
  return withAndroidStyles(config, (modConfig) => {
    const resources = modConfig.modResults.resources;
    resources.style = resources.style || [];
    const styles = resources.style;

    const appTheme = styles.find((s) => s.$.name === 'AppTheme');
    if (!appTheme) throw new Error('withDialogButtonCase: gaya AppTheme tidak ditemukan di styles.xml');
    upsertItem(appTheme, 'alertDialogTheme', `@style/${DIALOG_STYLE}`);

    const dialog = upsertStyle(styles, DIALOG_STYLE, 'ThemeOverlay.AppCompat.Dialog.Alert');
    upsertItem(dialog, 'buttonBarButtonStyle', `@style/${BUTTON_STYLE}`);

    const button = upsertStyle(styles, BUTTON_STYLE, 'Widget.AppCompat.Button.ButtonBar.AlertDialog');
    upsertItem(button, 'textAllCaps', 'false');
    upsertItem(button, 'android:textAllCaps', 'false');
    return modConfig;
  });
};
