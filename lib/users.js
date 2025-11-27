// lib/users.js
import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(USERS_FILE)) {
    // create default admin user
    const adminHash = bcrypt.hashSync("Admin123!", 10);
    const initial = [
      {
        id: "1",
        name: "Sharebite Admin",
        email: "admin@sharebite.com",
        passwordHash: adminHash,
        role: "admin",
        createdAt: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(USERS_FILE, JSON.stringify(initial, null, 2), "utf8");
  }
}

export function readUsers() {
  ensureDataDir();
  const raw = fs.readFileSync(USERS_FILE, "utf8");
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function writeUsers(users) {
  ensureDataDir();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}

export function findUserByEmail(email) {
  const users = readUsers();
  return users.find((u) => u.email.toLowerCase() === (email || "").toLowerCase());
}

export function addUser({ name, email, password, role }) {
  const users = readUsers();
  const existing = users.find((u) => u.email.toLowerCase() === (email || "").toLowerCase());
  if (existing) throw new Error("Email already exists");

  const hash = bcrypt.hashSync(password, 10);
  const user = {
    id: Date.now().toString(),
    name,
    email: (email || "").toLowerCase(),
    passwordHash: hash,
    role: role || "recipient",
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  writeUsers(users);
  return user;
}

export async function validateUser(email, password) {
  const user = findUserByEmail(email);
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  return ok ? user : null;
}
