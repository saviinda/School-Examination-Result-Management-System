import Link from 'next/link';
import { useRouter } from 'next/router';
import { GraduationCap, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Subjects', path: '/subjects' },
    { name: 'Exams', path: '/exams' },
    { name: 'Results Portal', path: '/results' },
    { name: 'Performance Analytics', path: '/performance' },
    { name: 'Contact Us', path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="rounded-lg bg-primary-600 p-2 text-white transition-all hover:scale-105">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="font-outfit text-xl font-bold tracking-tight bg-gradient-to-r from-white via-primary-200 to-primary-400 bg-clip-text text-transparent">
              Apex Academy
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const isActive = router.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-900/50 text-primary-200 shadow-sm border border-primary-500/30'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA/Admin Link */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="http://localhost:3001"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-gradient-to-r from-primary-600 to-primary-800 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-primary-900/40 hover:brightness-110 hover:shadow-primary-700/50 transition-all"
            >
              Admin Portal
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-slate-900 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-950 px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const isActive = router.pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className={`block rounded-lg px-3 py-2 text-base font-medium ${
                  isActive
                    ? 'bg-primary-900/50 text-primary-200 border-l-4 border-primary-500'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          <div className="pt-4 border-t border-slate-800">
            <a
              href="http://localhost:3001"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center rounded-lg bg-gradient-to-r from-primary-600 to-primary-800 px-4 py-2.5 text-sm font-semibold text-white transition-all"
            >
              Admin Portal
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
