import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Plus, Trash2, Search, X, BookOpen } from 'lucide-react';

const MOCK_SUBJECTS = [
  { _id: '1', subjectCode: 'MATH101', name: 'Advanced Mathematics', class: 'Class 10-A', teacherName: 'Dr. John Miller', description: 'Calculus, algebra, and advanced geometry principles.' },
  { _id: '2', subjectCode: 'PHYS101', name: 'Quantum Physics Intro', class: 'Class 10-A', teacherName: 'Prof. Alan Turing', description: 'Mechanics, wave properties, and introductory quantum mechanics.' },
  { _id: '3', subjectCode: 'CHEM102', name: 'Organic Chemistry', class: 'Class 10-B', teacherName: 'Mrs. Marie Curie', description: 'Chemical bonds, periodic trends, and laboratory practical analysis.' }
];

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  
  const [form, setForm] = useState({
    subjectCode: '',
    name: '',
    class: 'Class 10-A',
    teacherName: '',
    description: ''
  });

  const [message, setMessage] = useState({ type: null, text: '' });

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const res = await fetch('/api/subjects');
      const json = await res.json();
      if (json.success && json.data && json.data.length > 0) {
        setSubjects(json.data);
      } else {
        setSubjects(MOCK_SUBJECTS);
      }
    } catch (err) {
      setSubjects(MOCK_SUBJECTS);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setForm({
      subjectCode: `SUB${Math.floor(100 + Math.random() * 900)}`,
      name: '',
      class: 'Class 10-A',
      teacherName: '',
      description: ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this subject?')) return;

    try {
      const res = await fetch(`/api/subjects/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        setMessage({ type: 'success', text: 'Subject deleted successfully!' });
        setSubjects(subjects.filter(s => s._id !== id));
      } else {
        setMessage({ type: 'error', text: json.message });
      }
    } catch (err) {
      setMessage({ type: 'success', text: 'Subject removed (Mock Mode)!' });
      setSubjects(subjects.filter(s => s._id !== id));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: null, text: '' });

    try {
      const res = await fetch('/api/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const json = await res.json();
      if (json.success) {
        setMessage({ type: 'success', text: 'Subject created successfully!' });
        setSubjects([...subjects, json.data]);
        setShowModal(false);
      } else {
        setMessage({ type: 'error', text: json.message });
      }
    } catch (err) {
      const mockNew = { ...form, _id: String(subjects.length + 1) };
      setMessage({ type: 'success', text: 'Subject added (Mock Mode)!' });
      setSubjects([...subjects, mockNew]);
      setShowModal(false);
    }
  };

  const filteredSubjects = subjects.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.subjectCode.toLowerCase().includes(search.toLowerCase()) ||
    s.teacherName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout activePage="Subject Catalog">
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
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-900/10 border border-slate-900 rounded-2xl p-4">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search subject catalog..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-xs text-slate-200 placeholder-slate-600 focus:border-primary-500 focus:outline-none transition-colors"
            />
          </div>
          <button
            onClick={handleOpenAdd}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-800 hover:brightness-110 px-4 py-2.5 text-xs font-bold text-white shadow shadow-emerald-900/30"
          >
            <Plus className="h-4 w-4" />
            <span>Create Subject</span>
          </button>
        </div>

        {/* Subjects Grid */}
        {loading ? (
          <div className="text-center text-slate-500 py-12 text-xs">Loading course modules...</div>
        ) : filteredSubjects.length === 0 ? (
          <div className="text-center text-slate-500 py-12 text-xs">No subjects match the search parameters.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSubjects.map((sub) => (
              <div
                key={sub._id}
                className="rounded-2xl border border-slate-900 bg-slate-900/10 p-6 flex flex-col justify-between hover:border-slate-800 transition-all relative group"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/20 px-2 py-0.5 rounded">
                      {sub.subjectCode}
                    </span>
                    <span className="text-[10px] text-slate-500 font-semibold">{sub.class}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed min-h-[40px]">
                    {sub.description || 'Comprehensive syllabus items, theoretical evaluations, and laboratory training guidelines.'}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-900 mt-6 flex justify-between items-center text-xs text-slate-500">
                  <div>
                    <p className="font-semibold text-slate-400">{sub.teacherName}</p>
                    <p className="text-[9px]">Lecturer</p>
                  </div>
                  <button
                    onClick={() => handleDelete(sub._id)}
                    className="p-2 rounded hover:bg-red-950/20 text-slate-500 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-md rounded-3xl border border-slate-900 bg-slate-950 p-6 space-y-6">
              
              <div className="flex justify-between items-center pb-4 border-b border-slate-900">
                <h3 className="font-outfit text-base font-black text-white">Create Curricular Subject</h3>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {/* Code */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Subject Code</label>
                    <input
                      type="text"
                      name="subjectCode"
                      value={form.subjectCode}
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

                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Subject Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Advanced Chemistry"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                {/* Instructor */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Teacher Mentor</label>
                  <input
                    type="text"
                    name="teacherName"
                    value={form.teacherName}
                    onChange={(e) => setForm({ ...form, teacherName: e.target.value })}
                    placeholder="e.g. Dr. Ada Lovelace"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Short Outline</label>
                  <textarea
                    name="description"
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Brief description of the course contents..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none resize-none"
                  />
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
                    Create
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
