import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBmBhV_6_TQWP14rKnyf17drsw9VvT0mtQ",
  authDomain: "ecommerce-shinycar.firebaseapp.com",
  projectId: "ecommerce-shinycar",
  storageBucket: "ecommerce-shinycar.appspot.com",
  messagingSenderId: "892336974242",
  appId: "1:892336974242:web:dcc38ea0a32f051b14eafb"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const db = getFirestore(app);

export { auth, googleProvider, db };
export const storage = getStorage(app);
export default app;
