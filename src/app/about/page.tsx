import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About | SsShrimps",
  description:
    "Learn about SsShrimps — our story, our mission, and our commitment to premium freshwater shrimp.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-12 px-4 bg-gradient-to-b from-surface to-background">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold mb-4">
            About SsShrimps
          </h1>
          <p className="text-silver/60 max-w-2xl mx-auto">
            Passion for the hobby. Dedication to quality. Respect for the craft.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
            <div className="md:w-1/3 flex justify-center">
              <Image
                src="/logo.png"
                alt="SsShrimps Crest"
                width={220}
                height={220}
                className="drop-shadow-[0_0_20px_rgba(197,164,78,0.2)]"
              />
            </div>
            <div className="md:w-2/3">
              <h2 className="text-2xl font-[family-name:var(--font-playfair)] font-bold text-foreground mb-4">
                Our Story
              </h2>
              <p className="text-silver/70 leading-relaxed mb-4">
                SsShrimps was born from a deep passion for the freshwater shrimp
                hobby. What started as a personal collection of Cherry Shrimp
                quickly grew into an obsession with the incredible diversity of
                Caridina and Neocaridina species.
              </p>
              <p className="text-silver/70 leading-relaxed">
                Today, we maintain carefully curated breeding colonies of both
                beginner-friendly Neocaridina and premium collector-grade
                Caridina. Every shrimp that leaves our facility is hand-selected,
                health-checked, and packaged with the same care we would want for
                our own tanks.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface border border-border rounded-sm p-8">
              <div className="text-gold mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-foreground font-semibold mb-2">Quality First</h3>
              <p className="text-silver/60 text-sm leading-relaxed">
                We never cut corners. From water quality in our breeding tanks to
                the packaging materials we use for shipping, every detail matters.
              </p>
            </div>

            <div className="bg-surface border border-border rounded-sm p-8">
              <div className="text-gold mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-foreground font-semibold mb-2">
                Passion Driven
              </h3>
              <p className="text-silver/60 text-sm leading-relaxed">
                This is not just a business — it is a hobby we love. That passion
                shows in the health and quality of every shrimp we produce.
              </p>
            </div>

            <div className="bg-surface border border-border rounded-sm p-8">
              <div className="text-gold mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-foreground font-semibold mb-2">
                Community Focused
              </h3>
              <p className="text-silver/60 text-sm leading-relaxed">
                We are here to help you succeed. Whether you are a first-time
                keeper or a seasoned breeder, we are always happy to share
                knowledge and support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Info */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold mb-8 text-center">
            Shipping & Guarantees
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-foreground font-semibold mb-3">
                Live Arrival Guarantee
              </h3>
              <p className="text-silver/60 text-sm leading-relaxed">
                We guarantee that your shrimp arrive alive and healthy. In the
                rare event of DOA (dead on arrival), contact us within 2 hours
                of delivery with photo documentation and we will reship or
                refund at our discretion.
              </p>
            </div>
            <div>
              <h3 className="text-foreground font-semibold mb-3">
                Packaging
              </h3>
              <p className="text-silver/60 text-sm leading-relaxed">
                Every order is packed in insulated boxes with breather bags and
                appropriate heat or cold packs based on the season and
                destination weather. We ship Monday through Wednesday to avoid
                weekend delays.
              </p>
            </div>
            <div>
              <h3 className="text-foreground font-semibold mb-3">
                Shipping Options
              </h3>
              <p className="text-silver/60 text-sm leading-relaxed">
                We offer USPS Priority Mail and UPS Next Day Air for all live
                shrimp shipments. Shipping times and costs vary by location.
                Free shipping on qualifying orders.
              </p>
            </div>
            <div>
              <h3 className="text-foreground font-semibold mb-3">
                Weather Policy
              </h3>
              <p className="text-silver/60 text-sm leading-relaxed">
                We monitor weather conditions closely and may delay shipments if
                extreme temperatures threaten the safety of your shrimp. We will
                always notify you and reschedule at the earliest safe date.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
