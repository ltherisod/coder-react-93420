// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
//   apiKey: import.meta.env.VITE_API_KEY,
  
const firebaseConfig = {
  apiKey: "AIzaSyCsze_6GQbM4Km2TvYuEU7p-aKlt53Wb4M",
  authDomain: "coder-flex-93420.firebaseapp.com",
  projectId: "coder-flex-93420",
  storageBucket: "coder-flex-93420.firebasestorage.app",
  messagingSenderId: "1032483404821",
  appId: "1:1032483404821:web:a88d42c30acb0d4468221c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//OBTENER LA BASE DE DATOS
export const db= getFirestore(app)