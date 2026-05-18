
  
// Importer les SDKs Firebase via CDN (évite l’erreur "firebase/app" non résolue)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDSa0Nbn_vgTrt08xLb30xBcYb_7GkE32k",
  authDomain: "projet-binta-kane.firebaseapp.com",
  projectId: "projet-binta-kane",
  storageBucket: "projet-binta-kane.firebasestorage.app",
  messagingSenderId: "71654352947",
  appId: "1:71654352947:web:b5f43cf4564538385c5b46"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
export const db = getFirestore(app);

// (export db utilisé par formulaire-contact.js)
