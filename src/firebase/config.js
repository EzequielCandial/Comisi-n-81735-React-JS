// Importar SDK
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// 🔑 Pegar aquí tu configuración
const firebaseConfig = {
  apiKey: "AIzaSyBqEaPJxX26BDN5PqNHPTHNJgE73GJY498",
  authDomain: "libreriamardel-61ed4.firebaseapp.com",
  projectId: "libreriamardel-61ed4",
  storageBucket: "libreriamardel-61ed4.firebasestorage.app",
  messagingSenderId: "578594136751",
  appId: "1:578594136751:web:1563cdb4204a8306266a5a"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
