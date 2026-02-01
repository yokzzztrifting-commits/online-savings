// Firebase configuration
function getFirebaseConfig() {
    // GANTI DENGAN KONFIGURASI FIREBASE ANDA SENDIRI
    return {
apiKey: "AIzaSyDfd42L1llSj2pj56ncnWpt5iwO3h3LiY8",
  authDomain: "tabung-1cff0.firebaseapp.com",
  projectId: "tabung-1cff0",
  storageBucket: "tabung-1cff0.firebasestorage.app",
  messagingSenderId: "636038184293",
  appId: "1:636038184293:web:2feb3fc453b65765a5758c"
    };
}

// Telegram Bot Configuration
const TELEGRAM_CONFIG = {
    botToken: "8225124838:AAGoNrWux35PkgfU32eOgFsF93WtBdJWqhM",
    chatId: "8225124838"
};

// Konfigurasi untuk testing/demo
const DEMO_MODE = true; // Set false untuk production

// Fungsi untuk mendapatkan konfigurasi
if (DEMO_MODE) {
    console.log("🔥 Running in DEMO MODE");
    console.log("📱 Please configure Firebase in firebase-config.js");
    console.log("🤖 Telegram notifications are simulated in console");
}