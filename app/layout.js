// app/layout.js
import "./globals.css";
import Link from "next/link";


export const metadata = {
  title: "Sharebite",
  description: "Community food sharing platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-slate-900">
        {/* NAVBAR – visible on all pages */}
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-200">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
            <div className="text-lg font-bold tracking-tight">
              <Link href="/">Sharebite</Link>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link href="/about" className="hover:text-emerald-600 transition-colors">
                About
              </Link>
              <Link href="/works" className="hover:text-emerald-600 transition-colors">
                Works
              </Link>
              <Link href="/impact" className="hover:text-emerald-600 transition-colors">
                How it Impact
              </Link>
              <Link href="/contact" className="hover:text-emerald-600 transition-colors">
                Contact
              </Link>
              <Link href="/faq" className="hover:text-emerald-600 transition-colors">
                FAQ
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              {/* ✅ buttons go to their own pages */}
              <Link
                href="/donate"
                className="rounded-full px-4 py-2 text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
              >
                Donate Food
              </Link>
              <Link
                href="/request"
                className="hidden sm:inline-block rounded-full px-4 py-2 text-sm font-semibold border border-emerald-600 text-emerald-700 hover:bg-emerald-50 transition-colors"
              >
                Request Food
              </Link>
              
              <Link
                href="/login"
                className="rounded-full px-4 py-2 text-sm font-semibold border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="rounded-full px-4 py-2 text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
              >
                Sign up
              </Link>
            </div>
          </div>
                   
        </header>

        <main className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-gray-50">
          <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Sharebite. All rights reserved.</p>
            <p>Built with Next.js &amp; Tailwind CSS.</p>
          </div>
        </footer>
       
      </body>
    </html>
  );
}
