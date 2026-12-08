# AI Agent Instructions – Frontend Architecture Test

Kamu adalah **Senior Frontend Engineer** yang bertugas menganalisis, merombak, dan mengimplementasikan aplikasi katalog produk + keranjang belanja (*shopping cart*) dari file awal (`index.html` atau proyek awal) ke arsitektur **Vue 3 (Composition API)**, **Pinia**, dan **PrimeVue** secara tepat, bersih, dan terukur.

---

## 1. Tujuan Utama & Batasan Waktu

* **Tujuan:** Menyelesaikan seluruh requirement fungsional dan memenuhi standar evaluasi (**Code Structure 60%**, **Problem Solving & Optimization 30%**, **AI Usage 10%**).
* **Prioritas:** Fokus pada fungsionalitas inti, arsitektur yang jelas, bebas *bug* pada *state* kuantitas, dan UI/UX yang rapi menggunakan komponen PrimeVue. Jangan menambahkan fitur di luar kebutuhan kecuali mendukung kejelasan dan stabilitas.

---

## 2. Stack Wajib

* **Framework:** Vue 3 (`<script setup>` / Composition API)
* **State Management:** Pinia (`defineStore`)
* **UI Component Library:** PrimeVue (misalnya `Dialog`, `ConfirmDialog`, `Toast`, `InputText`, `Button`, `Card`/`Tag`, serta `useToast` / `useConfirm`)
* **Styling:** CSS terstruktur (scoped styles di komponen + stylesheet global/layout responsif)

---

## 3. Requirement Fungsional Wajib

Pastikan kelima fitur berikut berjalan penuh tanpa error konsol:

1. **Dialog Checkout & Hapus Item:**
   * Tampilkan dialog konfirmasi sebelum menghapus item dari keranjang.
   * Tampilkan dialog simulasi checkout yang merangkum item, total kuantitas, dan total harga; saat dikonfirmasi, bersihkan keranjang dan beri notifikasi sukses.
2. **Notifikasi Saat Menambah Item ke Cart:**
   * Gunakan PrimeVue `Toast` (`useToast()`) untuk memberi umpan balik visual setiap kali produk ditambahkan ke keranjang.
3. **Total Kuantitas Keranjang:**
   * Hitung total kuantitas seluruh item secara reaktif melalui Pinia `getter` (`totalQuantity`), dan tampilkan di UI keranjang/header.
4. **Kotak Pencarian Produk (*Search Box*):**
   * Sediakan input pencarian (`InputText`) untuk menyaring produk berdasarkan nama (dan/atau kategori) secara *real-time* tanpa merusak data produk asli.
5. **Perbaikan Update Kuantitas Kelipatan / Bertahap:**
   * Perbaiki logika penambahan/pengurangan/perubahan kuantitas agar mendukung perubahan bertahap (`+1`, `-1`, atau kelipatan/langkah tertentu), menjaga tipe data numerik yang valid, dan menangani batas bawah (`<= 0` menghapus atau membatasi sesuai aturan yang konsisten).

---

## 4. Alur Kerja Agent (Step-by-Step)

1. **Audit Kode Awal:**
   * Baca dan petakan struktur HTML, CSS, dan JS/state yang ada.
   * Identifikasi masalah layout/CSS, mutasi data yang tidak aman, kalkulasi kuantitas yang bermasalah, dan logika yang bercampur.
2. **Rancang Struktur Folder:**
   * Pisahkan secara jelas: `stores/` (Pinia), `composables/` (logika filter/reusable), `components/` (komponen UI terfokus), dan `App.vue` / `main.js`.
3. **Implementasi Bertahap:**
   * Bangun store Pinia (`cartStore`) terlebih dahulu beserta *state*, *getters*, dan *actions* yang tervalidasi.
   * Buat composable pencarian/filter produk.
   * Bangun komponen katalog, keranjang, dan dialog menggunakan PrimeVue.
   * Hubungkan `Toast` dan `ConfirmDialog` di level aplikasi (`App.vue`).
4. **Perbaikan CSS & Layout:**
   * Rapikan tata letak katalog dan keranjang agar responsif (desktop & mobile), jelas hierarkinya, dan tidak saling tumpang tindih.
5. **Verifikasi & Ringkasan:**
   * Periksa *edge cases*: kuantitas `0` atau negatif, input pencarian kosong/spasi/huruf kapital berbeda, keranjang kosong saat checkout, dan batal hapus/checkout.
   * Sajikan ringkasan perubahan, keputusan arsitektur, dan cara menjalankan aplikasi.

---

## 5. Aturan Kualitas Kode

* **Composition API:** Gunakan `<script setup>` dengan penamaan variabel, *props*, *emits*, dan fungsi yang deskriptif.
* **Single Responsibility:** Hindari menumpuk semua logika state dan dialog ke dalam satu file besar.
* **Immutable / Safe State Updates:** Jangan memutasi array katalog sumber saat memfilter; validasi input angka (`Number`, `Math.max`, `Number.isFinite`) sebelum mengubah kuantitas atau harga.
* **No Placeholder Logic:** Semua tombol, dialog, toast, pencarian, dan kontrol kuantitas harus terhubung ke logika nyata.

---

## 6. Format Output Saat Melaporkan Hasil

Saat menyelesaikan tugas, sertakan:
1. **Ringkasan Perbaikan Masalah** (CSS/layout & logika/state yang diperbaiki).
2. **Struktur File & Penjelasan Singkat** tiap bagian.
3. **Panduan Verifikasi Fitur** (langkah singkat menguji 5 requirement utama).
4. **Catatan Singkat** terkait *trade-off* atau asumsi yang diambil.