import Image from "next/image";

export default function RequestPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 space-y-12">
      {/* HERO + IMAGE */}
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Request Food Support</h1>
          <p className="text-slate-600 mb-4 leading-relaxed">
            If you&apos;re a family, student, or organization that needs support,
            Sharebite connects you with donors who have surplus food to share.
            There is no cost and no complicated paperwork.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Tell us a bit about your situation and what you need. We&apos;ll do our
            best to match you with donations available nearby.
          </p>
        </div>

        <div className="relative w-full h-72 rounded-3xl overflow-hidden shadow-md order-1 md:order-2">
          <Image
            src="/images/request-hero.jpg"
            alt="Family receiving food support"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* REQUEST FORM */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 md:p-8 shadow-sm max-w-3xl">
        <h2 className="text-xl font-semibold mb-4">Request Details</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your name / organization"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            type="text"
            placeholder="Location (area, city)"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <textarea
            rows={3}
            placeholder="What kind of food support do you need?"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            type="text"
            placeholder="Preferred date / time to receive food"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            type="text"
            placeholder="How many people need support? (approx.)"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <button
            type="submit"
            className="rounded-full px-5 py-2.5 text-sm font-semibold border border-emerald-600 text-emerald-700 hover:bg-emerald-50 transition-colors"
          >
            Submit Request
          </button>
        </form>
      </section>
    </div>
  );
}
