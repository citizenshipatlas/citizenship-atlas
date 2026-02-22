import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Globe,
  Target,
  Clock,
  TrendingUp,
  FileText,
  CheckCircle,
  AlertCircle,
  Plus,
  ChevronRight
} from 'lucide-react';

export function PortfolioPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'tracking' | 'documents'>('overview');

  const portfolioCountries = [
    {
      id: 'portugal',
      name: 'Portugal',
      flag: '🇵🇹',
      status: 'In Progress',
      pathway: 'Golden Visa',
      progress: 60,
      nextStep: 'Submit biometric data',
      dueDate: 'Mar 15, 2026',
      documentsComplete: 8,
      documentsTotal: 12
    },
    {
      id: 'ireland',
      name: 'Ireland',
      flag: '🇮🇪',
      status: 'Eligible',
      pathway: 'Ancestry',
      progress: 25,
      nextStep: 'Gather ancestry documents',
      dueDate: 'Apr 30, 2026',
      documentsComplete: 3,
      documentsTotal: 8
    },
    {
      id: 'canada',
      name: 'Canada',
      flag: '🇨🇦',
      status: 'Researching',
      pathway: 'Express Entry',
      progress: 10,
      nextStep: 'Take language test',
      dueDate: 'May 20, 2026',
      documentsComplete: 1,
      documentsTotal: 10
    }
  ];

  const upcomingTasks = [
    {
      title: 'Portuguese language A2 exam',
      country: 'Portugal',
      date: 'Mar 10, 2026',
      priority: 'high'
    },
    {
      title: 'Apostille birth certificate',
      country: 'Ireland',
      date: 'Mar 20, 2026',
      priority: 'medium'
    },
    {
      title: 'Criminal background check',
      country: 'Portugal',
      date: 'Mar 25, 2026',
      priority: 'high'
    },
    {
      title: 'IELTS examination',
      country: 'Canada',
      date: 'Apr 5, 2026',
      priority: 'medium'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Header */}
      <section className="bg-[#0F1B2D] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Your Citizenship Portfolio</h1>
          <p className="text-xl text-gray-300">
            Track your citizenship applications and manage your global strategy.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-6 border border-[#0F1B2D]/10"
          >
            <Globe className="w-10 h-10 text-[#1F4E8C] mb-3" />
            <div className="text-3xl mb-1 text-[#0F1B2D]" style={{ fontWeight: 700 }}>3</div>
            <div className="text-sm text-[#4A5568]">Active Applications</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 border border-[#0F1B2D]/10"
          >
            <Target className="w-10 h-10 text-[#0E7C66] mb-3" />
            <div className="text-3xl mb-1 text-[#0F1B2D]" style={{ fontWeight: 700 }}>185+</div>
            <div className="text-sm text-[#4A5568]">Projected Visa-Free</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 border border-[#0F1B2D]/10"
          >
            <Clock className="w-10 h-10 text-[#C6A84E] mb-3" />
            <div className="text-3xl mb-1 text-[#0F1B2D]" style={{ fontWeight: 700 }}>8</div>
            <div className="text-sm text-[#4A5568]">Tasks This Month</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-6 border border-[#0F1B2D]/10"
          >
            <TrendingUp className="w-10 h-10 text-[#1F4E8C] mb-3" />
            <div className="text-3xl mb-1 text-[#0F1B2D]" style={{ fontWeight: 700 }}>45%</div>
            <div className="text-sm text-[#4A5568]">Overall Progress</div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mb-8 border-b border-[#0F1B2D]/10">
          <div className="flex gap-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'tracking', label: 'Application Tracking' },
              { id: 'documents', label: 'Documents' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 px-2 transition-colors ${
                  activeTab === tab.id
                    ? 'text-[#1F4E8C] border-b-2 border-[#1F4E8C]'
                    : 'text-[#4A5568] hover:text-[#1F4E8C]'
                }`}
                style={{ fontWeight: activeTab === tab.id ? 600 : 400 }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Active Countries */}
              <div>
                <h2 className="text-2xl mb-6 text-[#0F1B2D]">Active Countries</h2>
                <div className="space-y-4">
                  {portfolioCountries.map((country, index) => (
                    <motion.div
                      key={country.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-xl p-6 border border-[#0F1B2D]/10 hover:border-[#1F4E8C] hover:shadow-lg transition-all"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-4xl">{country.flag}</span>
                          <div>
                            <h3 className="text-xl text-[#0F1B2D]">{country.name}</h3>
                            <p className="text-sm text-[#4A5568]">{country.pathway}</p>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm ${
                          country.status === 'In Progress'
                            ? 'bg-[#0E7C66]/10 text-[#0E7C66]'
                            : country.status === 'Eligible'
                            ? 'bg-[#1F4E8C]/10 text-[#1F4E8C]'
                            : 'bg-[#F4F1EA] text-[#4A5568]'
                        }`} style={{ fontWeight: 600 }}>
                          {country.status}
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between mb-2 text-sm">
                          <span className="text-[#4A5568]">Overall Progress</span>
                          <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>{country.progress}%</span>
                        </div>
                        <div className="h-2 bg-[#F4F1EA] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#1F4E8C] rounded-full transition-all"
                            style={{ width: `${country.progress}%` }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-[#4A5568] mb-1">Next Step</div>
                          <div className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                            {country.nextStep}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-[#4A5568] mb-1">Due Date</div>
                          <div className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                            {country.dueDate}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-[#0F1B2D]/10">
                        <div className="flex items-center gap-2 text-sm">
                          <FileText className="w-4 h-4 text-[#4A5568]" />
                          <span className="text-[#4A5568]">
                            Documents: {country.documentsComplete}/{country.documentsTotal}
                          </span>
                        </div>
                        <button className="text-[#1F4E8C] text-sm flex items-center gap-1 hover:gap-2 transition-all" style={{ fontWeight: 600 }}>
                          View Details
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <button className="w-full mt-4 py-4 border-2 border-dashed border-[#1F4E8C] text-[#1F4E8C] rounded-xl hover:bg-[#1F4E8C]/5 transition-colors flex items-center justify-center gap-2" style={{ fontWeight: 600 }}>
                  <Plus className="w-5 h-5" />
                  Add New Country
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Upcoming Tasks */}
              <div className="bg-white rounded-xl p-6 border border-[#0F1B2D]/10">
                <h3 className="text-lg mb-4 text-[#0F1B2D]">Upcoming Tasks</h3>
                <div className="space-y-3">
                  {upcomingTasks.map((task, index) => (
                    <div key={index} className="pb-3 border-b border-[#0F1B2D]/10 last:border-0">
                      <div className="flex items-start gap-2 mb-1">
                        {task.priority === 'high' ? (
                          <AlertCircle className="w-4 h-4 text-[#C6A84E] flex-shrink-0 mt-0.5" />
                        ) : (
                          <Clock className="w-4 h-4 text-[#4A5568] flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <div className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                            {task.title}
                          </div>
                          <div className="text-xs text-[#4A5568]">{task.country}</div>
                        </div>
                      </div>
                      <div className="text-xs text-[#4A5568] ml-6">{task.date}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Regional Distribution */}
              <div className="bg-white rounded-xl p-6 border border-[#0F1B2D]/10">
                <h3 className="text-lg mb-4 text-[#0F1B2D]">Regional Distribution</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-[#4A5568]">Europe</span>
                      <span className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>67%</span>
                    </div>
                    <div className="h-2 bg-[#F4F1EA] rounded-full">
                      <div className="h-full bg-[#1F4E8C] rounded-full" style={{ width: '67%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-[#4A5568]">Americas</span>
                      <span className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>33%</span>
                    </div>
                    <div className="h-2 bg-[#F4F1EA] rounded-full">
                      <div className="h-full bg-[#0E7C66] rounded-full" style={{ width: '33%' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-[#0F1B2D] text-white rounded-xl p-6">
                <h3 className="text-lg mb-4">Need Help?</h3>
                <p className="text-sm text-gray-300 mb-4">
                  Get personalized advice from our citizenship experts.
                </p>
                <button className="w-full px-4 py-3 bg-[#0E7C66] text-white rounded-lg hover:bg-[#1F4E8C] transition-colors" style={{ fontWeight: 600 }}>
                  Book Consultation
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Application Tracking Tab */}
        {activeTab === 'tracking' && (
          <div className="bg-white rounded-xl p-8 border border-[#0F1B2D]/10">
            <h2 className="text-2xl mb-6 text-[#0F1B2D]">Application Timeline</h2>
            <p className="text-[#4A5568] mb-8">
              Track the status and timeline of all your citizenship applications in one place.
            </p>
            <div className="space-y-8">
              {portfolioCountries.map((country, index) => (
                <div key={country.id} className="border-l-4 border-[#1F4E8C] pl-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{country.flag}</span>
                    <h3 className="text-xl text-[#0F1B2D]">{country.name}</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#0E7C66] mt-0.5" />
                      <div>
                        <div className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>Application Submitted</div>
                        <div className="text-xs text-[#4A5568]">Feb 1, 2026</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 border-2 border-[#1F4E8C] rounded-full mt-0.5" />
                      <div>
                        <div className="text-sm text-[#0F1B2D]" style={{ fontWeight: 600 }}>Document Verification</div>
                        <div className="text-xs text-[#4A5568]">In Progress</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 border-2 border-[#4A5568]/30 rounded-full mt-0.5" />
                      <div>
                        <div className="text-sm text-[#4A5568]">Interview Scheduled</div>
                        <div className="text-xs text-[#4A5568]">Pending</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === 'documents' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {portfolioCountries.map((country) => (
              <div key={country.id} className="bg-white rounded-xl p-6 border border-[#0F1B2D]/10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{country.flag}</span>
                  <h3 className="text-xl text-[#0F1B2D]">{country.name}</h3>
                </div>
                <div className="mb-4">
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="text-[#4A5568]">Documents Complete</span>
                    <span className="text-[#0F1B2D]" style={{ fontWeight: 600 }}>
                      {country.documentsComplete}/{country.documentsTotal}
                    </span>
                  </div>
                  <div className="h-2 bg-[#F4F1EA] rounded-full">
                    <div
                      className="h-full bg-[#0E7C66] rounded-full"
                      style={{ width: `${(country.documentsComplete / country.documentsTotal) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#0E7C66]" />
                    <span className="text-[#0F1B2D]">Passport copy</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#0E7C66]" />
                    <span className="text-[#0F1B2D]">Birth certificate</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <AlertCircle className="w-4 h-4 text-[#C6A84E]" />
                    <span className="text-[#4A5568]">Criminal background check</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <AlertCircle className="w-4 h-4 text-[#C6A84E]" />
                    <span className="text-[#4A5568]">Proof of funds</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
