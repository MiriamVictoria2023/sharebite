export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h1 className="text-2xl font-bold text-center mb-2">Forgot password</h1>
        <p className="text-xs text-slate-500 text-center mb-4">
          Enter your email address and we&apos;ll send you a link to reset your password.
          (In this project version, this is a simulated step for documentation.)
        </p>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="Your email address"
            className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 outline-none"
            required
          />
          <button
            type="submit"
            className="w-full px-4 py-2 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition"
          >
            Send reset link
          </button>
        </form>
      </div>
    </div>
  );
}
