const services = [
  {
    icon: "🏡",
    title: "Property Sales",
    desc: "Buy or sell residential and commercial properties with expert guidance every step of the way.",
  },
  {
    icon: "🏗️",
    title: "Land Acquisition",
    desc: "Secure prime land in Bekaji and across Adamawa State with verified titles and documentation.",
  },
  {
    icon: "📈",
    title: "Investment Advisory",
    desc: "Get data-driven insights on the best real estate investment opportunities in the region.",
  },
  {
    icon: "🔑",
    title: "Property Management",
    desc: "We handle your property — tenant sourcing, maintenance, and rent collection.",
  },
  {
    icon: "📋",
    title: "Documentation",
    desc: "Full legal documentation support including C of O, deed of assignment, and survey plans.",
  },
  {
    icon: "🤝",
    title: "Consultancy",
    desc: "Free one-on-one consultations to help you make the right real estate decisions.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <span className="text-apex-teal text-sm font-semibold uppercase tracking-widest">What We Offer</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Our Services</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Everything you need to buy, sell, or invest in real estate — all under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="glass-card p-6 group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{s.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
