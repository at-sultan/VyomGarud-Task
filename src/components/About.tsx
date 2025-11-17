export default function About() {
  return (
    <section className="py-24 px-6 sm:px-8 lg:px-12 bg-gray-900">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">About VyomGarud</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
        </div>

        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8 text-center">
          Engineering Tomorrow's Autonomous Systems
        </h2>

        <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
          <p>
            VyomGarud specializes in designing and manufacturing cutting-edge unmanned aerial vehicle systems
            for defense, surveillance, and critical infrastructure applications. Our mission is to deliver
            unparalleled reliability and performance where it matters most.
          </p>

          <p>
            Built on a foundation of aerospace engineering excellence and advanced autonomy, we develop
            platforms that operate in the most demanding environments. From reconnaissance to precision
            delivery, our systems are trusted by organizations that cannot afford failure.
          </p>

          <p>
            Every VyomGarud UAV is a testament to Indian innovation—combining indigenous technology,
            rigorous testing, and battle-proven design principles to keep our nation's defenders ahead
            of evolving threats.
          </p>
        </div>
      </div>
    </section>
  );
}
