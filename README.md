# WhatsApp Bot - Baileys

Bot WhatsApp sederhana menggunakan library Baileys dengan Node.js.

## 📋 Persyaratan

- Node.js versi 14 atau lebih tinggi
- npm atau yarn
- WhatsApp aktif di ponsel Anda

## 🚀 Cara Instalasi

### 1. Install Dependencies

```bash
npm install
```

### 2. Jalankan Bot

```bash
npm start
```

Atau gunakan mode development dengan nodemon:

```bash
npm run dev
```

### 3. Login Menggunakan Kode Perangkat

Saat menjalankan bot pertama kali, ikuti langkah berikut:

1. **Bot akan meminta nomor telepon WhatsApp Anda**
   - Format: `62xxx...` (gunakan kode negara Indonesia)
   - Contoh: `6281234567890`
   - Masukkan nomor dan tekan Enter

2. **Bot akan menampilkan kode login** (6 karakter)
   - Kode akan ditampilkan di terminal
   - Contoh kode: `ABC123`

3. **Gunakan kode di WhatsApp:**
   - Buka WhatsApp di ponsel Anda
   - Tap **Settings** → **Perangkat Terkait** → **Tautan Perangkat Baru**
   - Tap **"Gunakan Link Kode"** atau **"Use Code"**
   - Masukkan kode yang ditampilkan bot (6 karakter)
   - Tunggu proses verifikasi selesai

4. **Bot siap digunakan!**
   - Anda akan melihat pesan "Bot WhatsApp siap digunakan!"
   - Bot akan mulai menerima pesan

> **Catatan Penting**: 
> - Ponsel Anda harus tetap aktif dan terkoneksi internet selama bot berjalan
> - Jangan logout dari linked devices atau bot akan kehilangan koneksi
> - Untuk login ulang, hapus folder `auth_info_baileys` terlebih dahulu

## 📝 Cara Menggunakan

Kirim pesan dengan format `!perintah`:

- `!ping` - Cek bot aktif atau tidak
- `!help` - Tampilkan daftar perintah
- `!halo` - Bot akan menyapa Anda
- `!jam` - Tampilkan jam sekarang

## 📁 Struktur File

```
whatsapp-bot/
├── index.js              # File utama bot
├── package.json          # Dependencies
├── .gitignore
├── README.md
└── auth_info_baileys/    # Auto-generated (auth files)
```

## ⚙️ Kustomisasi

Anda bisa menambahkan perintah baru di object `commands` di `index.js`:

```javascript
const commands = {
  ping: "Bot aktif! 🏓",
  hello: "Hai! 👋",
  // Tambahkan perintah baru di sini
};
```

## 🐛 Troubleshooting

**QR code tidak muncul?**
- Pastikan terminal Anda support QR code
- Coba update terminal atau gunakan terminal lain

**Bot disconnect?**
- Hapus folder `auth_info_baileys` dan coba lagi
- Pastikan koneksi internet stabil

**Pesan tidak terkirim?**
- Pastikan WhatsApp Anda masih aktif
- Jangan log out dari linked devices

## 📚 Referensi

- [Baileys GitHub](https://github.com/WhiskeySockets/Baileys)
- [WhatsApp Bot Tutorial](https://github.com/WhiskeySockets/Baileys/wiki)

## ⚠️ Disclaimer

Bot ini untuk tujuan pembelajaran. Pastikan mengikuti Terms of Service WhatsApp.

---

Happy coding! 🎉
