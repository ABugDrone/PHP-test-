const stats = [
  { value: "500+", label: "Properties Listed" },
  { value: "300+", label: "Happy Clients" },
  { value: "10+", label: "Years Experience" },
  { value: "100%", label: "Trusted Service" },
];

export default function StatsSection() {
  return (
    <section className="relative z-10 -mt-16 px-4 pb-8">
      <div className="container mx-auto max-w-5xl">
        <div className="glass-card grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-y md:divide-y-0 divide-white/10 overflow-hidden">
          {stats.map((s) => (
            <div key={s.label} className="p-6 text-center">
              <p className="text-3xl font-extrabold bg-gradient-to-r from-apex-teal to-wa-green bg-clip-text text-transparent">
                {s.value}
              </p>
              <p className="text-sm text-gray-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
