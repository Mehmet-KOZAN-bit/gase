import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDLeq9_3UP5C_N7ccVLz_jtxCVMf5Ic464",
  authDomain: "yeni-c6ea9.firebaseapp.com",
  projectId: "yeni-c6ea9",
  storageBucket: "yeni-c6ea9.firebasestorage.app",
  messagingSenderId: "541574447497",
  appId: "1:541574447497:web:f7bd5fae04c514be24a158",
  measurementId: "G-R05PG2PQXZ"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
