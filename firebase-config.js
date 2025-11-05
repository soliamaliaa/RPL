// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDuNlCtyi3Reeg8o1UAcA85rNXc4I0KD4U",
  authDomain: "form-input-nilai-mahasiswa.firebaseapp.com",
  projectId: "form-input-nilai-mahasiswa",
  storageBucket: "form-input-nilai-mahasiswa.firebasestorage.app",
  messagingSenderId: "606272398969",
  appId: "1:606272398969:web:9f1e2538d783ec0bcbd6a8",
  measurementId: "G-J9GPRQE5LL"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
