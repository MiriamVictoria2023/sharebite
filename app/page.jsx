import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 space-y-20">
      {/* HERO */}
      <section className="grid gap-10 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Connecting food with people who need it most.
          </h1>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Sharebite helps restaurants, households and organizations donate extra
            food safely while making it easy for communities to request meals with dignity.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/donate"
              className="rounded-full px-5 py-2.5 text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
            >
              Donate Food
            </Link>
            <Link
              href="/request"
              className="rounded-full px-5 py-2.5 text-sm font-semibold border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors"
            >
              Request Food
            </Link>
          </div>
        </div>

        <div className="relative w-full h-80 rounded-3xl overflow-hidden shadow-md">
          <Image
            src="/images/home-hero.jpg"
            alt="People sharing food"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 grid md:grid-cols-4 gap-4">
        <Stat label="Meals Shared" value="1,250+" />
        <Stat label="Communities" value="35" />
        <Stat label="Donors" value="120+" />
        <Stat label="Requests Served" value="900+" />
      </section>

      {/* SHORT LINKS */}
      <section className="grid gap-6 md:grid-cols-3">
        <HomeCard
          href="/about"
          title="About Sharebite"
          body="Learn how Sharebite connects surplus food with local communities."
        />
        <HomeCard
          href="/works"
          title="How it Works"
          body="See the simple three–step process for donors and recipients."
        />
        <HomeCard
          href="/impact"
          title="Community Impact"
          body="Discover how Sharebite reduces waste and supports families."
        />
      </section>

      {/* COMMUNITY IMAGE STRIP */}
      <section className="grid gap-8 md:grid-cols-2 items-center">
        <div className="relative w-full h-64 rounded-3xl overflow-hidden shadow-md">
          <Image
            src="/images/home-community.jpg"
            alt="Happy community"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Built for real communities
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Sharebite is designed for neighborhoods, students, shelters and families.
            Anyone with extra food can share it. Anyone who needs support can ask
            for it—no complicated forms or confusing processes.
          </p>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-slate-500 text-sm">{label}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
    </div>
  );
}

function HomeCard({ href, title, body }) {
  return (
    <Link
      href={href}
      className="rounded-2xl bg-white border border-slate-200 p-5 hover:shadow-sm transition-shadow"
    >
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-slate-600">{body}</p>
    </Link>
  );
}
