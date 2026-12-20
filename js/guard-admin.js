import { requireUser } from "./auth.js";
requireUser((user, role) => { if (!["Admin","OWNER"].includes(role)) location.replace("index.html"); });
