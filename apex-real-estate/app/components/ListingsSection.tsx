import Link from "next/link";

const listings = [
  {
    type: "For Sale",
    title: "3-Bedroom Duplex",
    location: "Bekaji, Yola North",
    price: "₦18,000,000",
    beds: 3,
    baths: 2,
    sqft: "180 sqm",
    tag: "Hot Deal",
    color: "from-orange-500/20 to-red-500/10",
  },
  {
    type: "For Sale",
    title: "Residential Land",
    location: "Jimeta, Yola",
    price: "₦4,500,000",
    beds: null,
    baths: null,
    sqft: "500 sqm",
    tag: "New",
    color: "from-apex-teal/20 to-blue-500/10",
  },
  {
    type: "For Rent",
    title: "2-Bedroom Flat",
    location: "Bekaji GRA, Yola",
    price: "₦600,000/yr",
    beds: 2,
    baths: 1,
    sqft: "120 sqm",
    tag: "Available",
    color: "from-wa-green/20 to-teal-500/10",
  },
  {
    type: "For Sale",
    title: "Commercial Plot",
    location: "Karewa, Yola",
    price: "₦12,000,000",
    beds: null,
    baths: null,
    sqft: "1000 sqm",
    tag: "Prime",
    color: "from-purple-500/20 to-indigo-500/10",
  },
  {
    type: "For Sale",
    title: "4-Bedroom Bungalow",
    location: "Doubeli, Yola",
    price: "₦25,000,000",
    beds: 4,
    baths: 3,
    sqft: "250 sqm",
    tag: "Luxury",
    color: "from-yellow-500/20 to-amber-500/10",
  },
  {
    type: "For Rent",
    title: "Mini Flat",
    location: "Bekaji, Yola North",
    price: "₦300,000/yr",
    beds: 1,
    baths: 1,
    sqft: "60 sqm",
    tag: "Available",
    color: "from-apex-teal/20 to-green-500/10",
  },
];

export default function ListingsSection() {
  return (
    <section id="listings" className="py-20 px-4 bg-black/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <span className="text-apex-teal text-sm font-semibold uppercase tracking-widest">Properties</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Featured Listings</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Handpicked properties across Yola and Adamawa State. Contact us for current availability and pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((l) => (
            <div key={l.title + l.location} className={`glass-card overflow-hidden bg-gradient-to-br ${l.color}`}>
              {/* Image placeholder */}
              <div className="h-44 bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center relative">
                <span className="text-5xl opacity-40">🏠</span>
                <span className={`absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full ${
                  l.type === "For Sale" ? "bg-apex-teal/80 text-white" : "bg-wa-green/80 text-white"
                }`}>
                  {l.type}
                </span>
                <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full bg-white/10 text-white border border-white/20">
                  {l.tag}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-white">{l.title}</h3>
                <p className="text-gray-400 text-sm flex items-center gap-1 mt-1">
                  <span>📍</span> {l.location}
                </p>
                <p className="text-2xl font-extrabold text-apex-teal mt-3">{l.price}</p>

                <div className="flex items-center gap-4 mt-3 text-sm text-gray-400 border-t border-white/10 pt-3">
                  {l.beds !== null && <span>🛏 {l.beds} Beds</span>}
                  {l.baths !== null && <span>🚿 {l.baths} Baths</span>}
                  <span>📐 {l.sqft}</span>
                </div>

                <Link
                  href="/contact"
                  className="mt-4 block text-center text-sm font-semibold py-2 rounded-lg border border-apex-teal/50 text-apex-teal hover:bg-apex-teal/10 transition-colors"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/contact" className="btn-wa px-8 py-3 inline-flex">
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
}
