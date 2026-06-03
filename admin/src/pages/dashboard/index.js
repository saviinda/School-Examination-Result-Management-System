import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Users, BookOpen, Calendar, Award, Mail, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const [stats, setStats] = useState({ students: 0, subjects: 0, exams: 0, messages: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch counters from api or load mockup defaults
    setTimeout(() => {
      setStats({ students: 48, subjects: 12, exams: 6, messages: 4 });
      setLoading(false);
    }, 500);
  }, []);

  const cardData = [
    { name: 'Total Students', count: stats.students, desc: 'Registered active scholars', icon: Users, color: 'text-blue-400 bg-blue-950/40 border-blue-500/20', path: '/dashboard/students' },
    { name: 'Course Subjects', count: stats.subjects, desc: 'Active curricular items', icon: BookOpen, color: 'text-emerald-400 bg-emerald-950/40 border-emerald-500/20', path: '/dashboard/subjects' },
    { name: 'Exams Timetable', count: stats.exams, desc: 'Exams currently scheduled', icon: Calendar, color: 'text-indigo-400 bg-indigo-950/40 border-indigo-500/20', path: '/dashboard/exams' },
    { name: 'Pending Inquiries', count: stats.messages, desc: 'Unread contact forms', icon: Mail, color: 'text-amber-400 bg-amber-950/40 border-amber-500/20', path: '/dashboard/messages' }
  ];

  return (
    <AdminLayout activePage="Dashboard">
      <div className="space-y-8">
        
        {/* Banner */}
        <div className="rounded-3xl border border-slate-900 bg-gradient-to-r from-slate-900 to-slate-950 p-8 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-emerald-500/5 blur-[50px] pointer-events-none" />
          <h1 className="font-outfit text-2xl font-black text-white">Welcome back to Apex Console!</h1>
          <p className="text-xs text-slate-400 max-w-xl">
            This dashboard offers real-time academic operational control. Modify registries, schedule evaluations, record marks, and publish official student results.
          </p>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cardData.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Link
                key={idx}
                href={card.path}
                className="group rounded-2xl border border-slate-900 bg-slate-900/10 p-6 hover:border-slate-800 hover:bg-slate-900/20 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`inline-flex rounded-xl p-3 border ${card.color} group-hover:scale-105 transition-transform`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-3xl font-black text-white">{loading ? '...' : card.count}</p>
                    <h3 className="text-xs font-bold text-slate-400 mt-1">{card.name}</h3>
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-900/60 mt-4 flex items-center justify-between text-[10px] text-slate-500 group-hover:text-white transition-colors">
                  <span>{card.desc}</span>
                  <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Quick Task Guidelines */}
        <div className="rounded-3xl border border-slate-900 p-8 space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Quick Administrative Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed text-slate-400">
            <div className="space-y-2">
              <span className="font-bold text-white flex items-center">
                <span className="h-5 w-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] mr-2 text-primary-400">1</span>
                Populate Directories
              </span>
              <p className="pl-7">
                First, populate the **Subject Catalog** and the **Student Registry** to set up standard references.
              </p>
            </div>
            <div className="space-y-2">
              <span className="font-bold text-white flex items-center">
                <span className="h-5 w-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] mr-2 text-primary-400">2</span>
                Create Exam Schedule
              </span>
              <p className="pl-7">
                Navigate to **Exams Timetable** to create upcoming evaluations linked to subjects and class scopes.
              </p>
            </div>
            <div className="space-y-2">
              <span className="font-bold text-white flex items-center">
                <span className="h-5 w-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] mr-2 text-primary-400">3</span>
                Grade Books &amp; Scoring
              </span>
              <p className="pl-7">
                Under **Marks &amp; Results**, key in score records per student and toggle results to publish.
              </p>
            </div>
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
