// app/signup/page.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Same regex as server for consistent UX
  const emailRegex = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/i;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const name = form.get("name")?.toString().trim();
    const email = form.get("email")?.toString().trim().toLowerCase();
    const password = form.get("password")?.toString();
    const role = form.get("role")?.toString();

    if (!name || !email || !password) {
      setError("Please fill all required fields.");
      return;
    }

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || "Signup failed.");
        setLoading(false);
        return;
      }

      // success -> redirect to login
      router.push("/login?success=registered");
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5"
        noValidate
      >
        <h1 className="text-2xl font-bold text-center mb-2">Create an account</h1>
        <p className="text-xs text-center text-slate-500 mb-2">
          Choose your role to personalize your Sharebite experience.
        </p>

        {error && (
          <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl p-3">
            {error}
          </div>
        )}

        <input
          type="text"
          name="name"
          placeholder="Full name"
          className="w-full px-4 py-2 rounded-xl border border-slate-300"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email address"
          className="w-full px-4 py-2 rounded-xl border border-slate-300"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full px-4 py-2 rounded-xl border border-slate-300"
          minLength={6}
          required
        />

        <div className="text-sm">
          <p className="mb-1 font-medium text-slate-700">I am signing up as:</p>
          <div className="flex gap-3">
            <label className="flex items-center gap-1 text-xs">
              <input type="radio" name="role" value="donor" defaultChecked />
              <span>Donor</span>
            </label>
            <label className="flex items-center gap-1 text-xs">
              <input type="radio" name="role" value="recipient" />
              <span>Recipient</span>
            </label>
            <label className="flex items-center gap-1 text-xs">
              <input type="radio" name="role" value="admin" />
              <span>Admin</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full px-4 py-2 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition"
        >
          {loading ? "Creating…" : "Sign up"}
        </button>

        <p className="text-center text-xs text-slate-500">
          Already have an account?{" "}
          <a href="/login" className="text-emerald-600 hover:underline">
            Login here
          </a>
        </p>
      </form>
    </div>
  );
}
