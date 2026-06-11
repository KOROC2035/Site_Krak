import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-krak-dark text-white pt-16 pb-8 border-t-8 border-krak-teal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* On passe la grille en md:grid-cols-2 pour équilibrer les deux blocs restants */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          
          {/* Logo & Intro */}
          <div>
            <a href="#accueil" className="inline-block mb-4">
              <img 
                src="/Logo_krak_1.png" 
                alt="Logo KRAK" 
                className="h-12 w-auto" // Légèrement plus grand que dans la Navbar
              />
            </a>
            <p className="text-gray-400 max-w-sm">
              La plateforme éducative sécurisée et inclusive pour les élèves ivoiriens.
            </p>
          </div>

          {/* Liens Rapides */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-krak-blue">Liens utiles</h3>
            <ul className="space-y-2 text-gray-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Découvrir le prototype</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Espace Établissement</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Nous contacter</a></li>
            </ul>
          </div>

        </div>

        {/* Ligne du bas (Copyright & Mentions) */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2026 KRAK - Lycée Mixte 1 Yamoussoukro. Tous droits réservés.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}