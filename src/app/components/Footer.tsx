import { Link } from 'react-router';
import { Globe } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-[#0F1B2D] text-white overflow-hidden">
      {/* World Map Watermark */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 10 L60 30 L80 30 L65 45 L70 65 L50 50 L30 65 L35 45 L20 30 L40 30 Z' fill='%23ffffff' opacity='0.1'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-6 h-6 text-[#0E7C66]" />
              <span className="text-lg" style={{ fontWeight: 600 }}>
                Citizenship Atlas
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              The comparison engine for second citizenship.
            </p>
            <p className="text-gray-500 text-xs">
              © 2026 Citizenship Atlas. All rights reserved.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>Explore</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/countries" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  Browse Countries
                </Link>
              </li>
              <li>
                <Link to="/ancestry" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  Ancestry Programs
                </Link>
              </li>
              <li>
                <Link to="/investment" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  Investment Citizenship
                </Link>
              </li>
              <li>
                <Link to="/countries" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  EU Pathways
                </Link>
              </li>
              <li>
                <Link to="/countries" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  Caribbean Programs
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>Company</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <a href="#partners" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  Partner With Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  Contact
                </a>
              </li>
              <li>
                <a href="#blog" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>Legal</h4>
            <ul className="space-y-3">
              <li>
                <a href="#disclaimer" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  Disclaimer
                </a>
              </li>
              <li>
                <a href="#privacy" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#affiliate" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  Affiliate Disclosure
                </a>
              </li>
              <li>
                <a href="#terms" className="text-gray-400 hover:text-[#0E7C66] transition-colors text-sm">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Affiliate Disclosure */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>Transparency</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Citizenship Atlas partners with immigration agencies and may receive compensation for referrals. 
              We only recommend partners we've vetted and believe in.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-gray-500 text-sm text-center">
            Citizenship Atlas is not a law firm and does not provide legal advice. 
            All information is for educational purposes. Consult with qualified immigration attorneys for legal guidance.
          </p>
        </div>
      </div>
    </footer>
  );
}
