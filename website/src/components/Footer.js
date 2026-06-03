import Link from 'next/link';
import { GraduationCap, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-900 bg-slate-950 text-slate-400 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="rounded-lg bg-primary-600 p-2 text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-outfit text-lg font-bold tracking-tight text-white">
                Apex Academy
              </span>
            </Link>
            <p className="text-sm text-slate-500">
              Leading the standard of excellence in student examination, grading, and academic development since 2012.
            </p>
          </div>

          {/* Quick Links Col */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-primary-400 transition-colors">Home Page</Link></li>
              <li><Link href="/about" className="hover:text-primary-400 transition-colors">About System</Link></li>
              <li><Link href="/subjects" className="hover:text-primary-400 transition-colors">Subject Catalog</Link></li>
              <li><Link href="/exams" className="hover:text-primary-400 transition-colors">Exam Timetable</Link></li>
            </ul>
          </div>

          {/* Student Services Col */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Portals</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/results" className="hover:text-primary-400 transition-colors">Results Desk</Link></li>
              <li><Link href="/performance" className="hover:text-primary-400 transition-colors">Academic Performance</Link></li>
              <li><Link href="/contact" className="hover:text-primary-400 transition-colors">Submit Message</Link></li>
              <li>
                <a
                  href="http://localhost:3001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center hover:text-primary-400 transition-colors"
                >
                  Admin Portal <ExternalLink className="ml-1 h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Col */}
          <div className="space-y-3 text-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Contact info</h3>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-primary-500 shrink-0" />
              <span>100 Academy Hill, Colombo 03, SL</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-primary-500 shrink-0" />
              <span>+94 11 234 5678</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-primary-500 shrink-0" />
              <span>support@apexacademy.edu</span>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-900 pt-8 text-center text-xs text-slate-600 flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Apex Academy School Examination & Result Management System.</p>
          <p className="mt-2 md:mt-0">Developed separately using Next.js & MongoDB.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
