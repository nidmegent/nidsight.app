import { requireUser, getPublicProfile, logout } from "./auth.js";
requireUser(async (user, role) => {
  const p = await getPublicProfile(user.uid);
  document.querySelector("#displayName").textContent = p.displayName || user.email || "Member";
  document.querySelector("#memberMeta").textContent = `${p.division || "部門未設定"} ・ ${role}`;
  document.querySelector("#roleBadge").textContent = role;
  document.querySelectorAll('[data-role="admin"]').forEach(el => el.hidden = !["Admin","OWNER"].includes(role));
  document.querySelectorAll('[data-role="owner"]').forEach(el => el.hidden = role !== "OWNER");
});
document.querySelector("#logoutButton").addEventListener("click", logout);
