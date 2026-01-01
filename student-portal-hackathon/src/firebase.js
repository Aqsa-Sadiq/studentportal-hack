import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBKcZ4Vht_MtJgvex2B0d9Kh1sENcXLjFw",
  authDomain: "studentportal-hack.firebaseapp.com",
  projectId: "studentportal-hack",
  storageBucket: "studentportal-hack.appspot.com",
  messagingSenderId: "430650481288",
  appId: "1:430650481288:web:c0288635bf6f2c20551d3d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
