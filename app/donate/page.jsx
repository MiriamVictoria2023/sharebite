import Image from "next/image";

export default function DonatePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 space-y-12">
      {/* HERO + IMAGE */}
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Donate Food</h1>
          <p className="text-slate-600 mb-4 leading-relaxed">
            Have extra meals, groceries or supplies? Your donation can make a direct
            difference to a family, student, or shelter nearby. Sharebite helps 
            redirect good food from bins to plates.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Please provide accurate details so we can match your donation quickly and
            safely with someone who needs it.
          </p>
        </div>

        <div className="relative w-full h-72 rounded-3xl overflow-hidden shadow-md">
          <Image
            src="/images/donate-hero.jpg"
            alt="Volunteers sorting food donations"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* DONATION FORM */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 md:p-8 shadow-sm max-w-3xl">
        <h2 className="text-xl font-semibold mb-4">Donation Details</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Type of food (e.g. cooked meals, vegetables, bread)"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            type="text"
            placeholder="Approximate quantity (e.g. 10 meals, 5 kg)"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            type="text"
            placeholder="Pickup location"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            type="text"
            placeholder="Pickup time window (e.g. Today, 5–7 PM)"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <textarea
            rows={3}
            placeholder="Additional notes (allergies, packaging, storage, etc.)"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <button
            type="submit"
            className="rounded-full px-5 py-2.5 text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
          >
            Submit Donation
          </button>
        </form>
      </section>
    </div>
  );
}
