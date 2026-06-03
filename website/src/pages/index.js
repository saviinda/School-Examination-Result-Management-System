import Header from '../components/Header';
import Footer from '../components/Footer';
import Link from 'next/link';
import { GraduationCap, Award, BookOpen, Calendar, ChevronRight, BarChart3, Mail } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow bg-slate-950 overflow-hidden relative">
        {/* Glow Effects */}
        <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-primary-600/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none" />

        {/* Hero Section */}
        <section className="relative mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 lg:px-8 z-10 rounded-3xl overflow-hidden border border-slate-900/60 bg-slate-950/40 backdrop-blur-sm mb-12">
          {/* Hero Background Image Overlay */}
          <div className="absolute inset-0 -z-10 bg-[url('/images/hero_bg.png')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
          
          <div className="text-center space-y-6 relative z-10">
            <div className="inline-flex items-center space-x-2 rounded-full border border-primary-500/30 bg-primary-950/40 px-4 py-1.5 text-sm text-primary-200">
              <Award className="h-4 w-4" />
              <span>Smarter Grading, Instant Result Analysis</span>
            </div>
            <h1 className="font-outfit text-4xl font-extrabold tracking-tight sm:text-6xl max-w-4xl mx-auto leading-tight text-white">
              Smarter School Examination &amp;{' '}
              <span className="bg-gradient-to-r from-primary-400 via-primary-300 to-indigo-400 bg-clip-text text-transparent">
                Result Management
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400">
              A comprehensive educational platform connecting classrooms, student results, and performance diagnostics in one unified ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <Link
                href="/results"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary-600 to-primary-800 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-primary-900/30 hover:brightness-110 hover:shadow-primary-700/40 transition-all group"
              >
                Access Results Portal
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/performance"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur px-6 py-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-white transition-all"
              >
                View Academic Charts
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 border-y border-slate-900 bg-slate-950/40 backdrop-blur">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="font-outfit text-3xl font-extrabold text-white">1,200+</p>
              <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-wider mt-1">Active Students</p>
            </div>
            <div>
              <p className="font-outfit text-3xl font-extrabold text-white">45+</p>
              <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-wider mt-1">Academics Subjects</p>
            </div>
            <div>
              <p className="font-outfit text-3xl font-extrabold text-white">280+</p>
              <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-wider mt-1">Exams Conducted</p>
            </div>
            <div>
              <p className="font-outfit text-3xl font-extrabold text-white">98.4%</p>
              <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-wider mt-1">Passing Ratio</p>
            </div>
          </div>
        </section>

        {/* Core Features */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-outfit text-3xl font-bold text-white">Academic Modules</h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm">
              Discover how the system simplifies operations for students, teachers, and school directors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Subjects Card */}
            <Link href="/subjects" className="group rounded-2xl border border-slate-800 bg-slate-900/30 p-8 hover:border-primary-500/50 hover:bg-slate-900/60 transition-all duration-300 relative flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex rounded-xl bg-primary-950 border border-primary-500/20 p-3 text-primary-400 group-hover:scale-110 transition-transform">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">Subjects &amp; Classes</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Browse comprehensive subject lists organized by school class and assigned academic mentors.
                </p>
              </div>
              <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-primary-400 mt-6 group-hover:translate-x-1 transition-transform">
                Explore Subjects →
              </span>
            </Link>

            {/* Exams Card */}
            <Link href="/exams" className="group rounded-2xl border border-slate-800 bg-slate-900/30 p-8 hover:border-primary-500/50 hover:bg-slate-900/60 transition-all duration-300 relative flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex rounded-xl bg-primary-950 border border-primary-500/20 p-3 text-primary-400 group-hover:scale-110 transition-transform">
                  <Calendar className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">Exams &amp; Timetables</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Stay updated with upcoming schedules, timelines, syllabi details, and test rules.
                </p>
              </div>
              <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-primary-400 mt-6 group-hover:translate-x-1 transition-transform">
                Explore Schedules →
              </span>
            </Link>

            {/* Results Card */}
            <Link href="/results" className="group rounded-2xl border border-slate-800 bg-slate-900/30 p-8 hover:border-primary-500/50 hover:bg-slate-900/60 transition-all duration-300 relative flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex rounded-xl bg-primary-950 border border-primary-500/20 p-3 text-primary-400 group-hover:scale-110 transition-transform">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">Results &amp; Grades</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Enter student credentials to fetch official grading reports and printable score sheets.
                </p>
              </div>
              <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-primary-400 mt-6 group-hover:translate-x-1 transition-transform">
                Search Results →
              </span>
            </Link>
          </div>
        </section>

        {/* CTA section */}
        <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/50 to-slate-950/80 p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-primary-500/5 blur-[50px]" />
            <h2 className="font-outfit text-2xl sm:text-4xl font-bold text-white">Have Any Questions? Contact Us!</h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
              If you have queries regarding academic evaluations, upcoming schedules, or specific grades, get in touch with our administration.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 px-6 py-3.5 text-sm font-semibold text-white transition-all shadow-md"
              >
                <Mail className="mr-2 h-4 w-4 text-primary-400" />
                Get in Touch
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
