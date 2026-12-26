import bcrypt from "bcryptjs";
import { AuthUser } from "../types";

// Demo accounts only. Do not use these in a real deployment.
const password = bcrypt.hashSync("demo123", 10);

export const demoUsers: AuthUser[] = [
  { id: "u-analyst", name: "Demo Analyst", email: "analyst@truthguard.ai", role: "analyst", password },
  { id: "u-reviewer", name: "Demo Reviewer", email: "reviewer@truthguard.ai", role: "reviewer", password },
  { id: "u-admin", name: "Demo Admin", email: "admin@truthguard.ai", role: "admin", password },
];
