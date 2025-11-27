import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 space-y-16">
      {/* HERO + IMAGE */}
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-slate-600 mb-4 leading-relaxed">
            Have questions, want to volunteer, or interested in partnering with
            Sharebite? We&apos;d love to hear from you. Our team is here to help
            donors, community partners and families make the most of the platform.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Use the form below to send us a message and we&apos;ll get back to you
            as soon as we can.
          </p>
        </div>

        <div className="relative w-full h-72 rounded-3xl overflow-hidden shadow-md">
          <Image
            src="/images/contact-new.jpg"
            alt="People discussing and collaborating"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="grid md:grid-cols-[1.2fr,1fr] gap-10 items-start">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-8 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Send us a message</h2>
          <form className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="text"
                placeholder="Full name"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <input
              type="text"
              placeholder="Subject"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />

            <textarea
              rows={5}
              placeholder="Your message"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />

            <button
              type="submit"
              className="rounded-full px-5 py-2.5 text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* OTHER CONTACT INFO / TEAM */}
        <div className="space-y-5">
          <div className="relative w-full h-[260px] md:h-[200px] lg:h-[360px] rounded-3xl overflow-hidden shadow-md">
            <Image
              src="/images/contact-team-new.jpg"
              alt="Sharebite support team"
              fill
              className="object-cover"
            />
          </div>

          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-5 space-y-3 text-sm text-slate-700">
            <div>
              <p className="font-semibold mb-1">Email</p>
              <p>support@sharebite.com</p>
            </div>
            <div>
              <p className="font-semibold mb-1">Partnerships</p>
              <p>partners@sharebite.com</p>
            </div>
            <div>
              <p className="font-semibold mb-1">Location</p>
              <p>Delhi, India </p>
            </div>
            <div>
              <p className="font-semibold mb-1">Typical response time</p>
              <p>Within 1–2 business days</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
