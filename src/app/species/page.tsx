import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Species Collection | SsShrimps",
  description:
    "Browse our premium Caridina and Neocaridina freshwater shrimp collection.",
};

const caridina = [
  {
    name: "Crystal Red Shrimp (CRS)",
    grade: "S - SSS",
    params: "pH 5.4-6.2 | TDS 100-120 | Temp 68-72°F",
    description:
      "The iconic red and white banded shrimp. Higher grades display thicker white coverage with intense red coloration. A must-have for serious collectors.",
    difficulty: "Intermediate",
  },
  {
    name: "Crystal Black Shrimp (CBS)",
    grade: "S - SSS",
    params: "pH 5.4-6.2 | TDS 100-120 | Temp 68-72°F",
    description:
      "The dark counterpart to the CRS. Deep black bands contrasted with crisp white create a striking visual. Same care requirements as Crystal Reds.",
    difficulty: "Intermediate",
  },
  {
    name: "Blue Bolt",
    grade: "Premium",
    params: "pH 5.4-6.2 | TDS 100-120 | Temp 68-72°F",
    description:
      "Stunning blue and white Taiwan Bee variety. Ranges from light sky blue to deep royal blue. One of the most sought-after varieties in the hobby.",
    difficulty: "Advanced",
  },
  {
    name: "Pinto Shrimp",
    grade: "Premium",
    params: "pH 5.4-6.2 | TDS 100-120 | Temp 68-72°F",
    description:
      "Unique spotted and patched patterns in red or black on white. Each shrimp is one-of-a-kind. Highly prized by collectors for their individuality.",
    difficulty: "Advanced",
  },
  {
    name: "Shadow Panda",
    grade: "Collector",
    params: "pH 5.4-6.2 | TDS 100-120 | Temp 68-72°F",
    description:
      "Dramatic black and white high-contrast pattern. A premium Taiwan Bee hybrid known for bold head markings and clean separation between colors.",
    difficulty: "Advanced",
  },
  {
    name: "Galaxy Fishbone",
    grade: "Collector",
    params: "pH 5.4-6.2 | TDS 100-120 | Temp 68-72°F",
    description:
      "Intricate fishbone pattern with galaxy-like speckled markings. Among the rarest patterns available. A true centerpiece for any Caridina tank.",
    difficulty: "Expert",
  },
];

const neocaridina = [
  {
    name: "Orange Eyed Red Demon",
    grade: "Premium",
    params: "pH 6.5-8.0 | TDS 150-250 | Temp 65-80°F",
    description:
      "Deep blood-red body accented by striking orange eyes that glow under aquarium lighting. A standout variety prized for the dramatic contrast between body and eye color.",
    difficulty: "Intermediate",
  },
  {
    name: "Fire Red",
    grade: "High Grade",
    params: "pH 6.5-8.0 | TDS 150-250 | Temp 65-80°F",
    description:
      "The gold standard of red Neocaridina. Intense, uniform red coverage from head to tail. Hardy, prolific, and endlessly rewarding for beginner and expert alike.",
    difficulty: "Beginner",
  },
  {
    name: "Red Rili",
    grade: "High Grade",
    params: "pH 6.5-8.0 | TDS 150-250 | Temp 65-80°F",
    description:
      "Distinctive red-and-clear banded pattern with a translucent midsection. Each shrimp displays a unique pattern, making them a favorite of pattern collectors.",
    difficulty: "Beginner",
  },
  {
    name: "Ultra Ocean Blue",
    grade: "Premium",
    params: "pH 6.5-8.0 | TDS 150-250 | Temp 65-80°F",
    description:
      "Deep, saturated ocean-blue coloration that borders on royal. Among the most vivid blue Neocaridina available. A showpiece for any planted aquarium.",
    difficulty: "Beginner",
  },
  {
    name: "Orange Eyed Blue Demon",
    grade: "Premium",
    params: "pH 6.5-8.0 | TDS 150-250 | Temp 65-80°F",
    description:
      "Deep blue body with captivating orange eyes. The contrast creates an almost otherworldly appearance. A rare and highly sought-after designer variety.",
    difficulty: "Intermediate",
  },
  {
    name: "Gold Dust",
    grade: "High Grade",
    params: "pH 6.5-8.0 | TDS 150-250 | Temp 65-80°F",
    description:
      "Shimmering pale gold body with a sparkling dusted appearance. Soft, elegant coloration that pairs beautifully with dark substrates and lush greenery.",
    difficulty: "Beginner",
  },
  {
    name: "Orange Hulk",
    grade: "Premium",
    params: "pH 6.5-8.0 | TDS 150-250 | Temp 65-80°F",
    description:
      "Vivid, fluorescent orange that truly glows under lighting. Larger-bodied than standard Neocaridina, hence the name. A true aquarium showstopper.",
    difficulty: "Beginner",
  },
  {
    name: "Orange Eyed Green Demon",
    grade: "Collector",
    params: "pH 6.5-8.0 | TDS 150-250 | Temp 65-80°F",
    description:
      "Rare dark green body with signature bright orange eyes. One of the most unique color combinations in the hobby. A prized centerpiece for serious collectors.",
    difficulty: "Intermediate",
  },
  {
    name: "Ultra Yellowback",
    grade: "High Grade",
    params: "pH 6.5-8.0 | TDS 150-250 | Temp 65-80°F",
    description:
      "Bright canary yellow with a bold golden stripe running down the back. Cheerful and energetic, they bring warmth and movement to any aquascape.",
    difficulty: "Beginner",
  },
];

function SpeciesCard({
  species,
}: {
  species: {
    name: string;
    grade: string;
    params: string;
    description: string;
    difficulty: string;
  };
}) {
  return (
    <div className="bg-surface border border-border rounded-sm p-6 card-hover">
      <div className="w-full h-44 bg-surface-light rounded-sm mb-5 flex items-center justify-center border border-border">
        <svg
          className="w-14 h-14 text-gold/30"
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

      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-[family-name:var(--font-playfair)] font-semibold text-foreground">
          {species.name}
        </h3>
      </div>

      <div className="flex gap-2 mb-3">
        <span className="text-xs px-2 py-0.5 bg-gold/10 text-gold border border-gold/20 rounded-sm">
          {species.grade}
        </span>
        <span className="text-xs px-2 py-0.5 bg-bronze/10 text-bronze border border-bronze/20 rounded-sm">
          {species.difficulty}
        </span>
      </div>

      <p className="text-silver/60 text-sm leading-relaxed mb-4">
        {species.description}
      </p>

      <p className="text-xs text-silver/40 font-mono">{species.params}</p>
    </div>
  );
}

export default function SpeciesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-12 px-4 bg-gradient-to-b from-surface to-background">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold mb-4">
            Species Collection
          </h1>
          <p className="text-silver/60 max-w-2xl mx-auto">
            Every shrimp in our collection is hand-selected for color, health,
            and grade. We maintain strict breeding lines to ensure you receive
            the highest quality specimens.
          </p>
        </div>
      </section>

      {/* Caridina */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold mb-2">
              Caridina
            </h2>
            <p className="text-silver/60">
              Premium species requiring specialized water parameters. Ideal for
              experienced hobbyists seeking rare and collectible varieties.
              Require remineralized RO/DI water and buffering substrate.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {caridina.map((species) => (
              <SpeciesCard key={species.name} species={species} />
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-xs mx-auto border-t border-gold/20" />

      {/* Neocaridina */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold mb-2">
              Neocaridina
            </h2>
            <p className="text-silver/60">
              Hardy and colorful species perfect for beginners and planted tank
              enthusiasts. Thrive in a wide range of water parameters and breed
              readily in stable conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {neocaridina.map((species) => (
              <SpeciesCard key={species.name} species={species} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
