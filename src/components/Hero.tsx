import { ArrowRight, Plane } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-950 via-gray-900 to-gray-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,123,0,0.1),transparent_50%)]" />

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-white rounded-full animate-pulse delay-75" />
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse delay-150" />
        <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-white rounded-full animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full">
          <Plane className="w-4 h-4 text-orange-500" />
          <span className="text-sm text-gray-300 font-medium">Advanced UAV Systems</span>
        </div>

        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
          <span className="bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
            VyomGarud
          </span>
        </h1>

        <p className="text-xl sm:text-2xl lg:text-3xl text-gray-400 mb-4 font-light max-w-3xl mx-auto">
          Precision Engineering for the Skies
        </p>

        <p className="text-base sm:text-lg text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
          Military-grade autonomous drone systems built for reliability, precision, and mission-critical operations
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="group px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50">
            Explore Capabilities
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-gray-700 hover:border-orange-500 text-white font-semibold rounded-lg transition-all duration-300">
            Contact Us
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-700 rounded-full p-1">
          <div className="w-1.5 h-3 bg-orange-500 rounded-full mx-auto animate-pulse" />
        </div>
      </div>
    </section>
  );
}
