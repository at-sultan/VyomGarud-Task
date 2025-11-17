import { Zap, Lock, Target } from 'lucide-react';

const highlights = [
  {
    icon: Zap,
    title: 'Rapid Deployment',
    description: 'Field-ready in under 5 minutes with intuitive ground control systems',
  },
  {
    icon: Lock,
    title: 'Military-Grade Security',
    description: 'End-to-end encryption and secure communication protocols',
  },
  {
    icon: Target,
    title: 'Precision Targeting',
    description: 'Sub-meter accuracy with advanced stabilization technology',
  },
];

export default function Highlights() {
  return (
    <section className="py-24 px-6 sm:px-8 lg:px-12 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 mb-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:shadow-orange-500/50 transition-shadow">
                <highlight.icon className="w-10 h-10 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {highlight.title}
              </h3>

              <p className="text-gray-400 leading-relaxed max-w-sm">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-gradient-to-r from-gray-950 to-gray-900 border border-gray-800 rounded-2xl text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Trusted by Defense Organizations
          </h3>
          <p className="text-gray-400 text-lg mb-8 max-w-3xl mx-auto">
            Our systems have logged over 50,000 flight hours in diverse operational environments,
            from high-altitude terrain to coastal surveillance missions.
          </p>
          <div className="flex flex-wrap justify-center gap-12 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">50K+</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Flight Hours</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">99.8%</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Mission Success</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">24/7</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
