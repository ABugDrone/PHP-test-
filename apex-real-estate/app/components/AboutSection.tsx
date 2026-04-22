import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="glass-card overflow-hidden aspect-square max-w-md mx-auto lg:mx-0">
              <Image
                src="/assets/hero-bg.jpg"
                alt="Apex Real Estate property"
                fill
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass px-4 py-3 rounded-xl">
                  <p className="text-sm text-gray-300">Trusted by</p>
                  <p className="text-2xl font-bold text-white">300+ Families</p>
                  <p className="text-xs text-apex-teal">across Adamawa State</p>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 glass-card p-4 text-center hidden lg:block">
              <p className="text-3xl font-extrabold text-apex-teal">10+</p>
              <p className="text-xs text-gray-300">Years in<br/>Real Estate</p>
            </div>
          </div>

          {/* Text side */}
          <div>
            <span className="text-apex-teal text-sm font-semibold uppercase tracking-widest">Who We Are</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-5">
              Adamawa's Most Trusted<br />Real Estate Partner
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Apex Real Estate is your go-to resource for all things real estate in Bekaji, Yola and across Adamawa State. We connect buyers, sellers, and investors with the right properties at the right price.
            </p>
            <p className="text-gray-400 leading-relaxed mb-6">
              Whether you're looking for your first home, a prime investment plot, or expert market advice — our team brings local knowledge, professional integrity, and a passion for helping you succeed.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "Verified property listings with clear titles",
                "Expert market analysis and investment advice",
                "End-to-end documentation support",
                "Fast, transparent transactions",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-300 text-sm">
                  <span className="text-apex-teal mt-0.5">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/contact" className="btn-primary inline-flex px-8 py-3">
              Talk to an Expert
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
