import Image from "next/image";

export default function WorksPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 space-y-16">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
        How <span className="text-emerald-600">Sharebite</span> Works
      </h1>

      {/* THREE STEPS WITH IMAGES */}
      <section className="grid md:grid-cols-3 gap-8">
        <StepCard
          image="/images/works-donation.jpg"
          title="1. Donors List Food"
          body="Restaurants, homes and organizations quickly list the extra food they have: type, quantity and pickup time window."
        />
        <StepCard
          image="/images/works-matching.jpg"
          title="2. Requests Are Matched"
          body="Individuals and NGOs submit requests. Sharebite matches them with nearby donations that fit their needs."
        />
        <StepCard
          image="/images/works-delivery.jpg"
          title="3. Pickup or Delivery"
          body="Once matched, both sides see clear instructions for pickup or community delivery points."
        />
      </section>

      {/* FROM SURPLUS TO SMILES – NOW WITH IMAGE */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 md:p-8 shadow-sm grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-2xl font-semibold mb-4">From surplus to smiles</h2>
          <ol className="space-y-4 text-sm text-slate-700">
            <li>
              <span className="font-semibold">Donors create a listing:</span> they
              describe what kind of food they have, how much is available, and when it
              can be collected.
            </li>
            <li>
              <span className="font-semibold">Requests are submitted:</span> households,
              students or organizations describe what they need and where they are
              located.
            </li>
            <li>
              <span className="font-semibold">Smart matching:</span> Sharebite suggests
              the best matches based on distance, quantity and timing.
            </li>
            <li>
              <span className="font-semibold">Safe handover:</span> pickup details are
              shared, and both sides follow simple food-safety guidelines.
            </li>
          </ol>
        </div>

        <div className="relative w-full h-52 md:h-60 lg:h-64 rounded-2xl overflow-hidden">
          <Image
            src="/images/works-flow.jpg"
            alt="Illustration of the Sharebite food sharing flow"
            fill
            className="object-cover object-center"
            priority={false}
          />
        </div>
      </section>
    </div>
  );
}

function StepCard({ image, title, body }) {
  return (
    <div className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm">
      <div className="relative h-40 w-full">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <div className="p-5">
        <h2 className="font-semibold text-lg mb-2">{title}</h2>
        <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
      </div>
    </div>
  );
}
