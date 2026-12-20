import { requireUser } from "./auth.js";
requireUser((user, role) => { if (role !== "OWNER") location.replace("index.html"); });
