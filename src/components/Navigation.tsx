import { useState, useEffect } from 'react';
import { Menu, X, FlaskConical } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Services', id: 'services' },
    { label: 'Process', id: 'process' },
    { label: 'Cases', id: 'cases' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <>
      {/* Fixed header */}
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          isScrolled
            ? 'bg-viralab-navy/90 backdrop-blur-xl py-3 border-b border-white/5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF2D8F] to-[#3B82F6] flex items-center justify-center group-hover:scale-110 transition-transform">
              <FlaskConical className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-lg font-bold text-white">VIRALAB</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="px-4 py-2 rounded-full text-sm text-viralab-gray hover:text-white hover:bg-white/5 transition-all"
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => window.location.href = '/start'}
              className="ml-4 px-5 py-2 rounded-full bg-gradient-to-r from-[#FF2D8F] to-[#FF0066] text-white text-sm font-medium hover:shadow-lg hover:shadow-[#FF2D8F]/30 transition-all"
            >
              Start Experiment
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[999] bg-viralab-navy/98 backdrop-blur-xl transition-all duration-500 md:hidden ${
          isMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="h-full flex flex-col items-center justify-center gap-6 pt-20">
          {navLinks.map((link, index) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="font-display text-3xl font-bold text-white hover:text-[#FF2D8F] transition-colors"
              style={{
                transitionDelay: isMenuOpen ? `${index * 50}ms` : '0ms',
                opacity: isMenuOpen ? 1 : 0,
                transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.4s ease-out',
              }}
            >
              {link.label}
            </button>
          ))}
          
          <button
            onClick={() => window.location.href = '/start'}
            className="mt-8 cta-button"
            style={{
              transitionDelay: isMenuOpen ? '200ms' : '0ms',
              opacity: isMenuOpen ? 1 : 0,
              transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.4s ease-out',
            }}
          >
            Start Experiment
          </button>
        </div>
      </div>
    </>
  );
};

export default Navigation;
