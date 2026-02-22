import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { DollarSign, Clock, Home, Building2, TrendingUp, Filter } from 'lucide-react';

const programs = [
  {
    "country": "Singapore",
    "flag": "🇸🇬",
    "programName": "Global Investor Program",
    "minInvestment": 2500000,
    "type": "Business/Capital",
    "visaFree": 193,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "Minimal",
    "pathToCitizenship": "10+ years",
    "description": "Singapore’s investor visa requires significant business/capital investment; eventual citizenship is possible but challenging."
  },
  {
    "country": "Japan",
    "flag": "🇯🇵",
    "programName": "Business Investment Visa",
    "minInvestment": 500000,
    "type": "Business",
    "visaFree": 193,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "Moderate",
    "pathToCitizenship": "10+ years",
    "description": "Japan’s investor route ties to business creation or capital investment; citizenship is long and residency heavy."
  },
  {
    "country": "South Korea",
    "flag": "🇰🇷",
    "programName": "D8 Investment Visa",
    "minInvestment": 500000,
    "type": "Business",
    "visaFree": 193,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "Moderate",
    "pathToCitizenship": "10+ years",
    "description": "Korea’s investor visa is tied to business creation; long-term residence may lead to citizenship after many years."
  },
  {
    "country": "Sweden",
    "flag": "🇸🇪",
    "programName": "Entrepreneur/Investor Visa",
    "minInvestment": 100000,
    "type": "Business",
    "visaFree": 190,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "Moderate",
    "pathToCitizenship": "5+ years",
    "description": "Sweden offers investor/entrepreneur residence, leading to citizenship after long residence."
  },
  {
    "country": "United Arab Emirates",
    "flag": "🇦🇪",
    "programName": "UAE Golden Visa",
    "minInvestment": 545000,
    "type": "Real Estate/Capital",
    "visaFree": 171,
    "processingTime": "3-6 months",
    "familyIncluded": true,
    "residencyRequired": "Minimal",
    "pathToCitizenship": "None",
    "description": "UAE's long-term residency visa for investors does not currently lead directly to citizenship but offers a 10-year green-card style permit."
  },
  {
    "country": "Belgium",
    "flag": "🇧🇪",
    "programName": "Investor/Business Residency",
    "minInvestment": 350000,
    "type": "Business",
    "visaFree": 190,
    "processingTime": "6-18 months",
    "familyIncluded": true,
    "residencyRequired": "Moderate",
    "pathToCitizenship": "5 years",
    "description": "Belgium’s business investor route offers residence and eventual citizenship after years of residency."
  },
  {
    "country": "Denmark",
    "flag": "🇩🇰",
    "programName": "Investor Scheme",
    "minInvestment": 1000000,
    "type": "Business",
    "visaFree": 190,
    "processingTime": "6-18 months",
    "familyIncluded": true,
    "residencyRequired": "Moderate",
    "pathToCitizenship": "9 years",
    "description": "Denmark has an investor residency route, leading eventually to citizenship with longer residence and integration requirements."
  },
  {
    "country": "Finland",
    "flag": "🇫🇮",
    "programName": "Investor/Entrepreneur Permit",
    "minInvestment": 500000,
    "type": "Business",
    "visaFree": 190,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "Moderate",
    "pathToCitizenship": "5+ years",
    "description": "Finland offers business or investor residence; citizenship after long stay and integration requirements."
  },
  {
    "country": "France",
    "flag": "🇫🇷",
    "programName": "Talent Passport – Investor",
    "minInvestment": 300000,
    "type": "Business",
    "visaFree": 190,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "4-5 years",
    "pathToCitizenship": "5 years",
    "description": "France’s investor residence requires capital investment; path to citizenship involves several years of residence."
  },
  {
    "country": "Germany",
    "flag": "🇩🇪",
    "programName": "Investor/Business Visa",
    "minInvestment": 250000,
    "type": "Business",
    "visaFree": 190,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "Several",
    "pathToCitizenship": "8 years",
    "description": "Germany grants residency via business investment with eventual citizenship after years of residence."
  },
  {
    "country": "Ireland",
    "flag": "🇮🇪",
    "programName": "Immigrant Investor Program",
    "minInvestment": 1000000,
    "type": "Capital/Business",
    "visaFree": 190,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "Minimal",
    "pathToCitizenship": "5 years",
    "description": "Ireland’s investor visa offers residency and eventual citizenship after sustained residence."
  },
  {
    "country": "Italy",
    "flag": "🇮🇹",
    "programName": "Investor Visa",
    "minInvestment": 250000,
    "type": "Business/Capital",
    "visaFree": 190,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "Minimal",
    "pathToCitizenship": "10 years",
    "description": "Italy’s investor scheme requires capital or business investment with residency and eventual citizenship."
  },
  {
    "country": "Luxembourg",
    "flag": "🇱🇺",
    "programName": "Investor/Business Permit",
    "minInvestment": 500000,
    "type": "Business/Capital",
    "visaFree": 190,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "Moderate",
    "pathToCitizenship": "5 years",
    "description": "Luxembourg offers investor residence; citizenship after residence and integration."
  },
  {
    "country": "Netherlands",
    "flag": "🇳🇱",
    "programName": "Startup/Investor Visa",
    "minInvestment": 125000,
    "type": "Business",
    "visaFree": 190,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "Moderate",
    "pathToCitizenship": "5 years",
    "description": "The Netherlands offers investor and startup visas leading to residence and eventual citizenship."
  },
  {
    "country": "Norway",
    "flag": "🇳🇴",
    "programName": "Investor/Entrepreneur Visa",
    "minInvestment": 200000,
    "type": "Business",
    "visaFree": 190,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "5 years",
    "pathToCitizenship": "7 years",
    "description": "Norway’s investor route leads to residency and citizenship over time."
  },
  {
    "country": "Greece",
    "flag": "🇬🇷",
    "programName": "Golden Visa",
    "minInvestment": 250000,
    "type": "Real Estate",
    "visaFree": 190,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "None",
    "pathToCitizenship": "7 years",
    "description": "Greece’s popular real estate golden visa offers residency immediately; citizenship after seven years."
  },
  {
    "country": "Malta",
    "flag": "🇲🇹",
    "programName": "Residence by Investment",
    "minInvestment": 150000,
    "type": "Capital/Donation",
    "visaFree": 190,
    "processingTime": "12-18 months",
    "familyIncluded": true,
    "residencyRequired": "None",
    "pathToCitizenship": "7-10 years",
    "description": "Malta now offers mainly residency options with investment; full citizenship is more complex post-court ruling."
  },
  {
    "country": "Portugal",
    "flag": "🇵🇹",
    "programName": "Golden Visa",
    "minInvestment": 280000,
    "type": "Real Estate/Capital",
    "visaFree": 188,
    "processingTime": "6-12 months",
    "familyIncluded": true,
    "residencyRequired": "Minimal (7 days/year)",
    "pathToCitizenship": "5 years",
    "description": "One of Europe’s most popular programs with flexible investment options and minimal residency requirements."
  },
  {
    "country": "Canada",
    "flag": "🇨🇦",
    "programName": "Start-Up Visa / Quebec Investor",
    "minInvestment": 200000,
    "type": "Business/Capital",
    "visaFree": 184,
    "processingTime": "12-24 months",
    "familyIncluded": true,
    "residencyRequired": "Moderate",
    "pathToCitizenship": "3 years",
    "description": "Canada’s investor and startup routes provide permanent residency and a quick path to citizenship."
  },
  {
    "country": "United States",
    "flag": "🇺🇸",
    "programName": "EB-5 / Gold Card",
    "minInvestment": 900000,
    "type": "Business/Capital",
    "visaFree": 185,
    "processingTime": "12-36 months",
    "familyIncluded": true,
    "residencyRequired": "Moderate",
    "pathToCitizenship": "5 years",
    "description": "The US EB-5 investor visa leads to a green card and eventual citizenship; a new higher threshold 'Gold Card' is proposed."
  },
  {
    "country": "Caribbean (St. Kitts & Nevis)",
    "flag": "🇰🇳",
    "programName": "CBI Program",
    "minInvestment": 250000,
    "type": "Donation/Real Estate",
    "visaFree": 157,
    "processingTime": "4-9 months",
    "familyIncluded": true,
    "residencyRequired": "None",
    "pathToCitizenship": "Immediate (6-9 months)",
    "description": "St. Kitts & Nevis offers one of the longest-running citizenship by investment options with high visa-free access."
  },
  {
    "country": "Caribbean (Dominica)",
    "flag": "🇩🇲",
    "programName": "CBI Program",
    "minInvestment": 200000,
    "type": "Donation",
    "visaFree": 145,
    "processingTime": "3-6 months",
    "familyIncluded": true,
    "residencyRequired": "None",
    "pathToCitizenship": "Immediate",
    "description": "Dominica’s CBI is one of the most affordable and fastest options worldwide."
  },
  {
    "country": "Caribbean (Grenada)",
    "flag": "🇬🇩",
    "programName": "CBI Program",
    "minInvestment": 235000,
    "type": "Donation/Real Estate",
    "visaFree": 144,
    "processingTime": "3-6 months",
    "familyIncluded": true,
    "residencyRequired": "None",
    "pathToCitizenship": "Immediate",
    "description": "Grenada’s CBI includes access to the US E-2 visa for many passport holders."
  }
];

export function InvestmentPage() {
  const [filterType, setFilterType] = useState<string>('all');
  const [maxBudget, setMaxBudget] = useState<number>(5000000);

  const filteredPrograms = programs.filter(p => {
    const matchesType = filterType === 'all' || p.type.includes(filterType);
    const matchesBudget = p.minInvestment <= maxBudget;
    return matchesType && matchesBudget;
  });

  // Helper function to convert country name to ID
  const getCountryId = (countryName: string): string => {
    // Handle special cases
    if (countryName === 'United Arab Emirates') return 'united-arab-emirates';
    if (countryName === 'United States') return 'united-states';
    if (countryName === 'South Korea') return 'south-korea';
    if (countryName === 'New Zealand') return 'new-zealand';
    if (countryName.startsWith('Caribbean')) {
      // Extract the country name from parentheses
      const match = countryName.match(/\((.*?)\)/);
      if (match) {
        return match[1].toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and');
      }
    }
    // Default: lowercase and replace spaces with hyphens
    return countryName.toLowerCase().replace(/\s+/g, '-');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-[#0F1B2D] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Investment Programs</h1>
          <p className="text-xl text-gray-300">
            Explore citizenship and residency by investment opportunities worldwide.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-[#0F1B2D]/10 bg-[#F4F1EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-5 h-5 text-[#4A5568]" />
            <h3 className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>Filter Programs</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2 text-[#4A5568]">Investment Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-[#0F1B2D]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4E8C]"
              >
                <option value="all">All Types</option>
                <option value="Real Estate">Real Estate</option>
                <option value="Business">Business</option>
                <option value="Government">Government Contribution</option>
                <option value="Donation">Donation</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2 text-[#4A5568]">
                Maximum Budget: ${(maxBudget / 1000).toFixed(0)}k
              </label>
              <input
                type="range"
                min="100000"
                max="5000000"
                step="50000"
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full h-2 bg-white rounded-lg appearance-none cursor-pointer accent-[#1F4E8C]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-[#0F1B2D]/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2 text-[#1F4E8C]" style={{ fontWeight: 700 }}>
                {filteredPrograms.length}
              </div>
              <div className="text-sm text-[#4A5568]">Programs Found</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2 text-[#0E7C66]" style={{ fontWeight: 700 }}>
                $250k
              </div>
              <div className="text-sm text-[#4A5568]">Lowest Investment</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2 text-[#C6A84E]" style={{ fontWeight: 700 }}>
                3-6
              </div>
              <div className="text-sm text-[#4A5568]">Months (Fastest)</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2 text-[#1F4E8C]" style={{ fontWeight: 700 }}>
                188
              </div>
              <div className="text-sm text-[#4A5568]">Max Visa-Free</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-12 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredPrograms.map((program, index) => (
              <motion.div
                key={`${program.country}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-xl border border-[#0F1B2D]/10 overflow-hidden hover:border-[#1F4E8C] hover:shadow-xl transition-all"
              >
                {/* Header */}
                <div className="bg-[#0F1B2D] text-white p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-4xl">{program.flag}</span>
                    <div>
                      <h3 className="text-2xl">{program.country}</h3>
                      <p className="text-gray-300">{program.programName}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-sm text-[#4A5568]">From</span>
                    <span className="text-3xl text-[#1F4E8C]" style={{ fontWeight: 700 }}>
                      ${(program.minInvestment / 1000).toFixed(0)}k
                    </span>
                  </div>

                  <p className="text-[#4A5568] mb-6 leading-relaxed">
                    {program.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-start gap-2">
                      <DollarSign className="w-5 h-5 text-[#1F4E8C] flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-[#4A5568]">Investment Type</div>
                        <div className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                          {program.type}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-5 h-5 text-[#0E7C66] flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-[#4A5568]">Processing Time</div>
                        <div className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                          {program.processingTime}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Home className="w-5 h-5 text-[#C6A84E] flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-[#4A5568]">Residency Required</div>
                        <div className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                          {program.residencyRequired}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <TrendingUp className="w-5 h-5 text-[#1F4E8C] flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-[#4A5568]">Visa-Free Access</div>
                        <div className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                          {program.visaFree} countries
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#0F1B2D]/10">
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <span className="text-[#4A5568]">Path to Citizenship: </span>
                        <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                          {program.pathToCitizenship}
                        </span>
                      </div>
                      {program.familyIncluded && (
                        <div className="px-3 py-1 bg-[#0E7C66]/10 text-[#0E7C66] rounded-full text-xs" style={{ fontWeight: 600 }}>
                          Family Included
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-6 pb-6">
                  <Link 
                    to={`/country/${getCountryId(program.country)}`}
                    className="block w-full px-6 py-3 bg-[#1F4E8C] text-white rounded-lg hover:bg-[#0E7C66] transition-colors text-center"
                    style={{ fontWeight: 600 }}
                  >
                    Learn More
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredPrograms.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-[#4A5568]">
                No programs found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-[#0F1B2D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl mb-6">Understanding Investment Programs</h2>
            <p className="text-gray-300 mb-8 text-lg">
              Investment programs offer a legal pathway to residency or citizenship through capital contribution. 
              These programs are designed to attract foreign investment while providing global mobility benefits.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-white/10 rounded-lg p-6">
                <Building2 className="w-10 h-10 text-[#0E7C66] mb-3" />
                <h4 className="mb-2">Due Diligence</h4>
                <p className="text-sm text-gray-300">
                  All programs conduct thorough background checks to ensure program integrity.
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <DollarSign className="w-10 h-10 text-[#0E7C66] mb-3" />
                <h4 className="mb-2">Investment Options</h4>
                <p className="text-sm text-gray-300">
                  Choose from real estate, business, government bonds, or donation pathways.
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Clock className="w-10 h-10 text-[#0E7C66] mb-3" />
                <h4 className="mb-2">Timeline Varies</h4>
                <p className="text-sm text-gray-300">
                  Processing times range from 3 months to 3 years depending on the program.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}