import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Les liens vers nos différentes sections
  const navLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'La Vision', href: '#vision' },
    { name: 'Modules', href: '#modules' },
    { name: 'Tarif', href: '#tarif' },
    { name: 'Le Projet', href: '#projet' },
  ];

  return (
    <nav className="fixed w-full z-50 top-0 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo KRAK (cliquable pour remonter en haut) */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#accueil" className="hover:scale-105 transition-transform block">
              <img 
                src="/Logo_krak_1.png" 
                alt="Logo KRAK" 
                className="h-10 w-auto" // h-10 définit une hauteur d'environ 40px, idéal pour une navbar
              />
            </a>
          </div>

          {/* Menu Desktop (Écrans larges) */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-krak-text hover:text-krak-teal font-bold transition-colors"
              >
                {link.name}
              </a>
            ))}
            {/* Bouton d'accès reprenant le libellé de votre maquette */}
            <button className="bg-gradient-krak text-white px-6 py-2.5 rounded-full font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
              Accéder à KRAK 2 →
            </button>
          </div>

          {/* Bouton Menu Mobile (Hamburger) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-krak-dark hover:text-krak-teal focus:outline-none"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Menu Déroulant Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)} // Ferme le menu au clic
                className="block px-3 py-3 text-lg font-bold text-krak-text hover:text-krak-teal hover:bg-krak-light rounded-md"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4">
              <button className="w-full bg-gradient-krak text-white px-6 py-3 rounded-full font-bold shadow-md">
                Accéder à KRAK 2 →
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}