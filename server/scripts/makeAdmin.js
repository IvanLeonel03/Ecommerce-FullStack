const admin = require("firebase-admin");
const serviceAccount = require("../src/config/firebaseServiceAccount.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const uid = "zNwupX0rXdVY4WLGZo0sqBlxP4r2"; // Reemplaza con el UID del usuario al que quieres hacer admin

async function makeAdmin() {
  try {
    await admin.auth().setCustomUserClaims(uid, {
      role: "admin",
    });

    console.log("✅ Usuario ahora es ADMIN");
    process.exit();
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

makeAdmin();
