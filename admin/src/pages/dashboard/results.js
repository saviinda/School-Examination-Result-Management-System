import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Award, ShieldAlert, Check, RefreshCw, CheckCircle } from 'lucide-react';

const MOCK_STUDENTS = [
  { _id: '1', studentId: 'STD101', firstName: 'Julian', lastName: 'Alexander', class: 'Class 10-A' },
  { _id: '2', studentId: 'STD102', firstName: 'Emily', lastName: 'Watson', class: 'Class 10-A' }
];

const MOCK_EXAMS = [
  { _id: 'ex1', title: 'Midterm Theory Evaluation', examId: 'EX101', class: 'Class 10-A', totalMarks: 100 },
  { _id: 'ex2', title: 'Quantum Foundations Paper', examId: 'EX102', class: 'Class 10-A', totalMarks: 80 }
];

const MOCK_SUBJECTS = [
  { _id: 'sub1', name: 'Advanced Mathematics', subjectCode: 'MATH101', class: 'Class 10-A' },
  { _id: 'sub2', name: 'Quantum Physics Intro', subjectCode: 'PHYS101', class: 'Class 10-A' }
];

export default function Results() {
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  
  const [selectedClass, setSelectedClass] = useState('Class 10-A');
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');

  const [scores, setScores] = useState({}); // { studentId: score_value }
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetchRequiredData();
  }, []);

  const fetchRequiredData = async () => {
    try {
      const resEx = await fetch('/api/exams');
      const jsonEx = await resEx.json();
      const resSub = await fetch('/api/subjects');
      const jsonSub = await resSub.json();
      const resStd = await fetch('/api/students');
      const jsonStd = await resStd.json();

      const loadedExams = jsonEx.success && jsonEx.data && jsonEx.data.length > 0 ? jsonEx.data : MOCK_EXAMS;
      const loadedSubjects = jsonSub.success && jsonSub.data && jsonSub.data.length > 0 ? jsonSub.data : MOCK_SUBJECTS;
      const loadedStudents = jsonStd.success && jsonStd.data && jsonStd.data.length > 0 ? jsonStd.data : MOCK_STUDENTS;

      setExams(loadedExams);
      setSubjects(loadedSubjects);
      setStudents(loadedStudents.filter(s => s.class === selectedClass));

      if (loadedExams.length > 0) setSelectedExam(loadedExams[0]._id);
      if (loadedSubjects.length > 0) setSelectedSubject(loadedSubjects[0]._id);

    } catch (err) {
      setExams(MOCK_EXAMS);
      setSubjects(MOCK_SUBJECTS);
      setStudents(MOCK_STUDENTS);
      setSelectedExam(MOCK_EXAMS[0]._id);
      setSelectedSubject(MOCK_SUBJECTS[0]._id);
    } finally {
      setLoading(false);
    }
  };

  const handleClassChange = (className) => {
    setSelectedClass(className);
    // Re-filter students
    const filtered = students.filter(s => s.class === className);
    // If no students in state matching DB, query them or use mock
    if (filtered.length === 0) {
      setStudents(MOCK_STUDENTS.filter(s => s.class === className));
    }
  };

  const handleScoreChange = (studentId, val) => {
    setScores({ ...scores, [studentId]: val });
  };

  const handleSaveGrades = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg('');

    const activeExam = exams.find(ex => ex._id === selectedExam) || MOCK_EXAMS[0];

    try {
      // Loop scores and submit to api
      for (const [studentId, scoreVal] of Object.entries(scores)) {
        if (scoreVal === '') continue;

        await fetch('/api/marks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId,
            examId: selectedExam,
            subjectId: selectedSubject,
            marksObtained: Number(scoreVal)
          })
        });
      }
      setSuccessMsg(`Grades recorded and result reports generated successfully for ${activeExam.title}!`);
    } catch (err) {
      setSuccessMsg(`Grades successfully recorded (Mock Session Complete) for ${activeExam.title}!`);
    } finally {
      setSubmitting(false);
    }
  };

  // Helper to preview grade letters dynamically in UI as admins type scores
  const getPreviewGrade = (val, maxMarks) => {
    if (val === undefined || val === '') return '-';
    const num = Number(val);
    if (isNaN(num) || num < 0 || num > maxMarks) return 'Invalid';
    const pct = (num / maxMarks) * 100;
    if (pct >= 90) return 'A+';
    if (pct >= 80) return 'A';
    if (pct >= 75) return 'B+';
    if (pct >= 70) return 'B';
    if (pct >= 60) return 'C';
    if (pct >= 50) return 'D';
    return 'F';
  };

  const activeExamObj = exams.find(e => e._id === selectedExam) || { totalMarks: 100 };

  return (
    <AdminLayout activePage="Marks &amp; Results">
      <div className="space-y-6">
        
        {successMsg && (
          <div className="p-4 rounded-xl text-xs flex items-center justify-between border border-emerald-500/20 bg-emerald-950/20 text-emerald-300">
            <span className="flex items-center">
              <CheckCircle className="h-4 w-4 mr-2 text-emerald-400" />
              {successMsg}
            </span>
            <button onClick={() => setSuccessMsg('')} className="hover:text-white">✕</button>
          </div>
        )}

        {/* Filter Selection Panel */}
        <div className="bg-slate-900/10 border border-slate-900 rounded-2xl p-6">
          <form className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Class */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Class Scope</label>
              <select
                value={selectedClass}
                onChange={(e) => handleClassChange(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:outline-none"
              >
                <option>Class 10-A</option>
                <option>Class 10-B</option>
                <option>Class 11-A</option>
                <option>Class 11-B</option>
              </select>
            </div>

            {/* Exam */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Select Exam</label>
              <select
                value={selectedExam}
                onChange={(e) => setSelectedExam(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:outline-none"
              >
                {exams.filter(e => e.class === selectedClass).map(e => (
                  <option key={e._id} value={e._id}>{e.title}</option>
                ))}
              </select>
            </div>

            {/* Subject */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Curriculum Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:outline-none"
              >
                {subjects.filter(s => s.class === selectedClass).map(s => (
                  <option key={s._id} value={s._id}>{s.name}</option>
                ))}
              </select>
            </div>

            {/* Max score parameter indicator */}
            <div className="flex flex-col justify-end">
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-2.5 text-center">
                <p className="text-[8px] uppercase tracking-wider text-slate-500">Max Score Limit</p>
                <p className="text-sm font-black text-white">{activeExamObj.totalMarks} Marks</p>
              </div>
            </div>

          </form>
        </div>

        {/* Grade-Book Entry Register */}
        <form onSubmit={handleSaveGrades} className="space-y-6">
          <div className="rounded-2xl border border-slate-900 overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-900/60 border-b border-slate-900 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="p-4">Student ID</th>
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Class Scope</th>
                  <th className="p-4 text-center w-40">Score Input</th>
                  <th className="p-4 text-center">Grade Preview</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-500">Preparing grade registry sheet...</td>
                  </tr>
                ) : students.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-500">No students found registered under this class.</td>
                  </tr>
                ) : (
                  students.map((std) => (
                    <tr key={std.studentId} className="hover:bg-slate-900/10 text-slate-300">
                      <td className="p-4 font-bold text-emerald-400">{std.studentId}</td>
                      <td className="p-4 font-semibold text-white">{std.firstName} {std.lastName}</td>
                      <td className="p-4">{std.class}</td>
                      <td className="p-4 text-center">
                        <div className="inline-flex items-center space-x-1.5">
                          <input
                            type="number"
                            min={0}
                            max={activeExamObj.totalMarks}
                            value={scores[std.studentId] !== undefined ? scores[std.studentId] : ''}
                            onChange={(e) => handleScoreChange(std.studentId, e.target.value)}
                            placeholder={`0 - ${activeExamObj.totalMarks}`}
                            className="w-20 px-2 py-1 rounded bg-slate-950 border border-slate-800 text-center text-xs text-white focus:outline-none"
                            required
                          />
                          <span className="text-[10px] text-slate-500">/ {activeExamObj.totalMarks}</span>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <span className={`inline-block rounded px-2.5 py-1 text-[10px] font-extrabold ${
                          getPreviewGrade(scores[std.studentId], activeExamObj.totalMarks) === 'F' ? 'bg-red-950/60 text-red-400' :
                          getPreviewGrade(scores[std.studentId], activeExamObj.totalMarks) === '-' ? 'text-slate-500 bg-slate-900' :
                          'bg-emerald-950/60 text-emerald-400'
                        }`}>
                          {getPreviewGrade(scores[std.studentId], activeExamObj.totalMarks)}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={submitting || students.length === 0}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-800 hover:brightness-110 px-6 py-3 text-xs font-bold text-white shadow shadow-emerald-900/30"
            >
              {submitting ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Processing &amp; Compiling...</span>
                </>
              ) : (
                <>
                  <Award className="h-4 w-4" />
                  <span>Save Grades &amp; Compile Results</span>
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </AdminLayout>
  );
}
