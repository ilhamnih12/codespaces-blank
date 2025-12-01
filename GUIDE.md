# WhatsApp Bot - Setup & Usage Guide

## ✅ Bot Sudah Siap!

Bot WhatsApp Anda sudah fully functional dan bisa dijalankan langsung di GitHub Codespaces.

## 🚀 Cara Menjalankan Bot

### Step 1: Jalankan Bot
```bash
npm start
```

### Step 2: Masukkan Nomor WhatsApp
Bot akan meminta nomor WhatsApp Anda:
```
📱 Masukkan nomor WhatsApp Anda (format: 62xxx...): 
```

Contoh input:
- `6285212189624` (Indonesia)
- `628123456789`
- `62881234567` (format yang valid)

### Step 3: Tunggu Kode Pairing
Setelah input nomor, bot akan menampilkan:
```
✅ KODE PERANGKAT ANDA:
🔑 ABC123
```

### Step 4: Scan Kode di WhatsApp
1. Buka **WhatsApp** di ponsel Anda
2. Tap **Settings** → **Perangkat Terkait** → **Tautan Perangkat Baru**
3. Tap **"Gunakan Link Kode"** atau **"Use Code"**
4. Masukkan kode 6 karakter yang ditampilkan bot
5. Tunggu koneksi berhasil

### Step 5: Bot Siap Digunakan!
Setelah terhubung, bot akan menampilkan:
```
✅ Bot WhatsApp siap digunakan!
📨 Bot siap menerima pesan. Kirim pesan dengan format: !perintah
```

## 📝 Perintah yang Tersedia

Kirim pesan ke bot dengan format `!perintah`:

| Perintah | Hasil |
|----------|-------|
| `!ping` | Bot akan reply: "Bot sedang aktif! 🏓" |
| `!help` | Tampilkan daftar semua perintah |
| `!halo` | Bot akan reply: "Halo! Apa kabar? 👋" |
| `!jam` | Tampilkan jam sekarang |

**Contoh:**
- Kirim: `!ping`
- Bot reply: `Bot sedang aktif! 🏓`

## 🔄 Auto-Reply

Bot juga akan auto-reply jika pesan Anda menyebut kata "bot":
- Kirim: "Hai bot!"
- Bot reply: "Ada apa? Ketik *!help* untuk melihat perintah yang tersedia."

## ⚠️ Penting untuk Diingat

1. **Ponsel harus tetap aktif dan online** selama bot berjalan
2. **Jangan logout** dari "Perangkat Terkait" di WhatsApp
3. **Auth disimpan di folder `auth_info_baileys`** - jangan dihapus kecuali ingin login ulang
4. **Jika ingin login ulang**, hapus folder `auth_info_baileys`:
   ```bash
   rm -rf auth_info_baileys
   npm start
   ```

## 🛠️ Development Mode

Untuk auto-reload saat ada perubahan code:
```bash
npm run dev
```

Memerlukan `nodemon` yang sudah included di dependencies.

## 📁 Struktur Project

```
whatsapp-bot/
├── index.js                 # File utama bot
├── package.json             # Dependencies
├── .gitignore
├── README.md                # Dokumentasi ini
├── auth_info_baileys/       # Auto-generated (jangan dihapus!)
│   ├── creds.json          # Credentials (auto-generated)
│   └── phone_number.txt    # Nomor yang terdaftar
└── node_modules/           # Dependencies
```

## 🐛 Troubleshooting

### Bot tidak menerima pesan?
- Pastikan ponsel Anda online dan WhatsApp aktif
- Pastikan tidak ada error di console saat menjalankan bot
- Coba logout dari perangkat terkait dan login ulang

### Bot disconnect?
- Normalnya bot akan reconnect otomatis
- Jika terus gagal, coba:
  ```bash
  rm -rf auth_info_baileys
  npm start
  ```

### Error "crypto is not defined"?
- Sudah di-fix di versi terbaru
- Jika masih ada, update Node.js ke versi 20+

### Ingin menambah perintah?
Edit file `index.js` dan tambahkan di object `commands`:
```javascript
const commands = {
  ping: "Bot sedang aktif! 🏓",
  hello: "Halo dari bot! 👋",  // Tambah ini
  // ... perintah lainnya
};
```

Kemudian tambahkan logic di bagian message handler:
```javascript
} else if (command === "hello") {
  response = commands.hello;
}
```

## 📚 Referensi

- [Baileys GitHub](https://github.com/whiskeysockets/Baileys)
- [WhatsApp Linked Devices](https://www.whatsapp.com/features/linked-devices)

---

**Siap mulai? Jalankan:** `npm start` 🎉
