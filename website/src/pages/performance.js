import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { BarChart3, LineChart as LucideLineChart, TrendingUp, BookOpen, AlertCircle, Search } from 'lucide-react';
import dynamic from 'next/dynamic';

// Dynamic import of Recharts to bypass Next.js SSR issues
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

const MOCK_HISTORICAL = [
  { term: 'Midterm Evaluation', percentage: 92 },
  { term: 'Quantum Assessment', percentage: 90 },
  { term: 'Binary Logic Paper', percentage: 98 }
];

const MOCK_COMPARISON = [
  { subject: 'Advanced Math', classAvg: 76, topScore: 98, studentAvg: 92 },
  { subject: 'Quantum Physics', classAvg: 68, topScore: 95, studentAvg: 87 },
  { subject: 'Computer Science', classAvg: 82, topScore: 100, studentAvg: 98 }
];

export default function Performance() {
  const [studentId, setStudentId] = useState('STD101');
  const [searchQuery, setSearchQuery] = useState('STD101');
  const [data, setData] = useState({ student: null, classAverages: [], historicalTrends: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchAnalytics(searchQuery);
  }, [searchQuery]);

  const fetchAnalytics = async (queryId) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/analytics?studentId=${queryId.trim()}`);
      const json = await res.json();
      if (json.success) {
        setData({
          student: json.student,
          classAverages: json.classAverages,
          historicalTrends: json.historicalTrends
        });
      } else {
        setError(json.message || 'Error loading analytics. Displaying simulation models.');
        setData({
          student: { firstName: 'Simulation Mode', lastName: 'Preview', studentId: 'MOCK' },
          classAverages: MOCK_COMPARISON,
          historicalTrends: MOCK_HISTORICAL
        });
      }
    } catch (err) {
      setError('Cannot connect to database. Displaying simulation models.');
      setData({
        student: { firstName: 'Simulation Mode', lastName: 'Preview', studentId: 'MOCK' },
        classAverages: MOCK_COMPARISON,
        historicalTrends: MOCK_HISTORICAL
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (studentId.trim()) {
      setSearchQuery(studentId.trim());
    }
  };

  return (
    <>
      <Header />
      <main className="flex-grow bg-slate-950 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-4 mb-8">
            <h1 className="font-outfit text-4xl font-extrabold text-white">Student Academic Analytics</h1>
            <p className="text-slate-400 max-w-xl mx-auto text-sm">
              Visualize grades, track historical progress over time, and compare scores dynamically with classroom standards.
            </p>
          </div>

          {/* Search Box */}
          <div className="bg-slate-900/30 border border-slate-900 rounded-3xl p-6 max-w-xl mx-auto backdrop-blur">
            <form onSubmit={handleSearch} className="flex gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Enter Student ID (e.g., STD101)..."
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-xs text-slate-200 placeholder-slate-500 focus:border-primary-500 focus:outline-none transition-colors"
                  required
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-primary-600 to-primary-800 hover:brightness-110 px-5 py-2.5 text-xs font-semibold text-white transition-all shadow-md"
              >
                Analyze Progress
              </button>
            </form>
            {error && (
              <p className="mt-3 text-[10px] text-amber-400 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1.5 shrink-0" />
                {error}
              </p>
            )}
          </div>

          {/* Dashboard Info Banner */}
          {data.student && (
            <div className="flex items-center space-x-3 rounded-2xl border border-primary-500/20 bg-primary-950/20 p-4 max-w-3xl mx-auto text-xs text-primary-200">
              <AlertCircle className="h-5 w-5 shrink-0 text-primary-400" />
              <span>Analyzing progress for: <strong>{data.student.firstName} {data.student.lastName} ({data.student.studentId})</strong> under class <strong>{data.student.class || 'Class 10-A'}</strong>.</span>
            </div>
          )}

          {mounted && !loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Term Wise Performance Line Chart */}
              <div className="rounded-3xl border border-slate-900 bg-slate-900/10 p-6 space-y-6">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-primary-500" />
                  <h2 className="text-lg font-bold text-white">Historical Score Progress</h2>
                </div>
                <div className="h-72 w-full">
                  {data.historicalTrends.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={data.historicalTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorPercentage" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#161e2e" />
                        <XAxis dataKey="term" stroke="#4b5563" fontSize={9} />
                        <YAxis stroke="#4b5563" fontSize={10} domain={[0, 100]} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', fontSize: '12px' }} />
                        <Area type="monotone" dataKey="percentage" name="Total score %" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorPercentage)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-xs text-slate-500">
                      No exams completed yet to map progress.
                    </div>
                  )}
                </div>
                <p className="text-[10px] text-slate-500 leading-relaxed text-center">
                  Historical scores percentage plotted over consecutive exam sessions.
                </p>
              </div>

              {/* Class Average Comparison Bar Chart */}
              <div className="rounded-3xl border border-slate-900 bg-slate-900/10 p-6 space-y-6">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-primary-500" />
                  <h2 className="text-lg font-bold text-white">Subject Mark Comparison</h2>
                </div>
                <div className="h-72 w-full">
                  {data.classAverages.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data.classAverages} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#161e2e" />
                        <XAxis dataKey="subjectCode" stroke="#4b5563" fontSize={10} />
                        <YAxis stroke="#4b5563" fontSize={10} domain={[0, 100]} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', fontSize: '12px' }} />
                        <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                        <Bar dataKey="studentAvg" name="Student Score" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="classAvg" name="Class Average" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="topScore" name="Top Score" fill="#10b981" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-xs text-slate-500">
                      No subject score entries found for comparison.
                    </div>
                  )}
                </div>
                <p className="text-[10px] text-slate-500 leading-relaxed text-center">
                  Comparing student's marks with class averages and top marks across key subjects.
                </p>
              </div>

            </div>
          ) : (
            <div className="text-center text-slate-500 py-20 text-sm">
              {loading ? 'Analyzing student academic history...' : 'Preparing charts dashboard...'}
            </div>
          )}

          {/* Syllabus Diagnostic Analysis */}
          <div className="rounded-3xl border border-slate-900 bg-slate-900/10 p-8 space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-primary-400" />
              Syllabus Diagnostic Analysis
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 space-y-2">
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded">ACADEMIC LEVEL</span>
                <h3 className="text-sm font-bold text-white pt-2">Comprehensive Averages</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Scholastic records show excellent progress. Dynamic metrics indicate consistent analytical capability across STEM lines.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 space-y-2">
                <span className="text-[10px] font-bold text-amber-400 bg-amber-950 px-2 py-0.5 rounded">OPPORTUNITIES</span>
                <h3 className="text-sm font-bold text-white pt-2">Practical Focus</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Target marks can be further elevated by increasing focus on laboratory practices and oral examinations.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 space-y-2">
                <span className="text-[10px] font-bold text-blue-400 bg-blue-950 px-2 py-0.5 rounded">OUTLOOK</span>
                <h3 className="text-sm font-bold text-white pt-2">Continuous Growth</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Plotting historical trends shows a steady upward trajectory, matching targeted terminal benchmarks.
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
