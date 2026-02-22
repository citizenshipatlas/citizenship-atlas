import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import {
  Search,
  Shield,
  Users,
  CheckCircle,
  ArrowRight,
  Globe,
  TrendingUp,
  Clock,
  MapPin,
  Filter,
  Star
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HomePage() {
  const [email, setEmail] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[#F4F1EA] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          {/* Globe Background Image */}
          <div 
            className="absolute inset-0 opacity-100 bg-center bg-no-repeat bg-contain pointer-events-none"
            style={{
              backgroundImage: `url('')`,
              backgroundSize: '100%',
              backgroundPosition: 'center'
            }}
          />
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-6 text-[#0F1B2D]">
                Discover Where You May Already Be Eligible for Citizenship.
              </h1>
              
              <p className="text-xl text-[#4A5568] mb-10 leading-relaxed max-w-3xl mx-auto">
                Search 190+ countries, explore eligibility pathways, and connect with trusted agencies 
                that handle the process from start to finish.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/countries"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#1F4E8C] text-white rounded-lg hover:bg-[#0E7C66] transition-all shadow-lg hover:shadow-xl"
                  style={{ fontWeight: 600 }}
                >
                  Start Your Eligibility Search
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/countries"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#0F1B2D] border-2 border-[#0F1B2D] rounded-lg hover:bg-[#0F1B2D] hover:text-white transition-all"
                  style={{ fontWeight: 600 }}
                >
                  Browse Countries
                </Link>
              </div>
            </motion.div>

            {/* Search Preview Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-16 bg-white rounded-2xl shadow-2xl p-8 border border-[#0F1B2D]/10"
            >
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4A5568]" />
                  <input
                    type="text"
                    placeholder="Search by country, ancestry, or investment..."
                    className="w-full pl-12 pr-4 py-4 bg-[#F4F1EA] border border-[#0F1B2D]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4E8C]"
                  />
                </div>
                <button className="px-8 py-4 bg-[#1F4E8C] text-white rounded-lg hover:bg-[#0E7C66] transition-colors whitespace-nowrap" style={{ fontWeight: 600 }}>
                  Search
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Ancestry', 'Investment', 'Dual Citizenship', 'EU Access', 'Fast Track'].map((filter) => (
                  <button
                    key={filter}
                    className="px-4 py-2 bg-[#F4F1EA] text-[#0F1B2D] rounded-full text-sm hover:bg-[#1F4E8C] hover:text-white transition-colors"
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How Citizenship Atlas Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl mb-6 text-[#0F1B2D]">
              How Citizenship Atlas Works
            </h2>
            <p className="text-xl text-[#4A5568] max-w-3xl mx-auto">
              Clear affiliate framing for your citizenship journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                number: '01',
                title: 'Search Eligibility',
                description: 'Filter by ancestry, investment amounts, residency history, or birthplace.',
                icon: Search
              },
              {
                number: '02',
                title: 'Explore Your Options',
                description: 'View clear breakdowns of timelines, documentation needs, and estimated costs.',
                icon: MapPin
              },
              {
                number: '03',
                title: 'Connect with a Verified Agency',
                description: 'We match you with our experienced partner agencies who guide you through the full application process.',
                icon: Users
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative bg-[#F4F1EA] rounded-2xl p-8"
              >
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#1F4E8C] text-white rounded-xl flex items-center justify-center text-2xl" style={{ fontWeight: 700 }}>
                  {step.number}
                </div>
                <step.icon className="w-12 h-12 text-[#0E7C66] mb-4 mt-8" />
                <h3 className="text-2xl mb-3 text-[#0F1B2D]">{step.title}</h3>
                <p className="text-[#4A5568] text-lg">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/countries"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#1F4E8C] text-white rounded-lg hover:bg-[#0E7C66] transition-all shadow-lg"
              style={{ fontWeight: 600 }}
            >
              Get Started Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Smart Country Search Section */}
      <section className="py-24 bg-[#0F1B2D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl mb-6">
              Find Countries You May Qualify For
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Filter by ancestry, investment, dual citizenship, timeline, and more.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            {/* Filter Preview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm mb-2 text-gray-300">Ancestry</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#0E7C66]">
                  <option>Select ancestry</option>
                  <option>Irish</option>
                  <option>Italian</option>
                  <option>Polish</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2 text-gray-300">Investment Range</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#0E7C66]">
                  <option>Any amount</option>
                  <option>Under $250k</option>
                  <option>$250k - $500k</option>
                  <option>$500k+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2 text-gray-300">Timeline</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#0E7C66]">
                  <option>Any timeline</option>
                  <option>Under 1 year</option>
                  <option>1-2 years</option>
                  <option>2+ years</option>
                </select>
              </div>
            </div>

            {/* Sample Results */}
            <div className="space-y-3">
              {[
                { country: 'Portugal', flag: '🇵🇹', path: 'Golden Visa', time: '6-12 months' },
                { country: 'Ireland', flag: '🇮🇪', path: 'Ancestry', time: '12-24 months' },
                { country: 'Malta', flag: '🇲🇹', path: 'Investment', time: '12-36 months' }
              ].map((result, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 rounded-lg p-4 flex items-center justify-between hover:bg-white/15 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{result.flag}</span>
                    <div>
                      <h4 className="mb-1">{result.country}</h4>
                      <p className="text-sm text-gray-300">{result.path} • {result.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    
                    <Link
                      to={`/country/${result.country.toLowerCase()}`}
                      className="px-4 py-2 bg-[#1F4E8C] text-white rounded-lg hover:bg-[#0E7C66] transition-colors text-sm"
                      style={{ fontWeight: 600 }}
                    >
                      View Details
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/countries"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#0E7C66] text-white rounded-lg hover:bg-[#1F4E8C] transition-all"
                style={{ fontWeight: 600 }}
              >
                View All Countries
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Use Citizenship Atlas */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl mb-6 text-[#0F1B2D]">
              Clarity Before Commitment
            </h2>
            <p className="text-xl text-[#4A5568] max-w-3xl mx-auto">
              We're the comparison engine for second citizenship — protecting you from confusion and connecting you with the right experts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Neutral Comparisons',
                description: 'Unbiased data on 190+ countries. We help you compare without pressure.'
              },
              {
                icon: CheckCircle,
                title: 'Transparent Breakdowns',
                description: 'See real timelines, costs, and requirements before you commit.'
              },
              {
                icon: Users,
                title: 'Curated Agency Partners',
                description: 'We only work with vetted, experienced country-specific specialists.'
              },
              {
                icon: Globe,
                title: 'Free Research Tools',
                description: 'Explore eligibility, compare programs, and learn at your own pace.'
              },
              {
                icon: TrendingUp,
                title: 'No Direct Sales Pressure',
                description: 'We are not selling you citizenship. We are helping you find the right path.'
              },
              {
                icon: Clock,
                title: 'Save Time & Money',
                description: 'Avoid misinformation and find the right agency match faster.'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 bg-[#F4F1EA] rounded-xl"
              >
                <feature.icon className="w-12 h-12 text-[#1F4E8C] mb-4" />
                <h3 className="text-xl mb-3 text-[#0F1B2D]">{feature.title}</h3>
                <p className="text-[#4A5568]">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Trust Section */}
      <section className="py-24 bg-[#0F1B2D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl mb-6">
              Vetted Global Immigration Partners
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We partner with experienced agencies who specialize in citizenship and residency programs worldwide.
            </p>
          </div>

          {/* Partner Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-3">
                  <Star className="w-8 h-8 text-[#C6A84E]" />
                </div>
                <div className="text-sm text-center">
                  <div className="px-3 py-1 bg-[#C6A84E] text-[#0F1B2D] rounded-full text-xs inline-block" style={{ fontWeight: 600 }}>
                    Verified Partner
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C6A84E] text-[#C6A84E]" />
                ))}
              </div>
              <p className="text-lg mb-4 italic">
                "Citizenship Atlas helped me understand my Irish ancestry eligibility. They connected me with 
                an agency that handled everything professionally. Couldn't be happier."
              </p>
              <p className="text-[#C6A84E]" style={{ fontWeight: 600 }}>— Digital Nomad, Berlin</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C6A84E] text-[#C6A84E]" />
                ))}
              </div>
              <p className="text-lg mb-4 italic">
                "The comparison tools saved me weeks of research. The agency they matched me with was 
                experienced and transparent about costs. Highly recommend."
              </p>
              <p className="text-[#C6A84E]" style={{ fontWeight: 600 }}>— Investor, Singapore</p>
            </div>
          </div>
        </div>
      </section>

      {/* Email Capture Section */}
      <section className="py-24 bg-[#F4F1EA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-12 shadow-xl text-center">
            <h2 className="text-4xl mb-4 text-[#0F1B2D]">
              Plan Smarter Global Mobility
            </h2>
            <p className="text-xl text-[#4A5568] mb-8">
              Get updates on new citizenship programs, rule changes, and eligibility insights.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 bg-[#F4F1EA] border border-[#0F1B2D]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4E8C]"
              />
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="px-6 py-4 bg-[#F4F1EA] border border-[#0F1B2D]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4E8C]"
              >
                <option value="">Region of Interest</option>
                <option value="europe">Europe</option>
                <option value="americas">Americas</option>
                <option value="asia">Asia Pacific</option>
                <option value="caribbean">Caribbean</option>
              </select>
              <button
                type="submit"
                className="px-8 py-4 bg-[#1F4E8C] text-white rounded-lg hover:bg-[#0E7C66] transition-colors whitespace-nowrap"
                style={{ fontWeight: 600 }}
              >
                Join List
              </button>
            </form>
            <p className="text-sm text-[#4A5568] mt-4">
              No spam. Unsubscribe anytime. Privacy-first approach.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}