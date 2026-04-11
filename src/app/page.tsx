import Image from "next/image";
import Link from "next/link";

const featuredSpecies = [
  {
    name: "Crystal Red Shrimp",
    type: "Caridina",
    description:
      "Striking red and white banding. A crown jewel of the shrimp hobby, prized for their vivid contrast and grading potential.",
    difficulty: "Intermediate",
    color: "Red / White",
  },
  {
    name: "Cherry Shrimp",
    type: "Neocaridina",
    description:
      "The perfect beginner shrimp. Hardy, prolific, and available in stunning red coloration. A staple of every planted tank.",
    difficulty: "Beginner",
    color: "Deep Red",
  },
  {
    name: "Blue Bolt Shrimp",
    type: "Caridina",
    description:
      "Ethereal blue and white coloring that commands attention. A premium variety for collectors seeking something extraordinary.",
    difficulty: "Advanced",
    color: "Blue / White",
  },
  {
    name: "Orange Sakura",
    type: "Neocaridina",
    description:
      "Vibrant orange that glows against dark substrates and green plants. Hardy and a prolific breeder in stable conditions.",
    difficulty: "Beginner",
    color: "Vivid Orange",
  },
];

const guarantees = [
  {
    title: "Live Arrival Guarantee",
    description:
      "Every shipment is backed by our promise. If they don't arrive alive and healthy, we make it right.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Hand-Selected Quality",
    description:
      "Every shrimp is individually inspected for health, color, and grade before leaving our facility.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    title: "Expert Packaging",
    description:
      "Insulated boxes, breather bags, and heat/cold packs ensure your shrimp arrive stress-free in any season.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    title: "Nationwide Shipping",
    description:
      "We ship live shrimp across the US with priority overnight and express options year-round.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-surface to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(197,164,78,0.08)_0%,_transparent_70%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="mb-8">
            <Image
              src="/logo.png"
              alt="SsShrimps Crest"
              width={340}
              height={340}
              quality={100}
              unoptimized
              className="mx-auto drop-shadow-[0_0_40px_rgba(197,164,78,0.35)] [filter:contrast(1.15)_saturate(1.1)_brightness(1.05)_drop-shadow(0_0_40px_rgba(197,164,78,0.35))]"
              priority
            />
          </div>

          <h1 className="text-5xl sm:text-7xl font-[family-name:var(--font-playfair)] font-bold mb-6 text-gradient-gold">
            SsShrimps
          </h1>

          <p className="text-xl sm:text-2xl text-silver/80 mb-2 font-light tracking-wide">
            Premium Freshwater Shrimp
          </p>

          <p className="text-sm tracking-[0.3em] text-bronze/80 uppercase mb-6 font-[family-name:var(--font-playfair)]">
            &mdash; Established 2026 &mdash;
          </p>

          <p className="text-silver/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Hand-selected Caridina and Neocaridina shrimp, raised with care and
            shipped to your door. Elevate your aquarium with the finest
            specimens available.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/species"
              className="px-8 py-3 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-background font-semibold rounded-sm tracking-wide hover:opacity-90 transition-opacity"
            >
              View Collection
            </Link>
            <Link
              href="/care"
              className="px-8 py-3 border border-gold/40 text-gold hover:bg-gold/10 rounded-sm tracking-wide transition-colors"
            >
              Care Guides
            </Link>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-xs mx-auto border-t border-gold/20" />

      {/* Featured Species */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold mb-4">
              Featured Species
            </h2>
            <p className="text-silver/60 max-w-xl mx-auto">
              From beginner-friendly Neocaridina to collector-grade Caridina, we
              offer only the finest specimens.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSpecies.map((species) => (
              <div
                key={species.name}
                className="bg-surface border border-border rounded-sm p-6 card-hover"
              >
                <div className="w-full h-48 bg-surface-light rounded-sm mb-5 flex items-center justify-center border border-border">
                  <svg
                    className="w-16 h-16 text-gold/30"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>

                <span className="text-xs uppercase tracking-wider text-bronze font-semibold">
                  {species.type}
                </span>
                <h3 className="text-lg font-[family-name:var(--font-playfair)] font-semibold text-foreground mt-1 mb-2">
                  {species.name}
                </h3>
                <p className="text-silver/60 text-sm leading-relaxed mb-4">
                  {species.description}
                </p>

                <div className="flex justify-between text-xs text-silver/50">
                  <span>Difficulty: {species.difficulty}</span>
                  <span>{species.color}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/species"
              className="text-gold hover:text-gold-light transition-colors tracking-wide text-sm uppercase"
            >
              View All Species &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-xs mx-auto border-t border-gold/20" />

      {/* Guarantees */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold mb-4">
              The SsShrimps Promise
            </h2>
            <p className="text-silver/60 max-w-xl mx-auto">
              We hold ourselves to the highest standard because your aquarium
              deserves nothing less.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {guarantees.map((item) => (
              <div key={item.title} className="text-center p-6">
                <div className="text-gold mb-4 flex justify-center">
                  {item.icon}
                </div>
                <h3 className="text-foreground font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-silver/60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-surface">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold mb-6">
            Ready to Elevate Your Tank?
          </h2>
          <p className="text-silver/60 mb-10 leading-relaxed">
            Browse our collection of premium Caridina and Neocaridina shrimp.
            Every specimen is hand-selected for color, health, and grade.
          </p>
          <Link
            href="/species"
            className="inline-block px-10 py-4 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-background font-semibold rounded-sm tracking-wide hover:opacity-90 transition-opacity"
          >
            Shop the Collection
          </Link>
        </div>
      </section>
    </>
  );
}
