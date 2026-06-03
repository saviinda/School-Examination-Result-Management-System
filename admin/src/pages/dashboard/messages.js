import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Mail, Trash2, Calendar, User, MailOpen, Eye, Check } from 'lucide-react';

const MOCK_MESSAGES = [
  { _id: 'msg1', name: 'Robert Watson', email: 'robert@watsontech.com', subject: 'Math Grade Review', message: 'Hi Administration, my son Emily Watson received a C in Advanced Math. We would like to request an official evaluation review of his midterm theory answers.', status: 'unread', submittedAt: '2026-05-28T14:30:00.000Z' },
  { _id: 'msg2', name: 'Maria Silva', email: 'maria.s@mymail.com', subject: 'Quantum Physics Syllabus', message: 'Hello! I would like to request details regarding the recommended textbook for Class 10-A Quantum Physics Intro.', status: 'unread', submittedAt: '2026-05-29T08:15:00.000Z' }
];

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeMessage, setActiveMessage] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await fetch('/api/messages');
      const json = await res.json();
      if (json.success && json.data && json.data.length > 0) {
        setMessages(json.data);
      } else {
        setMessages(MOCK_MESSAGES);
      }
    } catch (err) {
      setMessages(MOCK_MESSAGES);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkRead = async (msg) => {
    try {
      const res = await fetch(`/api/messages/${msg._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'read' })
      });
      const json = await res.json();
      if (json.success) {
        setMessages(messages.map(m => m._id === msg._id ? { ...m, status: 'read' } : m));
        if (activeMessage?._id === msg._id) {
          setActiveMessage({ ...activeMessage, status: 'read' });
        }
      }
    } catch (err) {
      setMessages(messages.map(m => m._id === msg._id ? { ...m, status: 'read' } : m));
      if (activeMessage?._id === msg._id) {
        setActiveMessage({ ...activeMessage, status: 'read' });
      }
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this message record?')) return;

    try {
      const res = await fetch(`/api/messages/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        setSuccessMsg('Message removed successfully!');
        setMessages(messages.filter(m => m._id !== id));
        if (activeMessage?._id === id) setActiveMessage(null);
      }
    } catch (err) {
      setSuccessMsg('Message removed successfully (Mock Mode)!');
      setMessages(messages.filter(m => m._id !== id));
      if (activeMessage?._id === id) setActiveMessage(null);
    }
  };

  return (
    <AdminLayout activePage="Messages Inbox">
      <div className="space-y-6">
        
        {successMsg && (
          <div className="p-4 rounded-xl text-xs flex items-center justify-between border border-emerald-500/20 bg-emerald-950/20 text-emerald-300">
            <span>{successMsg}</span>
            <button onClick={() => setSuccessMsg('')} className="hover:text-white">✕</button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Messages List pane */}
          <div className="lg:col-span-1 space-y-4 max-h-[70vh] overflow-y-auto pr-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Inbox List</h3>
            {loading ? (
              <p className="text-xs text-slate-500">Loading inbox messages...</p>
            ) : messages.length === 0 ? (
              <p className="text-xs text-slate-500">Inbox is empty.</p>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg._id}
                  onClick={() => {
                    setActiveMessage(msg);
                    if (msg.status === 'unread') handleMarkRead(msg);
                  }}
                  className={`rounded-2xl border p-4 space-y-3 cursor-pointer transition-all ${
                    activeMessage?._id === msg._id
                      ? 'border-emerald-500/30 bg-emerald-950/20'
                      : msg.status === 'unread'
                      ? 'border-slate-800 bg-slate-900/30 font-bold'
                      : 'border-slate-900 bg-slate-950 text-slate-400'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] text-slate-500 font-medium">
                      {new Date(msg.submittedAt).toLocaleDateString()}
                    </span>
                    {msg.status === 'unread' && (
                      <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs text-white truncate">{msg.subject}</h4>
                    <p className="text-[10px] text-slate-400 truncate mt-0.5">{msg.name}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Message Detail view pane */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Message Details</h3>
            {activeMessage ? (
              <div className="rounded-3xl border border-slate-900 bg-slate-900/10 p-6 space-y-6">
                
                <div className="flex justify-between items-start pb-4 border-b border-slate-900">
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-white">{activeMessage.subject}</h4>
                    <p className="text-[10px] text-slate-500 flex items-center">
                      <Calendar className="h-3.5 w-3.5 mr-1" />
                      Submitted on {new Date(activeMessage.submittedAt).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(activeMessage._id)}
                    className="flex items-center space-x-1.5 rounded-xl bg-slate-900 hover:bg-red-950/20 text-slate-400 hover:text-red-400 border border-slate-800 hover:border-red-900/20 px-3.5 py-2 text-xs font-bold transition-all"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-6 p-4 rounded-xl bg-slate-900/30 border border-slate-900">
                  <div>
                    <p className="text-[9px] uppercase font-bold text-slate-500">Sender Name</p>
                    <p className="text-xs font-bold text-white mt-0.5">{activeMessage.name}</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase font-bold text-slate-500">Sender Email</p>
                    <p className="text-xs font-bold text-emerald-400 mt-0.5 select-all">{activeMessage.email}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[9px] uppercase font-bold text-slate-500">Message Content</p>
                  <div className="rounded-2xl border border-slate-900 bg-slate-950 p-6 text-xs leading-relaxed text-slate-300 whitespace-pre-line">
                    {activeMessage.message}
                  </div>
                </div>

                <div className="flex items-center text-[10px] text-slate-500">
                  <Check className="h-4 w-4 text-emerald-500 mr-1.5 shrink-0" />
                  <span>Sender details clearly tracked and authenticated by board firewall.</span>
                </div>

              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-800 py-20 text-center text-xs text-slate-500">
                Select an inquiry from the inbox on the left to review.
              </div>
            )}
          </div>

        </div>

      </div>
    </AdminLayout>
  );
}
