import { useState, useEffect } from 'react';
import { Menu, X, Phone, Sparkles } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Services', id: 'section-services' },
    { label: 'How It Works', id: 'section-how-it-works' },
    { label: 'Results', id: 'section-results' },
    { label: 'Pricing', id: 'section-pricing' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? 'bg-[#07080B]/90 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between h-18 lg:h-20">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center group-hover:scale-105 transition-transform">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span 
                className="font-bold text-xl tracking-tight text-[#F4F6FF]"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Magnates Agency
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-sm text-[#A7B0C8] hover:text-[#F4F6FF] transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#4F46E5] group-hover:w-full transition-all duration-300" />
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+15109481380"
                className="flex items-center gap-2 text-sm text-[#A7B0C8] hover:text-[#F4F6FF] transition-colors"
              >
                <Phone className="w-4 h-4" />
                +1 (510) 948-1380
              </a>
              <button
                onClick={() => scrollToSection('section-contact')}
                className="btn-primary text-sm flex items-center gap-2"
              >
                Book Free Consultation
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#F4F6FF]"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[99] bg-[#07080B]/98 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-2xl font-medium text-[#F4F6FF] hover:text-[#4F46E5] transition-colors"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {link.label}
              </button>
            ))}
            <a
              href="tel:+15109481380"
              className="flex items-center gap-2 text-lg text-[#A7B0C8] mt-4"
            >
              <Phone className="w-5 h-5" />
              +1 (510) 948-1380
            </a>
            <button
              onClick={() => scrollToSection('section-contact')}
              className="btn-primary text-lg mt-4"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      )}
    </>
  );
}
