import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappLink = "https://wa.me/595994388524?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20diagn%C3%B3stico%20de%20tr%C3%A1fego%20pago%20com%20a%20Nexo%20Performance.";

  const navItems = [
    { label: 'Serviço', href: '#o-que-fazemos' },
    { label: 'Função', href: '#como-funciona' },
    { label: 'Inclusos', href: '#o-que-esta-incluso' },
    { label: 'Planos', href: '#planos' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Diferencial', href: '#por-que-nexo' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#111111]/95 backdrop-blur-md border-b border-neutral-800 py-3' 
        : 'bg-transparent border-b border-white/5 py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-2 group">
          <img 
            src="https://i.postimg.cc/fyrhWXvH/Captura-de-tela-2026-07-17-204821.png" 
            alt="NEXO PERFORMANCE" 
            className="h-8 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[11px] uppercase tracking-widest font-semibold text-neutral-400 hover:text-[#0056D2] transition-colors relative py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Action Button */}
        <div className="hidden md:flex items-center">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('open-diagnostic'))}
            className="bg-[#0056D2] hover:bg-blue-700 text-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-widest transition-all rounded-sm border border-[#0056D2] cursor-pointer"
          >
            SOLICITAR DIAGNÓSTICO
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white hover:text-brand-orange transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-brand-black border-b border-white/10 px-6 py-6 space-y-4 animate-fadeIn">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-mono text-white/80 hover:text-white py-1.5 border-b border-white/5"
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              window.dispatchEvent(new CustomEvent('open-diagnostic'));
            }}
            className="flex items-center justify-center w-full bg-[#0056D2] text-white py-3 px-4 font-mono text-xs font-bold text-center border border-[#0056D2] transition-colors hover:bg-blue-700 rounded-sm"
          >
            SOLICITAR DIAGNÓSTICO
            <ArrowUpRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      )}
    </header>
  );
}
