import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { BookOpen, User, Tag, Search } from 'lucide-react';

const MOCK_SUBJECTS = [
  { subjectCode: 'MATH101', name: 'Advanced Mathematics', class: 'Class 10-A', teacherName: 'Dr. John Miller', description: 'Calculus, algebra, and advanced geometry principles.' },
  { subjectCode: 'PHYS101', name: 'Quantum Physics Intro', class: 'Class 10-A', teacherName: 'Prof. Alan Turing', description: 'Mechanics, wave properties, and introductory quantum mechanics.' },
  { subjectCode: 'CHEM102', name: 'Organic Chemistry', class: 'Class 10-B', teacherName: 'Mrs. Marie Curie', description: 'Chemical bonds, periodic trends, and laboratory practical analysis.' },
  { subjectCode: 'ENG201', name: 'English Literature & Composition', class: 'Class 10-B', teacherName: 'Mr. William Shakespeare', description: 'Analytical writing, critical reading, and world classic studies.' },
  { subjectCode: 'HIST301', name: 'Modern World History', class: 'Class 10-A', teacherName: 'Mr. Winston Churchill', description: 'Twentieth century geopolitics, global events, and socio-economic shifts.' },
  { subjectCode: 'COMP401', name: 'Computer Science & Algorithms', class: 'Class 10-A', teacherName: 'Ms. Grace Hopper', description: 'Introduction to data structures, logical reasoning, and basic coding paradigms.' }
];

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getSubjects() {
      try {
        const res = await fetch('/api/subjects');
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          setSubjects(json.data);
        } else {
          setSubjects(MOCK_SUBJECTS);
        }
      } catch (error) {
        setSubjects(MOCK_SUBJECTS);
      } finally {
        setLoading(false);
      }
    }
    getSubjects();
  }, []);

  const classesList = ['All', ...new Set(subjects.map((sub) => sub.class))];

  const filteredSubjects = subjects.filter((sub) => {
    const matchesSearch = sub.name.toLowerCase().includes(search.toLowerCase()) || 
                          sub.subjectCode.toLowerCase().includes(search.toLowerCase()) ||
                          sub.teacherName.toLowerCase().includes(search.toLowerCase());
    const matchesClass = filterClass === 'All' || sub.class === filterClass;
    return matchesSearch && matchesClass;
  });

  return (
    <>
      <Header />
      <main className="flex-grow bg-slate-950 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center space-y-4 mb-12">
            <h1 className="font-outfit text-4xl font-extrabold text-white">Subject Curriculum</h1>
            <p className="text-slate-400 max-w-xl mx-auto text-sm">
              Explore the educational programs, subject modules, and assigned lecturers across all class segments.
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-between items-center bg-slate-900/30 border border-slate-900 rounded-2xl p-4 backdrop-blur">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search subjects, codes, or mentors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-sm text-slate-200 placeholder-slate-500 focus:border-primary-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Filter class buttons */}
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              {classesList.map((cls) => (
                <button
                  key={cls}
                  onClick={() => setFilterClass(cls)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                    filterClass === cls
                      ? 'bg-primary-600 text-white shadow shadow-primary-700/50'
                      : 'border border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  {cls}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="text-center text-slate-500 py-20 text-sm">Loading curriculum lists...</div>
          ) : filteredSubjects.length === 0 ? (
            <div className="text-center text-slate-500 py-20 text-sm">No subjects match the search parameters.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSubjects.map((sub, idx) => (
                <div
                  key={sub.subjectCode || idx}
                  className="rounded-2xl border border-slate-900 bg-slate-900/10 p-6 space-y-4 hover:border-slate-800 hover:bg-slate-900/20 transition-all group"
                >
                  <div className="flex justify-between items-start">
                    <div className="rounded-lg bg-primary-950/60 border border-primary-500/20 px-2.5 py-1 text-xs font-bold text-primary-300">
                      {sub.subjectCode}
                    </div>
                    <span className="text-xs text-slate-500 font-medium flex items-center">
                      <Tag className="h-3.5 w-3.5 mr-1 text-primary-400" />
                      {sub.class}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-primary-300 transition-colors">
                      {sub.name}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed min-h-[40px]">
                      {sub.description || 'Detailed course guidelines covering foundational principles, analytical reviews, and practical evaluations.'}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-900 flex items-center space-x-2.5 text-xs text-slate-400">
                    <div className="rounded-full bg-slate-800 p-1.5 text-slate-300">
                      <User className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-300">{sub.teacherName}</p>
                      <p className="text-[10px] text-slate-500">Subject Instructor</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
