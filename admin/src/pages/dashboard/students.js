import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Plus, Edit2, Trash2, Search, X, Check } from 'lucide-react';

const MOCK_STUDENTS = [
  { _id: '1', studentId: 'STD101', firstName: 'Julian', lastName: 'Alexander', email: 'julian@apexacademy.com', class: 'Class 10-A', grade: 'Grade 10', parentName: 'Robert Alexander', parentContact: '+94 77 123 4567', status: 'active' },
  { _id: '2', studentId: 'STD102', firstName: 'Emily', lastName: 'Watson', email: 'emily@apexacademy.com', class: 'Class 10-A', grade: 'Grade 10', parentName: 'Mark Watson', parentContact: '+94 77 987 6543', status: 'active' },
  { _id: '3', studentId: 'STD103', firstName: 'Marcus', lastName: 'Silva', email: 'marcus@apexacademy.com', class: 'Class 10-B', grade: 'Grade 10', parentName: 'Dilan Silva', parentContact: '+94 71 555 4321', status: 'active' }
];

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  
  const [form, setForm] = useState({
    studentId: '',
    firstName: '',
    lastName: '',
    email: '',
    class: 'Class 10-A',
    grade: 'Grade 10',
    parentName: '',
    parentContact: ''
  });

  const [message, setMessage] = useState({ type: null, text: '' });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await fetch('/api/students');
      const json = await res.json();
      if (json.success && json.data && json.data.length > 0) {
        setStudents(json.data);
      } else {
        setStudents(MOCK_STUDENTS);
      }
    } catch (err) {
      setStudents(MOCK_STUDENTS);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingStudent(null);
    setForm({
      studentId: `STD${Math.floor(100 + Math.random() * 900)}`,
      firstName: '',
      lastName: '',
      email: '',
      class: 'Class 10-A',
      grade: 'Grade 10',
      parentName: '',
      parentContact: ''
    });
    setShowModal(true);
  };

  const handleOpenEdit = (student) => {
    setEditingStudent(student);
    setForm({
      studentId: student.studentId,
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      class: student.class,
      grade: student.grade,
      parentName: student.parentName || '',
      parentContact: student.parentContact || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this student record?')) return;

    try {
      const res = await fetch(`/api/students/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        setMessage({ type: 'success', text: 'Student record deleted!' });
        setStudents(students.filter(s => s._id !== id));
      } else {
        setMessage({ type: 'error', text: json.message });
      }
    } catch (err) {
      // Mock delete fallback
      setMessage({ type: 'success', text: 'Student record removed (Mock Mode)!' });
      setStudents(students.filter(s => s._id !== id));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: null, text: '' });

    if (editingStudent) {
      // Edit mode
      try {
        const res = await fetch(`/api/students/${editingStudent._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
        const json = await res.json();
        if (json.success) {
          setMessage({ type: 'success', text: 'Student record updated!' });
          setStudents(students.map(s => s._id === editingStudent._id ? json.data : s));
          setShowModal(false);
        } else {
          setMessage({ type: 'error', text: json.message });
        }
      } catch (err) {
        // Mock edit fallback
        setMessage({ type: 'success', text: 'Student record updated (Mock Mode)!' });
        setStudents(students.map(s => s._id === editingStudent._id ? { ...s, ...form } : s));
        setShowModal(false);
      }
    } else {
      // Add mode
      try {
        const res = await fetch('/api/students', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
        const json = await res.json();
        if (json.success) {
          setMessage({ type: 'success', text: 'Student registered successfully!' });
          setStudents([...students, json.data]);
          setShowModal(false);
        } else {
          setMessage({ type: 'error', text: json.message });
        }
      } catch (err) {
        // Mock add fallback
        const mockNew = { ...form, _id: String(students.length + 1), status: 'active' };
        setMessage({ type: 'success', text: 'Student registered (Mock Mode)!' });
        setStudents([...students, mockNew]);
        setShowModal(false);
      }
    }
  };

  const filteredStudents = students.filter(s =>
    s.firstName.toLowerCase().includes(search.toLowerCase()) ||
    s.lastName.toLowerCase().includes(search.toLowerCase()) ||
    s.studentId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout activePage="Student Registry">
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
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-800 bg-slate-950 text-xs text-slate-200 placeholder-slate-600 focus:border-primary-500 focus:outline-none transition-colors"
            />
          </div>
          <button
            onClick={handleOpenAdd}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-800 hover:brightness-110 px-4 py-2.5 text-xs font-bold text-white shadow shadow-emerald-900/30"
          >
            <Plus className="h-4 w-4" />
            <span>Register Student</span>
          </button>
        </div>

        {/* Students Table */}
        <div className="rounded-2xl border border-slate-900 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-900/60 border-b border-slate-900 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="p-4">Student ID</th>
                  <th className="p-4">Scholars Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Class</th>
                  <th className="p-4">Grade</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-500">Loading student registry...</td>
                  </tr>
                ) : filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-500">No student records found.</td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student._id} className="hover:bg-slate-900/10 text-slate-300">
                      <td className="p-4 font-bold text-emerald-400">{student.studentId}</td>
                      <td className="p-4 font-semibold text-white">{student.firstName} {student.lastName}</td>
                      <td className="p-4 text-slate-400">{student.email}</td>
                      <td className="p-4">{student.class}</td>
                      <td className="p-4">{student.grade}</td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center items-center space-x-2">
                          <button
                            onClick={() => handleOpenEdit(student)}
                            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(student._id)}
                            className="p-1.5 rounded hover:bg-red-950/20 text-slate-400 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add/Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-lg rounded-3xl border border-slate-900 bg-slate-950 p-6 space-y-6 relative max-h-[90vh] overflow-y-auto">
              
              <div className="flex justify-between items-center pb-4 border-b border-slate-900">
                <h3 className="font-outfit text-base font-black text-white">
                  {editingStudent ? 'Edit Student Registry' : 'Register New Student'}
                </h3>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Student ID */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Student ID (Internal)</label>
                    <input
                      type="text"
                      name="studentId"
                      value={form.studentId}
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-400 focus:outline-none"
                      disabled
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Academic Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="student@apexacademy.com"
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* First Name */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      placeholder="Julian"
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>

                  {/* Last Name */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      placeholder="Alexander"
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Class */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Class Section</label>
                    <select
                      name="class"
                      value={form.class}
                      onChange={(e) => setForm({ ...form, class: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                    >
                      <option>Class 10-A</option>
                      <option>Class 10-B</option>
                      <option>Class 11-A</option>
                      <option>Class 11-B</option>
                    </select>
                  </div>

                  {/* Grade */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Class Grade</label>
                    <select
                      name="grade"
                      value={form.grade}
                      onChange={(e) => setForm({ ...form, grade: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                    >
                      <option>Grade 10</option>
                      <option>Grade 11</option>
                      <option>Grade 12</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Parent Name */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Parent Guardian Name</label>
                    <input
                      type="text"
                      name="parentName"
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      placeholder="Robert Alexander"
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  {/* Parent Contact */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Parent contact Tel</label>
                    <input
                      type="text"
                      name="parentContact"
                      value={form.parentContact}
                      onChange={(e) => setForm({ ...form, parentContact: e.target.value })}
                      placeholder="+94 77 123 4567"
                      className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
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
                    {editingStudent ? 'Save Changes' : 'Register'}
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
