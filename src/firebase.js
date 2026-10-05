import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD94TZhgTHz4GpmMrl_8Ke-2W_P-knIvgg",
  authDomain: "lexnaija-30fdd.firebaseapp.com",
  projectId: "lexnaija-30fdd",
  storageBucket: "lexnaija-30fdd.firebasestorage.app",
  messagingSenderId: "928988621313",
  appId: "1:928988621313:web:8d63119e9c13886a242e00",
  measurementId: "G-Y2L69NK9S7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);