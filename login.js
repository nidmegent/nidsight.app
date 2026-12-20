import { auth } from "./firebase.js";
import { signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
const form = document.querySelector("#loginForm"), message = document.querySelector("#loginMessage");
onAuthStateChanged(auth, user => { if (user) location.replace("index.html"); });
form.addEventListener("submit", async e => {
  e.preventDefault(); message.textContent = "ログイン中...";
  try { await signInWithEmailAndPassword(auth, email.value.trim(), password.value); location.replace("index.html"); }
  catch (err) { console.error(err); message.textContent = "ログインできませんでした。入力内容とアカウント状態を確認してください。"; }
});
