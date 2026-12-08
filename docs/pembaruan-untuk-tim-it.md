# Pembaruan untuk Tim IT InfiArtt

Ringkasan perubahan sejak dokumen pengantar, kebutuhan API, dan rancangan sistem akun dikirim pada 4 Desember 2026. Rinciannya ada di kedua dokumen itu, versi terbaru.

## 8 Desember 2026

### Jadwal versi bergeser
- PeKa 1.5.2 terbit sekarang dari repo lama, dengan identitas lama, hanya untuk APK yang lebih kecil.
- Pindah ke InfiArtt, bersama keystore dan identitas aplikasi baru, bergeser ke 1.5.3. Bagian 5 Desember di bawah yang menyebut 1.5.2 untuk InfiArtt kini berlaku untuk 1.5.3.

### Ukuran APK
- APK universal 1.5.1 berukuran 90 MB karena ikut membawa pustaka untuk prosesor Intel (x86 dan x86_64) dari modul siap pakai. Sebagian tidak bisa dibuang lewat packagingOptions karena aturan pickFirst React Native.
- Perbaikannya, mulai 1.5.2:
  - Pustaka native disimpan terkompres di APK (expo.useLegacyPackaging=true, diatur plugins/withCompressedNativeLibs.js).
  - Rilis hanya berisi satu APK universal, dirakit dengan -PreactNativeArchitectures=armeabi-v7a,arm64-v8a tanpa pemecahan per prosesor. APK per prosesor tidak lagi dibuat, karena selisihnya hanya sekitar 7 MB.
- Hasil uji: APK universal 27,8 MB, dari sebelumnya 90 MB. Nama berkasnya tetap peka-release-v[versi].apk.
- Server build InfiArtt cukup merakit satu APK rilis dan satu Dev Client. Rinciannya di .github/workflows/build-android.yml.

### Usulan untuk 1.5.3: Play Store
- Bersama pindah identitas ke InfiArtt, kami mengusulkan PeKa juga terbit di Play Store dalam bentuk App Bundle (AAB). Play Store mengirim bagian yang cocok untuk tiap HP, jadi unduhan kecil tanpa pengguna memilih berkas.
- Yang perlu diputuskan: akun Play Console milik siapa, kunci unggah (upload key) dan Play App Signing, serta apakah APK di repo rilis publik tetap disediakan untuk yang tidak memakai Play Store.

### Usulan yang menyangkut sinkron
- Cadangan lewat berkas (Simpan Cadangan ke Berkas dan Pulihkan dari Berkas) sedang diusulkan, lihat rencana-kerja.md. Perlu dibahas bersama sinkron server: apa yang terjadi bila berkas lama dipulihkan sementara data di server lebih baru.

## 5 Desember 2026

### Jadwal pindah ke InfiArtt
- PeKa 1.5.1 terbit lebih dulu dari repo lama, dengan identitas aplikasi lama, sebagai pembaruan biasa.
- Pindah ke InfiArtt, bersama keystore dan identitas aplikasi baru, dijadwalkan untuk 1.5.2 (sejak 8 Desember bergeser ke 1.5.3).
- Usulan identitas baru: com.infiartt.peka, mengikuti pola infiApp. Mohon dikonfirmasi.

### Kebutuhan build
Rinciannya di rancangan-sistem-akun.md, bagian Kebutuhan build di server InfiArtt.
- Satu kali build menghasilkan empat APK: universal, arm64-v8a, armeabi-v7a, dan Dev Client (sejak 1.5.2 tinggal dua: universal dan Dev Client).
- APK rilis dirakit dengan -PreactNativeArchitectures=armeabi-v7a,arm64-v8a dan -PpekaAbiSplits (sejak 1.5.2 tanpa -PpekaAbiSplits).
- Sebelum merakit, typecheck, lint, dan semua tes otomatis dijalankan.
- Build rilis dan Dev Client bisa lebih dari 45 menit. Cache Gradle sebaiknya disimpan antar-build.
- Nama berkas di repo rilis publik wajib tetap, karena pembaruan di dalam aplikasi memilih APK dari namanya. GitHub mengurutkan berkas rilis menurut nama, dan APK universal harus berada paling awal.
- Keystore baru disimpan di luar GitHub, dengan cadangan.

### Kebutuhan API
Rinciannya di kebutuhan-api.md, bagian 5 dan 6.
- Bentuk sinkron tidak berubah. Semua isi baru masuk kolom data (JSON) pada collection yang sudah ada.
- Harga di catalog kini juga mencakup harga pilihan produk, harga grosir, dan harga per kemasan. Kasir dan petugas stok tidak boleh mengubah semuanya.
- Saldo awal kini punya uang muka pelanggan, yang hanya boleh diubah pemilik.
- Kasir bisa mencatat penjualan dengan tanggal kemarin. Batasannya per peran masih akan diputuskan; untuk tahap pertama, server cukup menolak tanggal di masa depan.
- Nota lama bisa dilunasi dari uang muka lama tanpa uang masuk. Ini termasuk perubahan yang diizinkan, seperti pelunasan piutang.

### Pertanyaan yang masih menunggu jawaban
1. Siapa yang membuat API.
2. Domain yang dipakai.
3. Ruang disk server, termasuk untuk build.
4. Akun Google Cloud untuk masuk dengan Google dan cadangan Spreadsheet.
5. Nama identitas aplikasi.
6. Tempat menyimpan keystore baru.
