import { Shield, Radio, Cpu, Eye } from 'lucide-react';

const capabilities = [
  {
    icon: Shield,
    title: 'Tactical Reconnaissance',
    description: 'Real-time intelligence gathering with advanced imaging systems and encrypted data transmission for mission-critical operations.',
  },
  {
    icon: Radio,
    title: 'Autonomous Navigation',
    description: 'AI-powered flight systems with obstacle avoidance, GPS-denied operation, and intelligent mission planning capabilities.',
  },
  {
    icon: Cpu,
    title: 'Payload Integration',
    description: 'Modular architecture supporting diverse payloads including high-res cameras, thermal sensors, and communication relays.',
  },
  {
    icon: Eye,
    title: 'Surveillance & Monitoring',
    description: 'Persistent area surveillance with real-time video streaming, object detection, and automated threat assessment.',
  },
];

export default function Capabilities() {
  return (
    <section className="py-24 px-6 sm:px-8 lg:px-12 bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Core Capabilities
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Engineered for precision, built for performance, trusted for mission success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((capability, index) => (
            <div
              key={index}
              className="group relative p-8 bg-gray-900 border border-gray-800 rounded-xl hover:border-orange-500 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />

              <div className="relative">
                <div className="w-14 h-14 mb-6 bg-orange-500/10 rounded-lg flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                  <capability.icon className="w-7 h-7 text-orange-500" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {capability.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {capability.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
