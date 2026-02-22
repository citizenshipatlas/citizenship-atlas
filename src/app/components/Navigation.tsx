import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Globe, Menu, X } from 'lucide-react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#0F1B2D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Globe className="w-7 h-7 text-[#1F4E8C] group-hover:text-[#0E7C66] transition-colors" />
            <span className="text-xl text-[#0F1B2D]" style={{ fontWeight: 600 }}>
              Citizenship Atlas
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/countries"
              className={`transition-colors ${
                isActive('/countries')
                  ? 'text-[#1F4E8C]'
                  : 'text-[#4A5568] hover:text-[#1F4E8C]'
              }`}
              style={{ fontWeight: 500 }}
            >
              Countries
            </Link>
            <Link
              to="/compare"
              className={`transition-colors ${
                isActive('/compare')
                  ? 'text-[#1F4E8C]'
                  : 'text-[#4A5568] hover:text-[#1F4E8C]'
              }`}
              style={{ fontWeight: 500 }}
            >
              Compare
            </Link>
            <Link
              to="/investment"
              className={`transition-colors ${
                isActive('/investment')
                  ? 'text-[#1F4E8C]'
                  : 'text-[#4A5568] hover:text-[#1F4E8C]'
              }`}
              style={{ fontWeight: 500 }}
            >
              Investment
            </Link>
            <Link
              to="/ancestry"
              className={`transition-colors ${
                isActive('/ancestry')
                  ? 'text-[#1F4E8C]'
                  : 'text-[#4A5568] hover:text-[#1F4E8C]'
              }`}
              style={{ fontWeight: 500 }}
            >
              Ancestry
            </Link>
            <Link
              to="/about"
              className={`transition-colors ${
                isActive('/about')
                  ? 'text-[#1F4E8C]'
                  : 'text-[#4A5568] hover:text-[#1F4E8C]'
              }`}
              style={{ fontWeight: 500 }}
            >
              About
            </Link>
            
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#0F1B2D] p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-[#0F1B2D]/10">
            <div className="flex flex-col gap-4">
              <Link
                to="/countries"
                className={`py-2 transition-colors ${
                  isActive('/countries')
                    ? 'text-[#1F4E8C]'
                    : 'text-[#4A5568] hover:text-[#1F4E8C]'
                }`}
                style={{ fontWeight: 500 }}
                onClick={() => setIsOpen(false)}
              >
                Countries
              </Link>
              <Link
                to="/compare"
                className={`py-2 transition-colors ${
                  isActive('/compare')
                    ? 'text-[#1F4E8C]'
                    : 'text-[#4A5568] hover:text-[#1F4E8C]'
                }`}
                style={{ fontWeight: 500 }}
                onClick={() => setIsOpen(false)}
              >
                Compare
              </Link>
              <Link
                to="/investment"
                className={`py-2 transition-colors ${
                  isActive('/investment')
                    ? 'text-[#1F4E8C]'
                    : 'text-[#4A5568] hover:text-[#1F4E8C]'
                }`}
                style={{ fontWeight: 500 }}
                onClick={() => setIsOpen(false)}
              >
                Investment
              </Link>
              <Link
                to="/ancestry"
                className={`py-2 transition-colors ${
                  isActive('/ancestry')
                    ? 'text-[#1F4E8C]'
                    : 'text-[#4A5568] hover:text-[#1F4E8C]'
                }`}
                style={{ fontWeight: 500 }}
                onClick={() => setIsOpen(false)}
              >
                Ancestry
              </Link>
              <Link
                to="/about"
                className={`py-2 transition-colors ${
                  isActive('/about')
                    ? 'text-[#1F4E8C]'
                    : 'text-[#4A5568] hover:text-[#1F4E8C]'
                }`}
                style={{ fontWeight: 500 }}
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
