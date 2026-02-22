import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Search, FileText, CheckCircle, AlertCircle, MapPin } from 'lucide-react';

const ancestryCountries = [
  {
    "country": "Singapore",
    "flag": "🇸🇬",
    "generationLimit": "1st generation (parents only)",
    "processingTime": "6–12 months",
    "difficulty": "High",
    "requirements": "Parent must be Singaporean at birth; strict dual citizenship policies",
    "description": "Singapore primarily grants citizenship via parents; dual nationality is generally not allowed."
  },
  {
    "country": "Japan",
    "flag": "🇯🇵",
    "generationLimit": "1st generation (parents only)",
    "processingTime": "12–24 months",
    "difficulty": "High",
    "requirements": "Parent born Japanese and proof of descent; renunciation of other citizenship usually required",
    "description": "Japan offers citizenship by descent but expects strong ties and typically prohibits dual citizenship."
  },
  {
    "country": "South Korea",
    "flag": "🇰🇷",
    "generationLimit": "1st generation",
    "processingTime": "12–24 months",
    "difficulty": "Moderate",
    "requirements": "Proof of Korean parentage; language/cultural ties helpful",
    "description": "South Korea allows citizenship by descent from a Korean parent and has reformed dual citizenship rules recently."
  },
  {
    "country": "Sweden",
    "flag": "🇸🇪",
    "generationLimit": "1st generation",
    "processingTime": "6–18 months",
    "difficulty": "Moderate",
    "requirements": "Parent Swedish at birth; documentation",
    "description": "Sweden uses jus sanguinis; citizenship by descent goes to children of Swedish citizens."
  },
  {
    "country": "United Arab Emirates",
    "flag": "🇦🇪",
    "generationLimit": "None (no ancestry program)",
    "processingTime": "N/A",
    "difficulty": "N/A",
    "requirements": "Citizenship rarely granted by ancestry",
    "description": "The UAE does not offer an ancestry-based citizenship program; naturalization is long and restrictive."
  },
  {
    "country": "Belgium",
    "flag": "🇧🇪",
    "generationLimit": "1st generation",
    "processingTime": "12–24 months",
    "difficulty": "Moderate",
    "requirements": "Parent must be Belgian citizen at birth",
    "description": "Belgian citizenship by descent is generally limited to parents; longer processes otherwise."
  },
  {
    "country": "Denmark",
    "flag": "🇩🇰",
    "generationLimit": "1st generation",
    "processingTime": "12–24 months",
    "difficulty": "Moderate",
    "requirements": "Parent must be Danish citizen",
    "description": "Denmark has jus sanguinis but limited extended ancestry eligibility."
  },
  {
    "country": "Finland",
    "flag": "🇫🇮",
    "generationLimit": "1st generation",
    "processingTime": "6–18 months",
    "difficulty": "Moderate",
    "requirements": "Proof of parent citizenship",
    "description": "Finnish descent extends to children of Finnish citizens; extended ancestry pathways are limited."
  },
  {
    "country": "France",
    "flag": "🇫🇷",
    "generationLimit": "1st generation",
    "processingTime": "12–24 months",
    "difficulty": "Moderate",
    "requirements": "Parent a French citizen at birth",
    "description": "France allows descent from a French parent only; extended ancestry is not a standard path."
  },
  {
    "country": "Germany",
    "flag": "🇩🇪",
    "generationLimit": "1st generation (parents) with exceptions",
    "processingTime": "6–18 months",
    "difficulty": "Moderate",
    "requirements": "Birth certificate and proof of German parent citizenship; special cases for persecuted ancestors",
    "description": "German descent mainly through parents; exceptions apply for families affected by historic persecution."
  },
  {
    "country": "Ireland",
    "flag": "🇮🇪",
    "generationLimit": "2nd generation (grandparents)",
    "processingTime": "6–12 months",
    "difficulty": "Moderate",
    "requirements": "Birth certificates, proof of Irish grandparent, register on Foreign Births Register",
    "description": "Ireland’s ancestry program lets you claim citizenship through parents or grandparents without residency requirements." 
  },
  {
    "country": "Italy",
    "flag": "🇮🇹",
    "generationLimit": "2nd generation (parents/grandparents under new law)",
    "processingTime": "12–36 months",
    "difficulty": "Moderate to Hard",
    "requirements": "Proof of lineage from parent or grandparent (post-2025 rules)",
    "description": "Italy has reformed its ancestry rules; citizenship by descent still possible through parents or grandparents with documentation." 
  },
  {
    "country": "Luxembourg",
    "flag": "🇱🇺",
    "generationLimit": "3rd generation",
    "processingTime": "6–18 months",
    "difficulty": "Moderate",
    "requirements": "Proof of descent from Luxembourg ancestors",
    "description": "Luxembourg allows extended descent claims in some cases with good documentation."
  },
  {
    "country": "Netherlands",
    "flag": "🇳🇱",
    "generationLimit": "1st generation",
    "processingTime": "12–24 months",
    "difficulty": "Moderate to Hard",
    "requirements": "Parent Dutch at birth; potential loss rules if parent naturalized",
    "description": "Dutch descent citizenship is strictly through parents and has retention conditions."
  },
  {
    "country": "Norway",
    "flag": "🇳🇴",
    "generationLimit": "1st generation",
    "processingTime": "12–24 months",
    "difficulty": "Moderate",
    "requirements": "Parent Norwegian at birth",
    "description": "Norway relies on jus sanguinis through parents; extended ancestry pathways are limited."
  },
  {
    "country": "Spain",
    "flag": "🇪🇸",
    "generationLimit": "2nd generation",
    "processingTime": "12–36 months",
    "difficulty": "Hard",
    "requirements": "Parent or grandparent Spanish; some special laws historically for grandchildren at times",
    "description": "Spain’s ancestry-based routes often focus on parents or, in limited windows, grandchildren."
  },
  {
    "country": "Switzerland",
    "flag": "🇨🇭",
    "generationLimit": "1st generation",
    "processingTime": "12–36 months",
    "difficulty": "Hard",
    "requirements": "Parent Swiss citizen; cantonal requirements may apply",
    "description": "Swiss descent citizenship requires parent citizenship and can involve local canton processes."
  },
  {
    "country": "Austria",
    "flag": "🇦🇹",
    "generationLimit": "1st generation",
    "processingTime": "12–36 months",
    "difficulty": "Hard",
    "requirements": "Parent Austrian citizen; dual citizenship tightly restricted",
    "description": "Austria generally only offers descent citizenship via parents and rarely permits dual nationality."
  },
  {
    "country": "Greece",
    "flag": "🇬🇷",
    "generationLimit": "2nd generation",
    "processingTime": "12–30 months",
    "difficulty": "Moderate",
    "requirements": "Parent or grandparent registered in Greek municipal rolls",
    "description": "Greece provides ancestry paths for parents or grandparents in many cases."
  },
  {
    "country": "Malta",
    "flag": "🇲🇹",
    "generationLimit": "3rd generation",
    "processingTime": "12–24 months",
    "difficulty": "Moderate",
    "requirements": "Proof of descent within three generations",
    "description": "Malta permits ancestry claims up to third generation with documentation."
  },
  {
    "country": "Portugal",
    "flag": "🇵🇹",
    "generationLimit": "2nd generation",
    "processingTime": "12–24 months",
    "difficulty": "Moderate",
    "requirements": "Parent or grandparent Portuguese",
    "description": "Portugal allows descent through parents or grandparents; also has Sephardic pathways."
  },
  {
    "country": "Hungary",
    "flag": "🇭🇺",
    "generationLimit": "3rd generation",
    "processingTime": "12–18 months",
    "difficulty": "Moderate",
    "requirements": "Parent or grandparent Hungarian; documentation",
    "description": "Hungary provides ancestry citizenship often up to grandparents or great-grandparents." 
  },
{
  "country": "Canada",
  "flag": "🇨🇦",
  "generationLimit": "1st generation",
  "processingTime": "6–18 months",
  "difficulty": "Moderate",
  "requirements": "Parent Canadian at time of birth",
  "description": "Canada allows citizenship by descent for children of Canadian parents; no extended ancestry pathway."
},
{
  "country": "United States",
  "flag": "🇺🇸",
  "generationLimit": "1st generation",
  "processingTime": "6–18 months",
  "difficulty": "Moderate",
  "requirements": "Parent US citizen at time of birth",
  "description": "US provides citizenship by descent for children born abroad to US citizens but not deeper ancestry routes."
},
{
  "country": "Mexico",
  "flag": "🇲🇽",
  "generationLimit": "Unlimited (constitutional)",
  "processingTime": "6–12 months",
  "difficulty": "Moderate",
  "requirements": "Proof of Mexican ancestry or parentage",
  "description": "Mexico extends nationality indefinitely to descendants of Mexicans born abroad, subject to documentation."
},
{
  "country": "Australia",
  "flag": "🇦🇺",
  "generationLimit": "1st generation",
  "processingTime": "6–18 months",
  "difficulty": "Moderate",
  "requirements": "Parent Australian citizen at birth",
  "description": "Australia offers citizenship by descent for children of Australian citizens; no general great-grandparent route."
},
{
  "country": "New Zealand",
  "flag": "🇳🇿",
  "generationLimit": "1st generation",
  "processingTime": "6–18 months",
  "difficulty": "Moderate",
  "requirements": "Parent NZ citizen at birth",
  "description": "New Zealand confers citizenship by descent for first-generation born abroad only."
},
{
  "country": "Israel",
  "flag": "🇮🇱",
  "generationLimit": "Varies (Law of Return)",
  "processingTime": "6–18 months",
  "difficulty": "Moderate",
  "requirements": "Jewish ancestry via Law of Return",
  "description": "Israel’s citizenship route is largely through the Law of Return for those with Jewish ancestry."
},
{
  "country": "Brazil",
  "flag": "🇧🇷",
  "generationLimit": "1st generation",
  "processingTime": "6–18 months",
  "difficulty": "Moderate",
  "requirements": "Parent Brazilian at birth",
  "description": "Brazilian citizenship by descent is limited to parents; ancestry beyond that requires other pathways."
},
{
  "country": "Argentina",
  "flag": "🇦🇷",
  "generationLimit": "1st generation",
  "processingTime": "6–18 months",
  "difficulty": "Moderate",
  "requirements": "Parent Argentine at birth",
  "description": "Argentina offers citizenship to children of Argentine citizens; deeper ancestry claims are rare."
},
{
  "country": "Chile",
  "flag": "🇨🇱",
  "generationLimit": "1st generation",
  "processingTime": "6–18 months",
  "difficulty": "Moderate",
  "requirements": "Parent Chilean at birth",
  "description": "Chile allows citizenship by descent for children of Chilean citizens."
},
{
  "country": "South Africa",
  "flag": "🇿🇦",
  "generationLimit": "1st generation",
  "processingTime": "6–18 months",
  "difficulty": "Moderate",
  "requirements": "Parent South African at birth",
  "description": "South African descent citizenship is parent-based; extended rules are uncommon."
},
{
  "country": "India",
  "flag": "🇮🇳",
  "generationLimit": "None (citizenship by descent limited and complex)",
  "processingTime": "Varies",
  "difficulty": "Hard",
  "requirements": "Parent Indian at birth; additional rules apply",
  "description": "India’s citizenship by descent rules exist but are restricted and complex, especially for generations born abroad."
},
{
  "country": "China",
  "flag": "🇨🇳",
  "generationLimit": "None",
  "processingTime": "N/A",
  "difficulty": "N/A",
  "requirements": "No standard ancestry route",
  "description": "China does not offer a general citizenship-by-descent program beyond parentage at birth."
},
{
  "country": "Russia",
  "flag": "🇷🇺",
  "generationLimit": "None/limited",
  "processingTime": "N/A",
  "difficulty": "High",
  "requirements": "Citizenship by descent extremely limited beyond parents",
  "description": "Russia’s descent routes are limited; naturalization options are more common."
},
{
  "country": "Nigeria",
  "flag": "🇳🇬",
  "generationLimit": "1st generation",
  "processingTime": "12–36 months",
  "difficulty": "Moderate",
  "requirements": "Parent Nigerian citizen at birth",
  "description": "Nigeria offers citizenship by descent for children of Nigerian citizens; extended ancestry is not standard."
},
{
  "country": "Egypt",
  "flag": "🇪🇬",
  "generationLimit": "1st generation",
  "processingTime": "12–36 months",
  "difficulty": "Moderate",
  "requirements": "Parent Egyptian at birth",
  "description": "Egyptian citizenship by descent focuses on parents."
},
{
  "country": "Saudi Arabia",
  "flag": "🇸🇦",
  "generationLimit": "None",
  "processingTime": "N/A",
  "difficulty": "N/A",
  "requirements": "No ancestry program",
  "description": "Saudi Arabia does not offer a general ancestry citizenship path; naturalization is rare."
},
{
  "country": "Pakistan",
  "flag": "🇵🇰",
  "generationLimit": "1st generation",
  "processingTime": "12–24 months",
  "difficulty": "Moderate",
  "requirements": "Parent Pakistani at birth",
  "description": "Pakistan allows citizenship by descent via parents."
},
{
  "country": "Bangladesh",
  "flag": "🇧🇩",
  "generationLimit": "1st generation",
  "processingTime": "12–24 months",
  "difficulty": "Moderate",
  "requirements": "Parent Bangladeshi at birth",
  "description": "Bangladesh citizenship by descent is limited to parents."
},
{
  "country": "Iran",
  "flag": "🇮🇷",
  "generationLimit": "None",
  "processingTime": "N/A",
  "difficulty": "N/A",
  "requirements": "No general ancestry program",
  "description": "Iranian citizenship by descent is limited and complex, often requiring local ties."
},
{
  "country": "Ethiopia",
  "flag": "🇪🇹",
  "generationLimit": "None/limited",
  "processingTime": "N/A",
  "difficulty": "Moderate",
  "requirements": "Parent Ethiopian at birth",
  "description": "Ethiopia focuses on parental descent; extended ancestry paths are uncommon."
},
{
  "country": "Thailand",
  "flag": "🇹🇭",
  "generationLimit": "1st generation",
  "processingTime": "12–24 months",
  "difficulty": "Moderate",
  "requirements": "Parent Thai at birth",
  "description": "Thailand offers citizenship primarily through parents."
},
{
  "country": "Vietnam",
  "flag": "🇻🇳",
  "generationLimit": "1st generation",
  "processingTime": "12–24 months",
  "difficulty": "Moderate",
  "requirements": "Parent Vietnamese at birth",
  "description": "Vietnamese citizenship by descent is parent-focused and does not reach far back."
},
{
  "country": "Philippines",
  "flag": "🇵🇭",
  "generationLimit": "Unlimited (jus sanguinis)",
  "processingTime": "6–18 months",
  "difficulty": "Moderate",
  "requirements": "Proof of Filipino parent or ancestor birth certificate",
  "description": "The Philippines accepts citizenship by descent through the bloodline even for later generations with documentation."
},
{
  "country": "Israel",
  "flag": "🇮🇱",
  "generationLimit": "Law of Return",
  "processingTime": "6–18 months",
  "difficulty": "Moderate",
  "requirements": "Jewish ancestry via Law of Return",
  "description": "Citizenship for those with Jewish ancestry under the Law of Return."
},
{
  "country": "Ukraine",
  "flag": "🇺🇦",
  "generationLimit": "1st generation",
  "processingTime": "12–36 months",
  "difficulty": "Moderate",
  "requirements": "Parent Ukrainian at birth",
  "description": "Ukraine allows citizenship by descent through parents."
},
{
  "country": "Belarus",
  "flag": "🇧🇾",
  "generationLimit": "1st generation",
  "processingTime": "12–36 months",
  "difficulty": "Moderate",
  "requirements": "Parent Belarusian at birth",
  "description": "Belarus offers citizenship via parents; extended ancestry routes are limited."
}
];

export function AncestryPage() {
  const [selectedAncestry, setSelectedAncestry] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCountries = ancestryCountries.filter(country =>
    country.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-[#0F1B2D] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Ancestry-Based Citizenship</h1>
          <p className="text-xl text-gray-300">
            Discover citizenship opportunities through your family heritage.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-[#F4F1EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl mb-6 text-[#0F1B2D]">How Citizenship by Ancestry Works</h2>
            <p className="text-lg text-[#4A5568]">
              Many countries allow descendants of their former citizens to reclaim citizenship. 
              This is often called citizenship by descent or jure sanguinis (by blood).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-[#1F4E8C] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl mb-3 text-[#0F1B2D]">Research Your Heritage</h3>
              <p className="text-[#4A5568]">
                Trace your family tree to identify potential citizenship claims through parents, grandparents, or earlier generations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-[#0E7C66] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-xl mb-3 text-[#0F1B2D]">Gather Documents</h3>
              <p className="text-[#4A5568]">
                Collect birth certificates, marriage records, naturalization papers, and other proof of lineage.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-[#C6A84E] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl mb-3 text-[#0F1B2D]">Submit Application</h3>
              <p className="text-[#4A5568]">
                Apply through the country's consulate or government office with your documented proof of ancestry.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="border-b border-[#0F1B2D]/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4A5568]" />
            <input
              type="text"
              placeholder="Search by country name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-[#FAFAFA] border border-[#0F1B2D]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4E8C]"
            />
          </div>
        </div>
      </section>

      {/* Country List */}
      <section className="py-12 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCountries.map((country, index) => (
              <motion.div
                key={country.country}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-xl border border-[#0F1B2D]/10 p-6 hover:border-[#1F4E8C] hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{country.flag}</span>
                    <div>
                      <h3 className="text-xl text-[#0F1B2D]">{country.country}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`px-2 py-0.5 rounded text-xs ${
                          country.difficulty === 'Easy to Moderate'
                            ? 'bg-[#0E7C66]/10 text-[#0E7C66]'
                            : country.difficulty === 'Moderate'
                            ? 'bg-[#C6A84E]/10 text-[#C6A84E]'
                            : 'bg-[#4A5568]/10 text-[#4A5568]'
                        }`} style={{ fontWeight: 600 }}>
                          {country.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-[#4A5568] mb-6 leading-relaxed">
                  {country.description}
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-[#1F4E8C] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-[#4A5568]">Generation Limit</div>
                      <div className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                        {country.generationLimit}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-[#0E7C66] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-[#4A5568]">Processing Time</div>
                      <div className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                        {country.processingTime}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#C6A84E] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-[#4A5568]">Key Requirements</div>
                      <div className="text-sm text-[#0F1B2D]">
                        {country.requirements}
                      </div>
                    </div>
                  </div>
                </div>

                <button className="w-full px-6 py-3 bg-[#1F4E8C] text-white rounded-lg hover:bg-[#0E7C66] transition-colors" style={{ fontWeight: 600 }}>
                  Start Eligibility Check
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl mb-8 text-[#0F1B2D] text-center">Tips for Success</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-6 bg-[#F4F1EA] rounded-lg">
                <CheckCircle className="w-6 h-6 text-[#0E7C66] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="mb-2 text-[#0F1B2D]">Start Early</h4>
                  <p className="text-[#4A5568]">
                    Document gathering can take months or years. Begin researching your family tree as soon as possible.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6 bg-[#F4F1EA] rounded-lg">
                <CheckCircle className="w-6 h-6 text-[#0E7C66] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="mb-2 text-[#0F1B2D]">Get Apostilles</h4>
                  <p className="text-[#4A5568]">
                    Most countries require documents to be apostilled for international recognition. Factor this into your timeline.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6 bg-[#F4F1EA] rounded-lg">
                <CheckCircle className="w-6 h-6 text-[#0E7C66] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="mb-2 text-[#0F1B2D]">Consider Legal Help</h4>
                  <p className="text-[#4A5568]">
                    Ancestry cases can be complex. Consider working with specialized immigration attorneys or genealogists.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6 bg-[#F4F1EA] rounded-lg">
                <AlertCircle className="w-6 h-6 text-[#C6A84E] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="mb-2 text-[#0F1B2D]">Watch for Law Changes</h4>
                  <p className="text-[#4A5568]">
                    Ancestry citizenship laws can change. Some countries have opened or closed programs in recent years.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0F1B2D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-6">Track Your Ancestry Journey</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Add countries to your portfolio and track the documentation process with our step-by-step guides.
          </p>
          <button className="px-8 py-4 bg-[#0E7C66] text-white rounded-lg hover:bg-[#1F4E8C] transition-colors" style={{ fontWeight: 600 }}>
            Start Your Portfolio
          </button>
        </div>
      </section>
    </div>
  );
}
