const testimonials = [
  {
    name: "Aisha Musa",
    role: "Property Buyer, Yola",
    text: "Apex Real Estate made buying my first home stress-free. They handled everything from search to documentation. Highly recommended!",
    initials: "AM",
  },
  {
    name: "Ibrahim Adamu",
    role: "Land Investor, Adamawa",
    text: "I've bought three plots through Apex and every transaction was smooth and transparent. Their knowledge of the local market is unmatched.",
    initials: "IA",
  },
  {
    name: "Fatima Bello",
    role: "Property Seller, Jimeta",
    text: "They sold my property within two weeks at a great price. Professional, honest, and very responsive on WhatsApp.",
    initials: "FB",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 px-4 bg-black/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <span className="text-apex-teal text-sm font-semibold uppercase tracking-widest">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">What Our Clients Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="glass-card p-6 flex flex-col gap-4">
              <div className="flex text-apex-teal text-lg">★★★★★</div>
              <p className="text-gray-300 text-sm leading-relaxed italic">"{t.text}"</p>
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-apex-teal to-wa-green flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
