import React from 'react';

export default function Pricing() {
  return (
    <section className="py-20 bg-krak-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-krak-dark rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* Le Problème */}
          <div className="p-10 lg:p-16 lg:w-1/2 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              L'éducation de qualité ne devrait pas être un luxe.
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Aujourd'hui, les cours de répétition coûtent en moyenne <span className="font-bold text-red-400">120 000 FCFA</span> par an, ce qui exclut de nombreuses familles.
            </p>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                Méthodes classiques démotivantes
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                Aucune ressource pour les élèves malentendants
              </li>
            </ul>
          </div>

          {/* La Solution KRAK */}
          <div className="bg-gradient-krak p-10 lg:p-16 lg:w-1/2 flex flex-col justify-center items-center text-center">
            <div className="uppercase tracking-widest text-sm font-bold text-white/80 mb-2">
              Abonnement Annuel KRAK
            </div>
            <div className="text-5xl md:text-6xl font-extrabold text-white mb-6">
              24 000 <span className="text-2xl font-medium">FCFA</span>
            </div>
            <p className="text-white text-lg mb-8 font-medium">
              Soit 4 fois moins cher qu'un répétiteur traditionnel.
            </p>
            <button className="w-full sm:w-auto bg-white text-krak-dark px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:scale-105 transition-transform duration-300">
              Soutenir le projet
            </button>
            <p className="text-sm text-white/80 mt-4">
              Accessible même avec une petite connexion internet.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}