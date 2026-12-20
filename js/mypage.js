import { requireUser, getPublicProfile } from "./auth.js";
import { auth } from "./firebase.js";
import { updatePassword } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
requireUser(async user => {
  const p = await getPublicProfile(user.uid);
  document.querySelector("#profile").innerHTML = `
    <p><b>活動名：</b>${escapeHtml(p.displayName || "未登録")}</p>
    <p><b>所属部門：</b>${escapeHtml(p.division || "未登録")}</p>
    <p><b>X：</b>${p.xUrl ? `<a href="${safeUrl(p.xUrl)}" target="_blank" rel="noopener">プロフィールを開く</a>` : "未登録"}</p>
    <p><b>誕生日：</b>${escapeHtml(p.birthday || "未登録")}</p>
    <p><b>活動実績：</b>${escapeHtml((p.achievements || []).join(" / ") || "未登録")}</p>`;
});
document.querySelector("#passwordForm").addEventListener("submit", async e => {
  e.preventDefault(); const msg = document.querySelector("#pageMessage");
  try { await updatePassword(auth.currentUser, document.querySelector("#newPassword").value); msg.textContent = "パスワードを変更しました。"; e.target.reset(); }
  catch (err) { msg.textContent = err.code === "auth/requires-recent-login" ? "安全のため再ログイン後に変更してください。" : "変更できませんでした。"; }
});
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function safeUrl(v){try{const u=new URL(v);return u.protocol==="https:"?u.href:"#";}catch{return "#";}}
