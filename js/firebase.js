import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBL0g52ezsQSYHhnI19XafqpE-x2Orj-FE",
  authDomain: "nidmegent-member-portal.firebaseapp.com",
  projectId: "nidmegent-member-portal",
  storageBucket: "nidmegent-member-portal.firebasestorage.app",
  messagingSenderId: "262807334252",
  appId: "1:262807334252:web:2a7689ffd6ba99259a1749"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
