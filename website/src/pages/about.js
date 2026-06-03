import Header from '../components/Header';
import Footer from '../components/Footer';
import { Award, ShieldAlert, Sparkles, Trophy } from 'lucide-react';

export default function About() {
  return (
    <>
      <Header />
      <main className="flex-grow bg-slate-950 relative overflow-hidden">
        {/* Decorative circle glow */}
        <div className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-primary-600/5 blur-[80px]" />

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-4 mb-16">
            <h1 className="font-outfit text-4xl font-extrabold tracking-tight sm:text-5xl text-white">About the Examination System</h1>
            <p className="text-slate-400 max-w-2xl mx-auto text-base">
              A modern digital solution replacing traditional paper-based scoreboards with state-of-the-art grade analytics, timetables, and unified records.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-outfit text-2xl font-bold text-white">Our Educational Core</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                The School Examination &amp; Result Management System represents a paradigm shift in academic evaluation. Developed for internal school administration use, the platform bridges the gap between raw student scores and comprehensive diagnostic growth.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                By integrating strict database validations, automatic letter grade mappings, and secure GPA aggregators, our administration guarantees transparent, precise, and instant reporting for every student under our care.
              </p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 space-y-6 backdrop-blur">
              <div className="flex items-start space-x-4">
                <div className="rounded-xl bg-primary-950 border border-primary-500/20 p-2.5 text-primary-400 shrink-0">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Academic Integrity</h3>
                  <p className="text-xs text-slate-500 mt-1">Locked result registries that prevent unauthorized modifications post exam publication.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="rounded-xl bg-primary-950 border border-primary-500/20 p-2.5 text-primary-400 shrink-0">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Continuous Analytics</h3>
                  <p className="text-xs text-slate-500 mt-1">Real-time subject-wise performance charts highlighting areas for continuous study support.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="rounded-xl bg-primary-950 border border-primary-500/20 p-2.5 text-primary-400 shrink-0">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Parent Transparency</h3>
                  <p className="text-xs text-slate-500 mt-1">Clean, easily accessible report cards showing grading parameters, passing limits, and final averages.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
