import Baileys from "baileys";
import {
  useMultiFileAuthState,
  DisconnectReason,
  isJidGroup,
} from "baileys";
import readline from "readline";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { webcrypto } from "crypto";

// Polyfill untuk crypto di Node.js ESM
if (!globalThis.crypto) {
  globalThis.crypto = webcrypto;
}

const makeWASocket = Baileys.default;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Perintah bot
const commands = {
  ping: "Bot sedang aktif! 🏓",
  help: `
*Daftar Perintah Bot:*
1. *ping* - Cek bot aktif atau tidak
2. *help* - Tampilkan daftar perintah
3. *halo* - Bot akan menyapa Anda
4. *jam* - Tampilkan jam sekarang
  `,
  halo: "Halo! Apa kabar? 👋",
};

// Buat interface untuk input dari terminal (hanya jika stdin tersedia)
const rl = process.stdin.isTTY ? readline.createInterface({
  input: process.stdin,
  output: process.stdout,
}) : null;

function askQuestion(question) {
  return new Promise((resolve) => {
    if (!rl) {
      // Jika stdin tidak available (testing), return default
      resolve("62811234567");
      return;
    }
    rl.question(question, resolve);
  });
}

async function connectToWhatsApp() {
  // Load auth state
  const { state, saveCreds } = await useMultiFileAuthState("auth_info_baileys");

  // Cek apakah sudah ada auth sebelumnya
  const authExists = fs.existsSync("auth_info_baileys/creds.json");

  // Jika belum ada auth, minta input sebelum membuat socket
  let phoneNumber = null;
  
  if (!authExists) {
    console.log("\n" + "=".repeat(60));
    console.log("🔐 LOGIN WHATSAPP BOT - MENGGUNAKAN KODE PERANGKAT");
    console.log("=".repeat(60) + "\n");

    // Input nomor telepon
    phoneNumber = await askQuestion(
      "📱 Masukkan nomor WhatsApp Anda (format: 62xxx...): "
    );

    if (!phoneNumber || phoneNumber.length < 10) {
      console.log("❌ Nomor telepon tidak valid!");
      if (rl) rl.close();
      process.exit();
    }

    console.log("\n⏳ Mengirim kode ke WhatsApp Anda...");
    console.log("   Tunggu beberapa detik...\n");
  }

  // Buat socket untuk login/messaging
  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false,
  });

  let reconnectAttempts = 0;
  const MAX_RECONNECT_ATTEMPTS = 5;
  let hasShownLoginCode = false;

  // Handle login dengan kode perangkat
  sock.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect } = update;

    if (connection === "connecting") {
      if (!hasShownLoginCode && phoneNumber && !authExists) {
        // Ini adalah koneksi pertama untuk request kode
        // Jangan print "Menghubungkan" pada saat meminta kode
      } else {
        console.log("🔄 Menghubungkan ke WhatsApp...");
      }
    }

    if (connection === "open") {
      // Jika belum pernah menampilkan kode dan baru pertama kali connect
      if (!hasShownLoginCode && phoneNumber && !authExists) {
        hasShownLoginCode = true;
        try {
          const code = await sock.requestPairingCode(phoneNumber);
          
          console.log("=".repeat(60));
          console.log("✅ KODE PERANGKAT ANDA:");
          console.log("=".repeat(60));
          console.log(`\n🔑 ${code}\n`);
          console.log("=".repeat(60));
          console.log("📋 CARA MENGGUNAKAN KODE:");
          console.log("=".repeat(60));
          console.log("1. Buka WhatsApp di ponsel Anda");
          console.log("2. Tap Settings → Perangkat Terkait → Tautan Perangkat Baru");
          console.log("3. Tap 'Gunakan Link Kode' atau 'Use Code'");
          console.log(`4. Masukkan kode di atas: ${code}`);
          console.log("5. Tunggu hingga koneksi berhasil");
          console.log("=".repeat(60) + "\n");

          // Simpan nomor untuk referensi
          if (!fs.existsSync("auth_info_baileys")) {
            fs.mkdirSync("auth_info_baileys", { recursive: true });
          }
          fs.writeFileSync(
            "auth_info_baileys/phone_number.txt",
            phoneNumber,
            "utf-8"
          );

          // Tutup readline setelah selesai
          if (rl) rl.close();
        } catch (err) {
          console.log("❌ Gagal request kode:", err.message);
          sock.end();
          if (rl) rl.close();
          process.exit();
        }
      } else if (hasShownLoginCode || authExists) {
        reconnectAttempts = 0;
        console.log("\n✅ Bot WhatsApp siap digunakan!");
        console.log("📨 Bot siap menerima pesan. Kirim pesan dengan format: !perintah\n");
      }
    }

    if (connection === "close") {
      if (
        lastDisconnect?.error?.output?.statusCode ===
        DisconnectReason.loggedOut
      ) {
        console.log("❌ Perangkat logout. Silakan hapus folder auth_info_baileys dan coba lagi.");
        process.exit();
      } else if (hasShownLoginCode || authExists) {
        reconnectAttempts++;
        if (reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
          console.log(`⚠️ Koneksi terputus. Reconnect attempt ${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS}...`);
        } else {
          console.log("❌ Koneksi gagal berkali-kali. Silakan coba lagi.");
          process.exit();
        }
      }
    }
  });

  // Simpan credentials saat ada update
  sock.ev.on("creds.update", saveCreds);

  // Handle pesan masuk
  sock.ev.on("messages.upsert", async (m) => {
    const message = m.messages[0];

    // Skip jika pesan dari bot sendiri atau notifikasi grup
    if (!message.message) return;
    if (message.key.fromMe) return;

    const body =
      message.message?.conversation ||
      message.message?.extendedTextMessage?.text ||
      "";
    const from = message.key.remoteJid;

    console.log(`\n📨 Pesan dari ${from}:`);
    console.log(`Teks: ${body}`);

    // Proses perintah
    const text = body.toLowerCase().trim();

    if (text.startsWith("!")) {
      // Format perintah: !perintah
      const command = text.slice(1).split(" ")[0];
      let response = null;

      if (command === "ping") {
        response = commands.ping;
      } else if (command === "help") {
        response = commands.help;
      } else if (command === "halo") {
        response = commands.halo;
      } else if (command === "jam") {
        response = `Waktu sekarang: ${new Date().toLocaleString("id-ID")} ⏰`;
      } else {
        response = `❌ Perintah tidak dikenal. Ketik *!help* untuk melihat daftar perintah.`;
      }

      if (response) {
        await sock.sendMessage(from, { text: response });
      }
    }

    // Balas otomatis jika disebut nama bot
    if (text.includes("bot")) {
      await sock.sendMessage(from, {
        text: "Ada apa? Ketik *!help* untuk melihat perintah yang tersedia.",
      });
    }
  });

  return sock;
}

// Jalankan bot
(async () => {
  try {
    await connectToWhatsApp();
  } catch (err) {
    console.error("❌ Error:", err);
    if (rl) rl.close();
    process.exit(1);
  }
})();
