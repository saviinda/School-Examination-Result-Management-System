import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Search, GraduationCap, Printer, BookOpen, AlertCircle, FileSpreadsheet } from 'lucide-react';

const MOCK_STUDENT_RESULT = {
  student: { studentId: 'STD101', firstName: 'Julian', lastName: 'Alexander', class: 'Class 10-A', grade: 'Grade 10', parentName: 'Robert Alexander' },
  results: [
    { exam: { title: 'Midterm Theory Evaluation', examId: 'EX101' }, gpa: 3.85, percentage: 89.5, grade: 'A', remarks: 'Excellent performance, showing strong analytical skills.' }
  ],
  marks: [
    { subject: { name: 'Advanced Mathematics', subjectCode: 'MATH101' }, exam: { examId: 'EX101' }, marksObtained: 92 },
    { subject: { name: 'Quantum Physics Intro', subjectCode: 'PHYS101' }, exam: { examId: 'EX101' }, marksObtained: 87 },
    { subject: { name: 'Modern World History', subjectCode: 'HIST301' }, exam: { examId: 'EX101' }, marksObtained: 90 }
  ]
};

export default function Results() {
  const [studentId, setStudentId] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!studentId.trim()) return;

    setLoading(true);
    setError('');
    setSearchResult(null);

    try {
      const res = await fetch(`/api/results?studentId=${studentId.trim()}`);
      const json = await res.json();
      if (json.success) {
        setSearchResult(json);
      } else {
        // Fallback to mock search for julian std101
        if (studentId.toUpperCase() === 'STD101') {
          setSearchResult(MOCK_STUDENT_RESULT);
        } else {
          setError(json.message || 'No record found. (Try searching for "STD101" to see the template!)');
        }
      }
    } catch (err) {
      if (studentId.toUpperCase() === 'STD101') {
        setSearchResult(MOCK_STUDENT_RESULT);
      } else {
        setError('Error connecting to the database server. Try searching for "STD101" to view mockup!');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <Header />
      <main className="flex-grow bg-slate-950 py-16 print:bg-white print:text-black">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 relative z-10 print:max-w-none print:px-0">
          
          {/* Header (hidden in print) */}
          <div className="text-center space-y-4 mb-12 print:hidden">
            <h1 className="font-outfit text-4xl font-extrabold text-white">Student Results Portal</h1>
            <p className="text-slate-400 max-w-md mx-auto text-sm">
              Enter your official student roll registration number to generate and download academic grade sheets.
            </p>
          </div>

          {/* Search Panel (hidden in print) */}
          <div className="bg-slate-900/30 border border-slate-900 rounded-3xl p-6 mb-8 backdrop-blur print:hidden">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Enter Student ID (e.g., STD101)..."
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-800 bg-slate-950 text-sm text-slate-200 placeholder-slate-500 focus:border-primary-500 focus:outline-none transition-colors"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-gradient-to-r from-primary-600 to-primary-800 hover:brightness-110 px-6 py-3 text-sm font-semibold text-white transition-all shadow-md shadow-primary-900/30 shrink-0"
              >
                {loading ? 'Searching...' : 'Search Record'}
              </button>
            </form>
            {error && (
              <p className="mt-3 text-xs text-red-400 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1.5 shrink-0" />
                {error}
              </p>
            )}
          </div>

          {/* Report Card Output */}
          {searchResult && (
            <div className="bg-slate-900/20 border border-slate-900 rounded-3xl p-8 space-y-8 print:border-0 print:bg-white print:p-0 print:text-black">
              {/* Report Header */}
              <div className="flex justify-between items-start border-b border-slate-950 pb-6 print:border-b-2 print:border-black">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="h-8 w-8 text-primary-500 print:text-black" />
                    <h2 className="font-outfit text-2xl font-bold tracking-tight text-white print:text-black">
                      Official Report Card
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 print:text-black">Apex Academy Board of Examination</p>
                </div>
                <button
                  onClick={handlePrint}
                  className="print:hidden flex items-center space-x-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all"
                >
                  <Printer className="h-4 w-4 text-primary-400" />
                  <span>Print Grade Sheet</span>
                </button>
              </div>

              {/* Student Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-4 rounded-xl bg-slate-900/40 border border-slate-900 print:bg-white print:border-0 print:grid-cols-2 print:p-0">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500 print:text-black">Student Name</p>
                  <p className="text-sm font-bold text-white print:text-black">
                    {searchResult.student.firstName} {searchResult.student.lastName}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500 print:text-black">Student ID / Roll</p>
                  <p className="text-sm font-bold text-primary-400 print:text-black">
                    {searchResult.student.studentId}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500 print:text-black">Class Section</p>
                  <p className="text-sm font-bold text-white print:text-black">{searchResult.student.class}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500 print:text-black">Parent Guardian</p>
                  <p className="text-sm font-bold text-white print:text-black">{searchResult.student.parentName || 'N/A'}</p>
                </div>
              </div>

              {/* Subject Breakdown Table */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center print:text-black">
                  <BookOpen className="h-4 w-4 mr-1.5 text-primary-400 print:text-black" />
                  Subject Score Breakdown
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-900 print:border-black">
                  <table className="w-full text-left border-collapse text-xs print:text-sm">
                    <thead>
                      <tr className="bg-slate-900 border-b border-slate-950 text-slate-400 font-bold uppercase tracking-wider print:bg-transparent print:border-b-2 print:border-black print:text-black">
                        <th className="p-4">Subject</th>
                        <th className="p-4">Subject Code</th>
                        <th className="p-4 text-center">Marks Obtained</th>
                        <th className="p-4 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-950 print:divide-black">
                      {searchResult.marks.map((mark, index) => (
                        <tr key={index} className="hover:bg-slate-900/10 text-slate-300 print:text-black">
                          <td className="p-4 font-semibold text-white print:text-black">{mark.subject?.name}</td>
                          <td className="p-4 text-slate-400 print:text-black">{mark.subject?.subjectCode}</td>
                          <td className="p-4 text-center font-bold text-white print:text-black">{mark.marksObtained} / 100</td>
                          <td className="p-4 text-center">
                            <span className={`inline-block rounded px-2 py-0.5 text-[9px] font-extrabold print:text-black ${
                              mark.marksObtained >= 40 ? 'bg-emerald-950/60 text-emerald-400' : 'bg-red-950/60 text-red-400'
                            }`}>
                              {mark.marksObtained >= 40 ? 'PASS' : 'FAIL'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Summary Performance Cards */}
              {searchResult.results.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-950 print:border-t-2 print:border-black print:grid-cols-2">
                  <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-900 space-y-1 print:bg-white print:border-0 print:p-0">
                    <p className="text-[10px] uppercase font-bold text-slate-500 print:text-black">Final Grade Letter</p>
                    <p className="text-3xl font-black text-primary-400 print:text-black">{searchResult.results[0].grade}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-900 space-y-1 print:bg-white print:border-0 print:p-0">
                    <p className="text-[10px] uppercase font-bold text-slate-500 print:text-black">CGPA Score</p>
                    <p className="text-3xl font-black text-white print:text-black">{searchResult.results[0].gpa.toFixed(2)} / 4.00</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-900 space-y-1 md:col-span-1 print:bg-white print:border-0 print:p-0 print:col-span-2">
                    <p className="text-[10px] uppercase font-bold text-slate-500 print:text-black">Academic Remarks</p>
                    <p className="text-xs text-slate-400 leading-relaxed print:text-black">
                      {searchResult.results[0].remarks || 'Outstanding performance throughout the school semester.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
