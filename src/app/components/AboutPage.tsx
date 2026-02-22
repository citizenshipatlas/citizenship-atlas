import { motion } from 'motion/react';
import { Globe, Target, Shield, Users, TrendingUp, Heart, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-[#0F1B2D] text-white py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl sm:text-6xl mb-6">
              The Comparison Engine for Second Citizenship
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Citizenship Atlas is a research and discovery platform that helps users identify countries 
              they may be eligible for, understand pathways, and connect with vetted partner agencies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-[#F4F1EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl mb-6 text-[#0F1B2D]">Our Mission</h2>
              <p className="text-lg text-[#4A5568] mb-6 leading-relaxed">
                We exist to be the trusted discovery layer between globally minded individuals and 
                qualified immigration agencies. The citizenship process is complex and often confusing — 
                we make it clear, transparent, and accessible.
              </p>
              <p className="text-lg text-[#4A5568] leading-relaxed">
                Citizenship Atlas functions as a smart gateway and decision engine, helping you understand 
                your options before connecting you with specialists who can guide you through the process.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MTMxODY4OXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Data analytics dashboard"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4 text-[#0F1B2D]">What We Do</h2>
            <p className="text-xl text-[#4A5568] max-w-2xl mx-auto">
              We're not a law firm. We're your research partner and agency matchmaker.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Globe,
                title: 'Eligibility Discovery',
                description: 'Help users identify countries they may qualify for based on ancestry, investment capacity, or other pathways.'
              },
              {
                icon: Target,
                title: 'Neutral Comparisons',
                description: 'Provide unbiased, data-forward comparisons of citizenship programs without sales pressure.'
              },
              {
                icon: Users,
                title: 'Agency Matching',
                description: 'Connect users with vetted immigration agencies that specialize in their chosen pathway and country.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#F4F1EA] rounded-xl p-8 text-center"
              >
                <item.icon className="w-12 h-12 text-[#1F4E8C] mx-auto mb-4" />
                <h3 className="text-xl mb-3 text-[#0F1B2D]">{item.title}</h3>
                <p className="text-[#4A5568]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-[#F4F1EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4 text-[#0F1B2D]">Our Values</h2>
            <p className="text-xl text-[#4A5568] max-w-2xl mx-auto">
              What guides us in building the world's most trusted citizenship intelligence platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Transparency First',
                description: 'We disclose our partner relationships and never hide our business model from users.'
              },
              {
                icon: CheckCircle,
                title: 'Data Integrity',
                description: 'We source from official government publications and update our database continuously.'
              },
              {
                icon: Target,
                title: 'Clarity Over Hype',
                description: 'No sensationalism. We provide clear, strategic intelligence without misleading promises.'
              },
              {
                icon: Users,
                title: 'Vetted Partners Only',
                description: 'We carefully screen every agency partner to ensure expertise, transparency, and professionalism.'
              },
              {
                icon: TrendingUp,
                title: 'User-Centric Design',
                description: 'We build tools that help users make informed decisions, not just generate leads.'
              },
              {
                icon: Heart,
                title: 'Human-Centered',
                description: 'Behind every search is a family story. We treat your journey with care and respect.'
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-8"
              >
                <value.icon className="w-12 h-12 text-[#1F4E8C] mb-4" />
                <h3 className="text-xl mb-3 text-[#0F1B2D]">{value.title}</h3>
                <p className="text-[#4A5568]">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 bg-[#0F1B2D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Who We Serve</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Citizenship Atlas is designed for globally minded individuals seeking clarity and optionality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Digital Nomads',
                description: 'Location-independent professionals building flexible lifestyles across borders.'
              },
              {
                title: 'Investors',
                description: 'High-net-worth individuals diversifying their portfolio with strategic residencies.'
              },
              {
                title: 'Founders',
                description: 'Entrepreneurs seeking optimal jurisdictions for business and talent mobility.'
              },
              {
                title: 'Families',
                description: 'Parents planning intergenerational citizenship strategies for their children.'
              }
            ].map((audience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <h3 className="text-xl mb-3">{audience.title}</h3>
                <p className="text-gray-300 text-sm">{audience.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Make Money */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl mb-4 text-[#0F1B2D]">How We Make Money</h2>
            <p className="text-xl text-[#4A5568]">
              We believe in transparency about our business model.
            </p>
          </div>

          <div className="bg-[#F4F1EA] rounded-2xl p-8">
            <p className="text-lg text-[#4A5568] mb-6 leading-relaxed">
              Citizenship Atlas partners with experienced immigration agencies worldwide. When we connect 
              you with an agency and you choose to work with them, we may receive a referral fee. This is 
              standard practice in the industry and allows us to keep our research tools free for users.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-[#0E7C66] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>You never pay us directly</p>
                  <p className="text-[#4A5568]">All payments go to the agency handling your case</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-[#0E7C66] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>No hidden costs</p>
                  <p className="text-[#4A5568]">Agencies provide transparent pricing upfront</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-[#0E7C66] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>No obligation</p>
                  <p className="text-[#4A5568]">Browse, research, and decide at your own pace</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner With Us */}
      <section className="py-16 bg-[#F4F1EA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4 text-[#0F1B2D]">Immigration Agency Partner?</h2>
          <p className="text-xl text-[#4A5568] mb-8">
            We're always looking to work with experienced, transparent immigration specialists.
          </p>
          <button className="px-8 py-4 bg-[#1F4E8C] text-white rounded-lg hover:bg-[#0E7C66] transition-colors" style={{ fontWeight: 600 }}>
            Apply to Partner With Us
          </button>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-white border-t border-[#0F1B2D]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F4F1EA] border-l-4 border-[#C6A84E] rounded-lg p-6">
            <h3 className="mb-3 text-[#0F1B2D]" style={{ fontWeight: 600 }}>Important Disclaimer</h3>
            <p className="text-sm text-[#4A5568] leading-relaxed mb-3">
              Citizenship Atlas is not a law firm and does not provide legal advice. We are a research and 
              referral platform. All information on this site is for educational purposes only.
            </p>
            <p className="text-sm text-[#4A5568] leading-relaxed">
              Immigration law is complex and varies by individual circumstances. Always consult with qualified 
              immigration attorneys and official government sources before making citizenship or residency decisions. 
              We may receive compensation for referrals to partner agencies, but we only recommend partners we have 
              vetted and believe provide quality service.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
