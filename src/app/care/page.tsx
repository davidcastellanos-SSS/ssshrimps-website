import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Care Guides | SsShrimps",
  description:
    "Expert care guides for Caridina and Neocaridina freshwater shrimp. Water parameters, feeding, breeding, and tank setup.",
};

const guides = [
  {
    title: "Neocaridina Care Guide",
    subtitle: "The Perfect Beginner Shrimp",
    sections: [
      {
        heading: "Water Parameters",
        content:
          "Neocaridina thrive in a wide range of parameters, making them ideal for beginners. Target pH 6.5-8.0, TDS 150-250, GH 6-8, KH 2-4, and temperature 65-80°F. Tap water is usually suitable after dechlorination. Stability is more important than hitting exact numbers.",
      },
      {
        heading: "Tank Setup",
        content:
          "A 5-gallon tank is the minimum, but 10+ gallons is recommended for a stable colony. Use an inert substrate like sand or gravel. Add plenty of live plants — Java Moss, Java Fern, and Anubias are excellent choices. A sponge filter provides gentle flow and a surface for biofilm grazing.",
      },
      {
        heading: "Feeding",
        content:
          "Neocaridina are not picky eaters. Feed a varied diet of quality shrimp pellets, blanched vegetables (spinach, zucchini), and occasional protein-rich foods. Feed sparingly — what they can consume in 2 hours, 3-4 times per week. They will also graze on biofilm and algae naturally.",
      },
      {
        heading: "Breeding",
        content:
          "Neocaridina breed readily in stable conditions. Females carry eggs for about 30 days before releasing fully formed shrimplets. No special intervention is needed — just maintain water quality and provide plenty of hiding spots for juveniles. A mature colony can grow rapidly.",
      },
    ],
  },
  {
    title: "Caridina Care Guide",
    subtitle: "For the Dedicated Hobbyist",
    sections: [
      {
        heading: "Water Parameters",
        content:
          "Caridina require specific acidic, soft water conditions. Target pH 5.4-6.2, TDS 100-120, GH 4-6, KH 0-1, and temperature 68-72°F. Use remineralized RO/DI water with a Caridina-specific remineralizer. Never use tap water directly.",
      },
      {
        heading: "Tank Setup",
        content:
          "Use an active buffering substrate (ADA Amazonia, SL-Aqua, or similar) to maintain the low pH required. A 10+ gallon tank is recommended for parameter stability. Dense planting with mosses is essential. Use a sponge filter or gentle HOB. Avoid CO2 injection in shrimp-only tanks.",
      },
      {
        heading: "Feeding",
        content:
          "Feed high-quality Caridina-specific foods. Rotate between mineral-rich and protein-rich foods throughout the week. Snowflake food and mulberry leaves make excellent supplemental foods. Feed less frequently than Neocaridina — 2-3 times per week is sufficient.",
      },
      {
        heading: "Breeding",
        content:
          "Caridina breed more slowly than Neocaridina, with smaller broods. Stable, pristine water quality is essential for successful breeding. Berried females should not be disturbed. Expect 15-25 shrimplets per brood. Selective breeding for pattern and color quality takes patience.",
      },
    ],
  },
  {
    title: "Acclimation Guide",
    subtitle: "Ensuring a Safe Arrival",
    sections: [
      {
        heading: "Drip Acclimation Method",
        content:
          "Float the sealed bag in your tank for 15 minutes to equalize temperature. Open the bag and pour the shrimp and water into a clean container. Using airline tubing with a knot or valve, start a slow drip from your tank — about 2-3 drops per second. Continue for 1-2 hours until the water volume has tripled.",
      },
      {
        heading: "Transfer",
        content:
          "Using a soft mesh net, gently transfer the shrimp to your tank. Discard the acclimation water — never pour shipping water into your aquarium. Dim the lights for the first few hours to reduce stress. It is normal for shrimp to hide for 24-48 hours after introduction.",
      },
      {
        heading: "First Week",
        content:
          "Do not feed for the first 24 hours. Offer a small amount of food on day 2 and monitor consumption. Avoid water changes for the first week unless parameters are off. Watch for signs of stress: lethargy, color loss, or erratic swimming. Most losses occur in the first 48 hours.",
      },
    ],
  },
];

export default function CarePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-12 px-4 bg-gradient-to-b from-surface to-background">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold mb-4">
            Care Guides
          </h1>
          <p className="text-silver/60 max-w-2xl mx-auto">
            Everything you need to know to keep your shrimp healthy and
            thriving. From water parameters to breeding, we have got you
            covered.
          </p>
        </div>
      </section>

      {/* Guides */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-16">
          {guides.map((guide) => (
            <article key={guide.title}>
              <div className="mb-8 pb-4 border-b border-gold/20">
                <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold mb-1">
                  {guide.title}
                </h2>
                <p className="text-bronze text-sm tracking-wide">
                  {guide.subtitle}
                </p>
              </div>

              <div className="space-y-8">
                {guide.sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="text-lg font-semibold text-foreground mb-3">
                      {section.heading}
                    </h3>
                    <p className="text-silver/70 leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
