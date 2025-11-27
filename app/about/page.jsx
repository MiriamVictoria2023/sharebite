import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 space-y-20">
      {/* HERO SECTION */}
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-emerald-600">Sharebite</span>
          </h1>
          <p className="text-slate-600 leading-relaxed mb-4">
            Sharebite is a community-driven platform dedicated to connecting 
            food with individuals and organizations that need it the most. Our mission 
            is to reduce food waste, support vulnerable communities, and make food 
            sharing simple, safe, and accessible.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Founded with the belief that no meal should go to waste, Sharebite aims 
            to bridge the gap between donors and recipients by offering a transparent, 
            easy-to-use system that promotes dignity, sustainability, and collaboration.
          </p>
        </div>

        <div className="relative w-full h-80 rounded-3xl overflow-hidden shadow-md">
          <Image
            src="/images/about-hero.jpg"
            alt="Food donation community"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative w-full h-72 rounded-3xl overflow-hidden shadow-md">
          <Image
            src="/images/about-volunteers.jpg"
            alt="Community volunteers"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-slate-600 leading-relaxed">
            Sharebite began as a small initiative to help local communities reduce 
            food waste and support families facing food insecurity. What started as 
            a neighborhood project quickly grew into a unified platform powered by 
            volunteers, NGOs, restaurants, households, and everyday people who want 
            to make a difference.
          </p>
        </div>
      </section>
    </div>

    
  );
}
