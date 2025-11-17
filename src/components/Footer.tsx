import { Plane } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-12 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">VyomGarud</span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-gray-400 text-sm">
            <a href="#about" className="hover:text-orange-500 transition-colors">
              About
            </a>
            <a href="#capabilities" className="hover:text-orange-500 transition-colors">
              Capabilities
            </a>
            <a href="#contact" className="hover:text-orange-500 transition-colors">
              Contact
            </a>
            <a href="#privacy" className="hover:text-orange-500 transition-colors">
              Privacy Policy
            </a>
          </div>

          <div className="text-gray-400 text-sm text-center md:text-right">
            <p>&copy; 2024 VyomGarud. All rights reserved.</p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
          <p>Designed and engineered in India for defense and critical infrastructure applications.</p>
        </div>
      </div>
    </footer>
  );
}
