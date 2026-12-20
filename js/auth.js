import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

export function requireUser(callback) {
  return onAuthStateChanged(auth, async user => {
    if (!user) { location.replace("login.html"); return; }
    try {
      const token = await user.getIdTokenResult(true);
      const role = token.claims.role;
      if (!["MEMBER", "Admin", "OWNER"].includes(role)) {
        document.body.innerHTML = '<main class="simple-page"><h1>アカウント未設定</h1><p>管理者にロール設定を依頼してください。</p></main>';
        return;
      }
      callback(user, role);
    } catch (e) {
      console.error(e);
      location.replace("login.html");
    }
  });
}
export async function getPublicProfile(uid) {
  const snap = await getDoc(doc(db, "members", uid, "public", "profile"));
  return snap.exists() ? snap.data() : {};
}
export async function logout() { await signOut(auth); location.replace("login.html"); }
