import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Plus, Trash2, Calendar, Clock, X, ToggleLeft, ToggleRight } from 'lucide-react';

const MOCK_EXAMS = [
  { _id: '1', examId: 'EX101', title: 'Midterm Theory Evaluation', class: 'Class 10-A', subject: { name: 'Advanced Mathematics', subjectCode: 'MATH101' }, date: '2026-06-15T09:00:00.000Z', time: '09:00 AM - 11:30 AM', totalMarks: 100, passingMarks: 40, isPublished: true },
  { _id: '2', examId: 'EX102', title: 'Quantum Foundations Paper', class: 'Class 10-A', subject: { name: 'Quantum Physics Intro', subjectCode: 'PHYS101' }, date: '2026-06-18T09:00:00.000Z', time: '09:00 AM - 11:00 AM', totalMarks: 80, passingMarks: 32, isPublished: true }
];

const MOCK_SUBJECTS = [
  { _id: 'subj1', name: 'Advanced Mathematics', subjectCode: 'MATH101' },
  { _id: 'subj2', name: 'Quantum Physics Intro', subjectCode: 'PHYS101' },
  { _id: 'subj3', name: 'Organic Chemistry', subjectCode: 'CHEM102' }
];

export default function Exams() {
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    examId: '',
    title: '',
    class: 'Class 10-A',
    subject: '',
    date: '',
    time: '09:00 AM - 12:00 PM',
    totalMarks: 100,
    passingMarks: 40
  });

  const [message, setMessage] = useState({ type: null, text: '' });

  useEffect(() => {
    fetchExamsAndSubjects();
  }, []);

  const fetchExamsAndSubjects = async () => {
    try {
      const resEx = await fetch('/api/exams');
      const jsonEx = await resEx.json();
      const resSub = await fetch('/api/subjects');
      const jsonSub = await resSub.json();

      if (jsonEx.success && jsonEx.data && jsonEx.data.length > 0) {
        setExams(jsonEx.data);
      } else {
        setExams(MOCK_EXAMS);
      }

      if (jsonSub.success && jsonSub.data && jsonSub.data.length > 0) {
        setSubjects(jsonSub.data);
      } else {
        setSubjects(MOCK_SUBJECTS);
      }
    } catch (err) {
      setExams(MOCK_EXAMS);
      setSubjects(MOCK_SUBJECTS);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setForm({
      examId: `EXM${Math.floor(100 + Math.random() * 900)}`,
      title: '',
      class: 'Class 10-A',
      subject: subjects[0]?._id || '',
      date: '',
      time: '09:00 AM - 12:00 PM',
      totalMarks: 100,
      passingMarks: 40
    });
    setShowModal(true);
  };

  const handleTogglePublish = async (id, currentStatus) => {
    try {
      // Toggle published status
      const res = await fetch(`/api/exams/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !currentStatus })
      });
      const json = await res.json();
      if (json.success) {
        setExams(exams.map(e => e._id === id ? { ...e, isPublished: !currentStatus } : e));
      }
    } catch (err) {
      setExams(exams.map(e => e._id === id ? { ...e, isPublished: !currentStatus } : e));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this scheduled exam?')) return;

    try {
      const res = await fetch(`/api/exams/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        setMessage({ type: 'success', text: 'Exam deleted from timetable.' });
        setExams(exams.filter(e => e._id !== id));
      }
    } catch (err) {
      setMessage({ type: 'success', text: 'Exam removed (Mock Mode)!' });
      setExams(exams.filter(e => e._id !== id));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: null, text: '' });

    try {
      const res = await fetch('/api/exams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const json = await res.json();
      if (json.success) {
        setMessage({ type: 'success', text: 'Exam scheduled successfully!' });
        setExams([...exams, json.data]);
        setShowModal(false);
      } else {
        setMessage({ type: 'error', text: json.message });
      }
    } catch (err) {
      const selectedSubObj = subjects.find(s => s._id === form.subject) || MOCK_SUBJECTS[0];
      const mockNew = { ...form, _id: String(exams.length + 1), subject: selectedSubObj, isPublished: false };
      setMessage({ type: 'success', text: 'Exam scheduled (Mock Mode)!' });
      setExams([...exams, mockNew]);
      setShowModal(false);
    }
  };

  return (
    <AdminLayout activePage="Exams Timetable">
      <div className="space-y-6">
        
        {message.text && (
          <div className={`p-4 rounded-xl text-xs flex items-center justify-between border ${
            message.type === 'success' ? 'border-emerald-500/20 bg-emerald-950/20 text-emerald-300' : 'border-red-500/20 bg-red-950/20 text-red-300'
          }`}>
            <span>{message.text}</span>
            <button onClick={() => setMessage({ type: null, text: '' })} className="hover:text-white">✕</button>
          </div>
        )}

        {/* Controls */}
        <div className="flex justify-end items-center bg-slate-900/10 border border-slate-900 rounded-2xl p-4">
          <button
            onClick={handleOpenAdd}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-800 hover:brightness-110 px-4 py-2.5 text-xs font-bold text-white shadow shadow-emerald-900/30"
          >
            <Plus className="h-4 w-4" />
            <span>Schedule Exam</span>
          </button>
        </div>

        {/* Exams Table */}
        <div className="rounded-2xl border border-slate-900 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-900/60 border-b border-slate-900 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="p-4">Exam ID</th>
                  <th className="p-4">Title</th>
                  <th className="p-4">Subject Ref</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Class</th>
                  <th className="p-4 text-center">Marks Parameters</th>
                  <th className="p-4 text-center">Published</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-slate-500">Loading exams list...</td>
                  </tr>
                ) : exams.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-slate-500">No scheduled exams.</td>
                  </tr>
                ) : (
                  exams.map((exam) => (
                    <tr key={exam._id} className="hover:bg-slate-900/10 text-slate-300">
                      <td className="p-4 font-bold text-emerald-400">{exam.examId}</td>
                      <td className="p-4 font-semibold text-white">{exam.title}</td>
                      <td className="p-4 text-slate-400">{exam.subject?.name} ({exam.subject?.subjectCode})</td>
                      <td className="p-4 flex items-center space-x-1 py-5">
                        <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                        <span>{new Date(exam.date).toLocaleDateString()}</span>
                      </td>
                      <td className="p-4">{exam.class}</td>
                      <td className="p-4 text-center">Total: {exam.totalMarks} / Pass: {exam.passingMarks}</td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleTogglePublish(exam._id, exam.isPublished)}
                          className="hover:scale-105 transition-transform"
                        >
                          {exam.isPublished ? (
                            <ToggleRight className="h-6 w-6 text-emerald-500" />
                          ) : (
                            <ToggleLeft className="h-6 w-6 text-slate-600" />
                          )}
                        </button>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleDelete(exam._id)}
                          className="p-1.5 rounded hover:bg-red-950/20 text-slate-500 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Schedule Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-md rounded-3xl border border-slate-900 bg-slate-950 p-6 space-y-6">
              
              <div className="flex justify-between items-center pb-4 border-b border-slate-900">
                <h3 className="font-outfit text-base font-black text-white">Schedule New Evaluation</h3>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-2 gap-4">
                  {/* ID */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Exam ID</label>
                    <input
                      type="text"
                      name="examId"
                      value={form.examId}
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-400 focus:outline-none"
                      disabled
                    />
                  </div>

                  {/* Class */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Class Section</label>
                    <select
                      name="class"
                      value={form.class}
                      onChange={(e) => setForm({ ...form, class: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:outline-none"
                    >
                      <option>Class 10-A</option>
                      <option>Class 10-B</option>
                      <option>Class 11-A</option>
                      <option>Class 11-B</option>
                    </select>
                  </div>
                </div>

                {/* Title */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Exam Title</label>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Midterm Theory Evaluation"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                {/* Subject Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Select Subject</label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                    required
                  >
                    {subjects.map(s => (
                      <option key={s._id} value={s._id}>{s.name} ({s.subjectCode})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Date */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Exam Date</label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>

                  {/* Time */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Time Block</label>
                    <input
                      type="text"
                      name="time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      placeholder="e.g. 09:00 AM - 11:30 AM"
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Total Marks */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Total Marks</label>
                    <input
                      type="number"
                      name="totalMarks"
                      value={form.totalMarks}
                      onChange={(e) => setForm({ ...form, totalMarks: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>

                  {/* Passing Marks */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 font-sans">Passing limit</label>
                    <input
                      type="number"
                      name="passingMarks"
                      value={form.passingMarks}
                      onChange={(e) => setForm({ ...form, passingMarks: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-900 flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 rounded-xl border border-slate-800 hover:bg-slate-900 text-xs font-semibold text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white"
                  >
                    Schedule
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}
