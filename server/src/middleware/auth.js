const admin = require("firebase-admin");
const { getFirestore } = require("firebase-admin/firestore");

// Inicializar Firebase Admin una sola vez
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(
      require("../config/firebaseServiceAccount.json")
    ),
  });
}

const auth = async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No autorizado" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded;

    // Obtener el rol del usuario desde Firestore
    try {
      const db = getFirestore();
      const userDoc = await db.collection("users").doc(decoded.uid).get();
      
      if (userDoc.exists) {
        const userData = userDoc.data();
        req.user.role = userData.role || "user";
      } else {
        req.user.role = "user";
      }
    } catch (firestoreError) {
      console.error("Error fetching user role:", firestoreError);
      req.user.role = "user";
    }

    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ message: "Token inválido" });
  }
};

module.exports = auth;
