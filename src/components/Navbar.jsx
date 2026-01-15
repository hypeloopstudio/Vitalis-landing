import { useState } from 'react';
import logoVitalis from '../assets/logo-vitalis.jpg';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navLinks = [
    { name: 'Servicios', href: '#services' },
    { name: 'Resultados', href: '#results' },
    { name: 'Historias de Éxito', href: '#testimonials' },
    { name: 'Expertos', href: '#team' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white dark:bg-background-dark border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex justify-center md:justify-between items-center h-28">
          <div className="flex items-center gap-3">
            <img
              alt="Vitalis Logo"
              className="h-24 w-auto object-contain"
              src={logoVitalis}
            />
          </div>

          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-primary transition-colors text-slate-800 dark:text-slate-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#consultation"
              className="bg-primary hover:bg-opacity-90 text-white px-6 py-2.5 rounded shadow-sm transition-all hover:scale-105 active:scale-95"
            >
              Agendar Consulta
            </a>
          </div>

          <button
            className="absolute right-0 md:hidden text-slate-600 dark:text-slate-400 p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined align-middle">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white dark:bg-background-dark border-b border-slate-100 dark:border-slate-800 shadow-xl p-4 flex flex-col gap-4 animate-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-slate-800 dark:text-slate-200 py-2 hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#consultation"
              className="bg-primary text-white text-center py-3 rounded-lg font-medium hover:bg-opacity-90 active:scale-[0.98] transition-all"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Agendar Consulta
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
