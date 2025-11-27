import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET||"dev-secret";

export default async function DashboardPage() {
  // cookies() is async in your setup, so we await it
  const cookieStore = await cookies();
  const token = cookieStore.get("authToken")?.value;

  // If no token at all, force login
  if (!token) {
    redirect("/login");
  }

  // Default values in case decoding fails
  let role = "user";
  let name = "Sharebite User";

  // Try to decode JWT payload WITHOUT jsonwebtoken
  try {
    const parts = token.split(".");
    if (parts.length === 3) {
      const payload = JSON.parse(
        Buffer.from(parts[1], "base64").toString("utf8")
      );
      role = payload.role || role;
      name = payload.name || payload.email || name;
    }
  } catch {
    // If anything goes wrong, fall back to defaults
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-1">
            {role === "admin"
              ? "Admin Dashboard"
              : role === "donor"
              ? "Donor Dashboard"
              : role === "recipient"
              ? "Recipient Dashboard"
              : "User Dashboard"}
          </h1>
          <p className="text-slate-600 text-sm md:text-base">
            Welcome, {name}. Role:{" "}
            <span className="font-semibold">{role}</span>
          </p>
        </div>
      </section>

      <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
        <p className="text-sm text-slate-600">
          This is your personalized dashboard. Here you would see donations,
          requests, and impact based on your role.
        </p>
      </div>
    </div>
  );
  
}
