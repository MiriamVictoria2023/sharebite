import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const JWT_SECRET= process.env.JWT_SECRET || "dev-secret-change-me";
// Simple in-memory "database"
export const users = [
  {
    id: "1",
    name: "Sharebite Admin",
    email: "admin@sharebite.com",
    passwordHash: bcrypt.hashSync("Admin123!", 10),
    role: "admin",
  },
];

export function isValidEmail(email){
  if(!email||typeof email!== "string") return false;
  const s= email.trim().toLowerCase();
  const re= /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/i;
  return re.test(s);

  
}
export async function addUser({ name, email, password, role }) {
  email=(email||"").trim().toLowerCase();
  if(!name||!email||!password){
    throw new Error("Name,email and password are required.");
  }
  if(!isValidEmail(email)){
    throw new Error("Please enter a valid email address.");
  }
  const existing = users.find((u) => u.email === email);
  if (existing) throw new Error("Email already exists");

  const hash = await bcrypt.hash(password, 10);
  const user = {
    id: Date.now().toString(),
    name,
    email,
    passwordHash: hash,
    role,
  };
  users.push(user);
  return user;
}

export async function validateUser(email, password) {
  const user = users.find((u) => u.email === email);
  if (!user) return null;

  const match = await bcrypt.compare(password, user.passwordHash);
  return match ? user : null;
}

export function createToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}
