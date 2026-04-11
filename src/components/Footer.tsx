import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="SsShrimps Logo"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="text-xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold">
                SsShrimps
              </span>
            </div>
            <p className="text-silver/70 text-sm leading-relaxed">
              Premium freshwater shrimp for the discerning aquarist.
              Hand-selected Caridina and Neocaridina shipped nationwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">
              Explore
            </h3>
            <ul className="space-y-2">
              {["Species", "Care Guides", "About", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-silver/70 hover:text-gold transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Species */}
          <div>
            <h3 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">
              Species
            </h3>
            <ul className="space-y-2">
              {[
                "Caridina",
                "Neocaridina",
                "Crystal Red",
                "Cherry Shrimp",
              ].map((item) => (
                <li key={item}>
                  <span className="text-silver/70 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">
              Get in Touch
            </h3>
            <ul className="space-y-2 text-silver/70 text-sm">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold transition-colors"
                >
                  Contact Form
                </Link>
              </li>
              <li>Shipping Nationwide</li>
              <li>Live Arrival Guarantee</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-silver/50 text-xs">
            &copy; {new Date().getFullYear()} SsShrimps. All rights reserved.
          </p>
          <p className="text-silver/50 text-xs tracking-widest uppercase">
            Established 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
