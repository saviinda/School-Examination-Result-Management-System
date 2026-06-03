import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Calendar, Clock, BookOpen, AlertCircle } from 'lucide-react';

const MOCK_EXAMS = [
  { examId: 'EX101', title: 'Midterm Theory Evaluation', class: 'Class 10-A', subject: { name: 'Advanced Mathematics', subjectCode: 'MATH101' }, date: '2026-06-15T09:00:00.000Z', time: '09:00 AM - 11:30 AM', totalMarks: 100, passingMarks: 40, isPublished: true },
  { examId: 'EX102', title: 'Quantum Foundations Paper', class: 'Class 10-A', subject: { name: 'Quantum Physics Intro', subjectCode: 'PHYS101' }, date: '2026-06-18T09:00:00.000Z', time: '09:00 AM - 11:00 AM', totalMarks: 80, passingMarks: 32, isPublished: true },
  { examId: 'EX103', title: 'Practical Laboratory Test', class: 'Class 10-B', subject: { name: 'Organic Chemistry', subjectCode: 'CHEM102' }, date: '2026-06-20T13:00:00.000Z', time: '01:00 PM - 03:00 PM', totalMarks: 50, passingMarks: 20, isPublished: true },
  { examId: 'EX104', title: 'Modern Prose & Shakespeare Oral', class: 'Class 10-B', subject: { name: 'English Literature & Composition', subjectCode: 'ENG201' }, date: '2026-06-25T10:00:00.000Z', time: '10:00 AM - 12:00 PM', totalMarks: 100, passingMarks: 40, isPublished: true }
];

export default function Exams() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getExams() {
      try {
        const res = await fetch('/api/exams');
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          setExams(json.data);
        } else {
          setExams(MOCK_EXAMS);
        }
      } catch (error) {
        setExams(MOCK_EXAMS);
      } finally {
        setLoading(false);
      }
    }
    getExams();
  }, []);

  return (
    <>
      <Header />
      <main className="flex-grow bg-slate-950 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center space-y-4 mb-16">
            <h1 className="font-outfit text-4xl font-extrabold text-white">Examination Schedules</h1>
            <p className="text-slate-400 max-w-xl mx-auto text-sm">
              Keep track of midterms, lab practices, final evaluations, time-blocks, and grading standards.
            </p>
          </div>

          {loading ? (
            <div className="text-center text-slate-500 py-20 text-sm">Retrieving exam calendars...</div>
          ) : exams.length === 0 ? (
            <div className="text-center text-slate-500 py-20 text-sm">No active exam schedules posted yet.</div>
          ) : (
            <div className="space-y-8 max-w-4xl mx-auto">
              {exams.map((exam, idx) => {
                const examDate = new Date(exam.date);
                const isUpcoming = examDate > new Date();

                return (
                  <div
                    key={exam.examId || idx}
                    className="relative flex flex-col md:flex-row items-stretch rounded-2xl border border-slate-900 bg-slate-900/10 p-6 md:p-8 hover:border-slate-800 transition-all gap-6 group"
                  >
                    {/* Date/Status Box */}
                    <div className="flex md:flex-col justify-center items-center rounded-xl bg-slate-900 border border-slate-800 p-4 md:w-32 shrink-0 text-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                        {examDate.toLocaleDateString('en-US', { weekday: 'short' })}
                      </span>
                      <span className="font-outfit text-3xl font-black text-primary-400 leading-none">
                        {examDate.getDate()}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">
                        {examDate.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}
                      </span>
                      <span className={`inline-block rounded px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide mt-2 ${
                        isUpcoming ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/20' : 'bg-slate-950 text-slate-500 border border-slate-800'
                      }`}>
                        {isUpcoming ? 'Upcoming' : 'Completed'}
                      </span>
                    </div>

                    {/* Details Box */}
                    <div className="flex-grow flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="rounded-md bg-primary-950 border border-primary-500/20 px-2 py-0.5 text-[10px] font-bold text-primary-300">
                            {exam.subject?.subjectCode || 'SUBJ'}
                          </span>
                          <span className="text-xs text-slate-500 font-semibold">• {exam.class}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">
                          {exam.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">
                          Official examination for <span className="text-slate-300 font-medium">{exam.subject?.name || 'Assigned Subject'}</span>.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-900 text-xs text-slate-400">
                        <div className="flex items-center space-x-1.5">
                          <Clock className="h-4 w-4 text-primary-500 shrink-0" />
                          <span>{exam.time}</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <BookOpen className="h-4 w-4 text-primary-500 shrink-0" />
                          <span>Total: {exam.totalMarks} Marks</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <AlertCircle className="h-4 w-4 text-primary-500 shrink-0" />
                          <span>Pass limit: {exam.passingMarks}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
