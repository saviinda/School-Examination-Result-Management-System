import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { BarChart3, LineChart as LucideLineChart, TrendingUp, BookOpen, AlertCircle } from 'lucide-react';
import dynamic from 'next/dynamic';

// Dynamic import of Recharts to bypass SSR issues in Next.js Pages router
const ResponsiveContainer = dynamic(() => import('recharts').then((mod) => mod.ResponsiveContainer), { ssr: false });
const AreaChart = dynamic(() => import('recharts').then((mod) => mod.AreaChart), { ssr: false });
const Area = dynamic(() => import('recharts').then((mod) => mod.Area), { ssr: false });
const XAxis = dynamic(() => import('recharts').then((mod) => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then((mod) => mod.YAxis), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then((mod) => mod.CartesianGrid), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then((mod) => mod.Tooltip), { ssr: false });
const BarChart = dynamic(() => import('recharts').then((mod) => mod.BarChart), { ssr: false });
const Bar = dynamic(() => import('recharts').then((mod) => mod.Bar), { ssr: false });
const Legend = dynamic(() => import('recharts').then((mod) => mod.Legend), { ssr: false });

const PERFORMANCE_DATA = [
  { term: 'Midterm 2025', math: 85, science: 78, history: 82, english: 88, cs: 92 },
  { term: 'Finals 2025', math: 88, science: 84, history: 85, english: 90, cs: 95 },
  { term: 'Midterm 2026', math: 92, science: 87, history: 90, english: 89, cs: 98 }
];

const CLASS_AVERAGES = [
  { subject: 'Advanced Math', classAvg: 76, topScore: 98, studentAvg: 92 },
  { subject: 'Quantum Physics', classAvg: 68, topScore: 95, studentAvg: 87 },
  { subject: 'Organic Chemistry', classAvg: 72, topScore: 92, studentAvg: 78 },
  { subject: 'English Literature', classAvg: 80, topScore: 96, studentAvg: 89 },
  { subject: 'Modern World History', classAvg: 74, topScore: 98, studentAvg: 90 },
  { subject: 'Computer Science', classAvg: 82, topScore: 100, studentAvg: 98 }
];

export default function Performance() {
  const [selectedStudent, setSelectedStudent] = useState('STD101');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <Header />
      <main className="flex-grow bg-slate-950 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-4 mb-8">
            <h1 className="font-outfit text-4xl font-extrabold text-white">Student Academic Analytics</h1>
            <p className="text-slate-400 max-w-xl mx-auto text-sm">
              Visualize grades, track historical metrics, compare with class averages, and identify subject-wise growth.
            </p>
          </div>

          {/* Quick Info Alert */}
          <div className="flex items-center space-x-3 rounded-2xl border border-primary-500/20 bg-primary-950/20 p-4 max-w-3xl mx-auto text-xs text-primary-200">
            <AlertCircle className="h-5 w-5 shrink-0 text-primary-400" />
            <span>Currently viewing dashboard analytics for Demo Student: <strong>Julian Alexander (STD101)</strong>. These charts reflect dynamic statistics calculated automatically by the database marks modules.</span>
          </div>

          {mounted ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Term Wise Performance Line Chart */}
              <div className="rounded-3xl border border-slate-900 bg-slate-900/10 p-6 space-y-6">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-primary-500" />
                  <h2 className="text-lg font-bold text-white">Historical Score Trends</h2>
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={PERFORMANCE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorMath" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorCS" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#161e2e" />
                      <XAxis dataKey="term" stroke="#4b5563" fontSize={10} />
                      <YAxis stroke="#4b5563" fontSize={10} domain={[60, 100]} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', fontSize: '12px' }} />
                      <Area type="monotone" dataKey="math" name="Mathematics" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorMath)" strokeWidth={2} />
                      <Area type="monotone" dataKey="cs" name="Computer Science" stroke="#22c55e" fillOpacity={1} fill="url(#colorCS)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[10px] text-slate-500 leading-relaxed text-center">
                  Plotting exam score margins over consecutive semestral midterms and final sessions.
                </p>
              </div>

              {/* Class Average Comparison Bar Chart */}
              <div className="rounded-3xl border border-slate-900 bg-slate-900/10 p-6 space-y-6">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-primary-500" />
                  <h2 className="text-lg font-bold text-white">Subject vs. Class Averages</h2>
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CLASS_AVERAGES} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#161e2e" />
                      <XAxis dataKey="subject" stroke="#4b5563" fontSize={8} />
                      <YAxis stroke="#4b5563" fontSize={10} domain={[0, 100]} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', fontSize: '12px' }} />
                      <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                      <Bar dataKey="studentAvg" name="Julian's Score" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="classAvg" name="Class Average" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="topScore" name="Top Mark" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[10px] text-slate-500 leading-relaxed text-center">
                  Subject breakdown comparing personal averages with general classroom standards and high marks.
                </p>
              </div>

            </div>
          ) : (
            <div className="text-center text-slate-500 py-20 text-sm">Rendering interactive charts...</div>
          )}

          {/* Subject Catalog list summaries */}
          <div className="rounded-3xl border border-slate-900 bg-slate-900/10 p-8 space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-primary-400" />
              Syllabus Diagnostic Analysis
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 space-y-2">
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded">STRENGTHS</span>
                <h3 className="text-sm font-bold text-white pt-2">Advanced Mathematics &amp; CS</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Julian ranks in the top 5% of class blocks for computational problems and logical syntax creation.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 space-y-2">
                <span className="text-[10px] font-bold text-amber-400 bg-amber-950 px-2 py-0.5 rounded">OPPORTUNITIES</span>
                <h3 className="text-sm font-bold text-white pt-2">Organic Chemistry</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Practical laboratory documentation scores average slightly lower than theoretical test results.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 space-y-2">
                <span className="text-[10px] font-bold text-blue-400 bg-blue-950 px-2 py-0.5 rounded">OUTLOOK</span>
                <h3 className="text-sm font-bold text-white pt-2">Modern World History</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Consistently high scores are maintained across historical compositions and analytical essays.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
