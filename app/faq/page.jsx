export default function FAQPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 space-y-10">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Help & FAQ</h1>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold">For Donors</h2>
        <div className="space-y-3 text-sm text-slate-700">
          <Q title="What kind of food can I donate?">
            You can donate freshly cooked meals, packaged food, or groceries,
            as long as they follow basic food-safety guidelines and are within
            their safe consumption dates.
          </Q>
          <Q title="How is my donation matched?">
            Sharebite matches your donation based on location, quantity, timing
            and the needs of nearby recipients or organizations.
          </Q>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold">For Recipients</h2>
        <div className="space-y-3 text-sm text-slate-700">
          <Q title="Do I have to pay for food from Sharebite?">
            No. Donations listed on Sharebite are shared free of charge.
          </Q>
          <Q title="How do I know if my request is approved?">
            In a full implementation, you would receive notifications and see
            status updates in your dashboard when a donor matches with your request.
          </Q>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold">Food safety & sustainability</h2>
        <div className="space-y-3 text-sm text-slate-700">
          <Q title="How does Sharebite handle food safety?">
            Donors are encouraged to follow local food-safety guidelines,
            label allergens clearly, and only share food that is safe to eat.
          </Q>
          <Q title="Why is reducing food waste important?">
            Redirecting surplus food reduces environmental impact, saves the
            resources used to produce that food, and helps communities in need.
          </Q>
        </div>
      </section>
    </div>
  );
}

function Q({ title, children }) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-4">
      <p className="font-semibold mb-1">{title}</p>
      <p>{children}</p>
    </div>
  );
}
