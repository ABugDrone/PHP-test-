export default function BusinessShowcase() {
  return (
    <section className="text-center mb-12 md:mb-16">
      <div className="glass-card p-8 md:p-12 animate-float">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-apex-teal to-wa-green bg-clip-text text-transparent">
          Apex Real Estate
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-2">
          Your Trusted Property Partner in Bekaji
        </p>
        <p className="text-sm md:text-base text-gray-300">
          Yola, Adamawa State, Nigeria
        </p>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="glass p-4 rounded-xl">
            <div className="text-3xl mb-2">🏡</div>
            <h3 className="font-semibold text-white">Premium Properties</h3>
            <p className="text-sm text-gray-300 mt-1">Quality homes & land</p>
          </div>
          <div className="glass p-4 rounded-xl">
            <div className="text-3xl mb-2">🤝</div>
            <h3 className="font-semibold text-white">Trusted Service</h3>
            <p className="text-sm text-gray-300 mt-1">Professional guidance</p>
          </div>
          <div className="glass p-4 rounded-xl">
            <div className="text-3xl mb-2">📍</div>
            <h3 className="font-semibold text-white">Prime Locations</h3>
            <p className="text-sm text-gray-300 mt-1">Best areas in Yola</p>
          </div>
        </div>
      </div>
    </section>
  );
}
