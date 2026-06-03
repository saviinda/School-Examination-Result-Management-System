import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: null, text: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: null, text: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const json = await res.json();
      if (json.success) {
        setStatus({ type: 'success', text: 'Thank you! Your message has been sent successfully. Our academic staff will respond shortly.' });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', text: json.message || 'Failed to submit form. Please check details.' });
      }
    } catch (error) {
      setStatus({ type: 'error', text: 'Connection failed. Please verify your internet status and try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <main className="flex-grow bg-slate-950 py-16 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute bottom-0 left-1/4 h-[400px] w-[400px] rounded-full bg-primary-600/5 blur-[90px] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header */}
          <div className="text-center space-y-4 mb-16">
            <h1 className="font-outfit text-4xl font-extrabold text-white">Contact Administration</h1>
            <p className="text-slate-400 max-w-xl mx-auto text-sm">
              Have questions regarding class allocations, exam schedules, grading metrics, or report card retrievals? Get in touch.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Info Cards Side */}
            <div className="lg:col-span-1 space-y-6">
              <div className="rounded-2xl border border-slate-900 bg-slate-900/10 p-6 flex items-start space-x-4">
                <div className="rounded-xl bg-primary-950 border border-primary-500/20 p-2.5 text-primary-400 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Academy Campus</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    100 Academy Hill, Colombo 03, Sri Lanka
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-900 bg-slate-900/10 p-6 flex items-start space-x-4">
                <div className="rounded-xl bg-primary-950 border border-primary-500/20 p-2.5 text-primary-400 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Admissions Desk</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    +94 11 234 5678 (Mon - Fri, 8:00 AM - 4:00 PM)
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-900 bg-slate-900/10 p-6 flex items-start space-x-4">
                <div className="rounded-xl bg-primary-950 border border-primary-500/20 p-2.5 text-primary-400 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Email Communications</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    registrar@apexacademy.edu.lk
                  </p>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:col-span-2 rounded-3xl border border-slate-900 bg-slate-900/10 p-8 backdrop-blur">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {status.type && (
                  <div className={`flex items-start space-x-2.5 rounded-xl border p-4 text-xs ${
                    status.type === 'success'
                      ? 'border-emerald-500/20 bg-emerald-950/20 text-emerald-300'
                      : 'border-red-500/20 bg-red-950/20 text-red-300'
                  }`}>
                    {status.type === 'success' ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Your Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-sm text-slate-200 placeholder-slate-600 focus:border-primary-500 focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="johndoe@email.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-sm text-slate-200 placeholder-slate-600 focus:border-primary-500 focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Inquiry Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="e.g. Midterm Maths Score Dispute"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-sm text-slate-200 placeholder-slate-600 focus:border-primary-500 focus:outline-none transition-colors"
                    required
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Inquiry Details</label>
                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your query in detail..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-sm text-slate-200 placeholder-slate-600 focus:border-primary-500 focus:outline-none transition-colors resize-none"
                    required
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary-600 to-primary-800 hover:brightness-110 px-6 py-3 text-sm font-semibold text-white transition-all shadow-md shadow-primary-900/30"
                  >
                    {submitting ? 'Submitting...' : 'Send Message'}
                    <Send className="ml-2 h-4 w-4" />
                  </button>
                </div>

              </form>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
