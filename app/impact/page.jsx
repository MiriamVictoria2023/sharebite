import Image from "next/image";

export default function ImpactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 space-y-20">
      <h1 className="text-4xl md:text-5xl font-bold mb-10 text-center">
        How Sharebite <span className="text-emerald-600">Impacts the Community</span>
      </h1>

      {/* IMPACT CARDS WITH LOCAL IMAGES */}
      <section className="grid md:grid-cols-3 gap-10">
        {/* Card 1 */}
        <div className="rounded-3xl overflow-hidden border border-emerald-100 bg-white shadow-md">
          <div className="relative h-40 w-full">
            <Image
              src="/images/impact-waste.jpg"
              alt="Reduced food waste"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6">
            <h2 className="font-semibold text-xl mb-2">Less Food Waste</h2>
            <p className="text-slate-600 leading-relaxed">
              Meals are redirected from being discarded to feeding people in need.
              This reduces environmental waste and maximizes the impact of every donation.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="rounded-3xl overflow-hidden border border-indigo-100 bg-white shadow-md">
          <div className="relative h-40 w-full">
            <Image
              src="/images/impact-families.jpg"
              alt="Families receiving support"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6">
            <h2 className="font-semibold text-xl mb-2">Supporting Families</h2>
            <p className="text-slate-600 leading-relaxed">
              Vulnerable families, students, shelters, and individuals gain access to
              fresh meals during tough times — without unnecessary barriers or
              complicated procedures.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="rounded-3xl overflow-hidden border border-amber-100 bg-white shadow-md">
          <div className="relative h-40 w-full">
            <Image
              src="/images/impact-community.jpg"
              alt="Stronger communities"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6">
            <h2 className="font-semibold text-xl mb-2">Stronger Communities</h2>
            <p className="text-slate-600 leading-relaxed">
              Sharebite brings together donors, volunteers, NGOs and communities —
              strengthening local networks built on kindness, empathy, and shared purpose.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM SECTION – also LOCAL IMAGE */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative w-full h-80 rounded-3xl overflow-hidden shadow-md">
          <Image
            src="/images/impact-people-new.jpg"   // add this file too
            alt="Community impact"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-4">Why Our Impact Matters</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Every meal donated helps a neighbor. Every request answered brings relief.
            Every volunteer and donor contributes to breaking the cycle of hunger and
            food waste.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Sharebite isn’t just a platform — it’s a movement that empowers communities
            to take care of one another, supporting dignity, sustainability, and real
            human connection.
          </p>
        </div>
      </section>
    </div>
  );
}
