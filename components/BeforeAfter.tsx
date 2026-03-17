"use client";

import { motion } from 'framer-motion';
import { ArrowRight, X, Check, TrendingUp, Clock, Users, Zap } from 'lucide-react';
import { useTheme } from "@/context/ThemeContext";

const transformations = [
  {
    id: 1,
    category: 'Lead Generation',
    before: {
      title: 'Scattered Lead Sources',
      pain: 'Leads coming from multiple sources with no tracking and slow follow-up.',
      metrics: ['Manual data entry', '24hr+ response time', '15% conversion rate']
    },
    after: {
      title: 'Unified Lead Engine',
      result: 'All leads captured, scored, and auto-assigned with instant sequences.',
      metrics: ['Auto-capture across channels', '<5 min response time', '45% conversion rate']
    },
    icon: <Users className="w-5 h-5" />
  },
  {
    id: 2,
    category: 'Website Performance',
    before: {
      title: 'Outdated Property Website',
      pain: 'Slow pages, weak mobile experience, and templates that do not convert.',
      metrics: ['8s+ load time', '70% bounce rate', '2% inquiry rate']
    },
    after: {
      title: 'High-Converting Platform',
      result: 'Fast, mobile-first site with integrated lead capture and virtual tours.',
      metrics: ['<2s load time', '25% bounce rate', '12% inquiry rate']
    },
    icon: <Zap className="w-5 h-5" />
  },
  {
    id: 3,
    category: 'Sales Process',
    before: {
      title: 'Manual Sales Chaos',
      pain: 'No pipeline visibility and too much admin work across disconnected tools.',
      metrics: ['No pipeline visibility', 'Forgotten follow-ups', '5+ hours/day admin']
    },
    after: {
      title: 'Automated Sales Machine',
      result: 'CRM workflows with reminders and live reporting for every stage.',
      metrics: ['Full pipeline visibility', 'Zero missed follow-ups', '1 hour/day admin']
    },
    icon: <TrendingUp className="w-5 h-5" />
  },
  {
    id: 4,
    category: 'Response Time',
    before: {
      title: 'Delayed Buyer Response',
      pain: 'Inquiries waited for hours and buyers often moved to competitors.',
      metrics: ['24-48hr response', 'Lost hot leads', 'No after-hours support']
    },
    after: {
      title: 'Instant AI Response',
      result: '24/7 AI-first response that qualifies leads and books appointments.',
      metrics: ['<1 min response', 'Every lead engaged', '24/7 availability']
    },
    icon: <Clock className="w-5 h-5" />
  }
];

export default function BeforeAfter() {
  const { isDark } = useTheme();

  return (
    <section className={`py-24 ${isDark ? 'bg-[#001a1f]' : 'bg-white'}`}>
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f6ff82] rounded-full mb-6">
            <span className="w-2 h-2 bg-[#003942] rounded-full" />
            <span className="text-sm font-medium text-[#003942]">Transformation Snapshot</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-[#003942]'} mb-4`}>
            Before & <span className={`${isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#f6ff82] to-[#d4e682]' : 'text-transparent bg-clip-text bg-gradient-to-r from-[#003942] to-[#005f73]'}`}>After</span>
          </h2>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-lg max-w-3xl mx-auto`}>
            Each block shows the exact shift from current challenge to measurable outcome, without needing hover interaction.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {transformations.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <div className={`rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden ${isDark ? 'bg-[#002428] border-[#003942]/50' : 'bg-white border-gray-100'}`}>
                <div className="p-5 border-b border-[#003942]/10 flex items-center justify-between gap-3 flex-wrap">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#003942] text-white text-xs font-medium rounded-full">
                    {item.icon}
                    {item.category}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#003942] bg-[#f6ff82] px-3 py-1 rounded-full">
                    Side-by-side view
                  </span>
                </div>

                <div className="p-5 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-stretch">
                  <div className={`rounded-xl border p-4 ${isDark ? 'bg-[#001a1f] border-red-500/30' : 'bg-red-50 border-red-100'}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                        <X className="w-4 h-4 text-red-600" />
                      </span>
                      <h3 className={`text-sm font-semibold uppercase tracking-wide ${isDark ? 'text-red-300' : 'text-red-700'}`}>Before</h3>
                    </div>
                    <h4 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-[#003942]'}`}>{item.before.title}</h4>
                    <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.before.pain}</p>
                    <div className="space-y-2">
                      {item.before.metrics.map((metric, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <span className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                          <span className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{metric}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hidden md:flex items-center justify-center px-1">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center ${isDark ? 'bg-[#f6ff82] text-[#003942]' : 'bg-[#003942] text-white'}`}>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>

                  <div className={`rounded-xl border p-4 ${isDark ? 'bg-[#003942]/35 border-[#f6ff82]/40' : 'bg-[#f6ff82]/20 border-[#f6ff82]'}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-6 h-6 rounded-full bg-[#f6ff82] flex items-center justify-center">
                        <Check className="w-4 h-4 text-[#003942]" />
                      </span>
                      <h3 className={`text-sm font-semibold uppercase tracking-wide ${isDark ? 'text-[#f6ff82]' : 'text-[#003942]'}`}>After</h3>
                    </div>
                    <h4 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-[#003942]'}`}>{item.after.title}</h4>
                    <p className={`text-sm mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{item.after.result}</p>
                    <div className="space-y-2">
                      {item.after.metrics.map((metric, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <span className="w-1.5 h-1.5 bg-[#f6ff82] rounded-full" />
                          <span className={`${isDark ? 'text-white' : 'text-[#003942]'} font-medium`}>{metric}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className={`inline-flex items-center gap-3 px-8 py-4 font-medium rounded-full transition-all duration-300 shadow-lg ${isDark ? 'bg-gradient-to-r from-[#f6ff82] to-[#d4e682] text-[#003942] hover:shadow-[#f6ff82]/30 hover:shadow-xl' : 'bg-gradient-to-r from-[#003942] to-[#005f73] text-white hover:shadow-[#003942]/30 hover:shadow-xl'}`}
          >
            <span>Get Your Transformation</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
