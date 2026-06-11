import React from 'react';

export default function Hero() {
  return (
    <section className="relative bg-krak-light overflow-hidden pt-20 pb-28 lg:pt-32 lg:pb-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-4xl mx-auto">
          
          {/* Badge de nouveauté / Info */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-krak-blue font-semibold text-sm mb-6 border border-blue-100">
            <span className="flex h-2 w-2 rounded-full bg-krak-teal mr-2"></span>
            Prototype WAC 2026 en cours de développement
          </div>

          {/* Titre Principal */}
          <h1 className="text-5xl md:text-6xl font-extrabold text-krak-dark tracking-tight mb-8">
            L'excellence scolaire pour tous, <br className="hidden md:block" />
            <span className="bg-gradient-krak bg-clip-text text-transparent">
              à portée de main.
            </span>
          </h1>

          {/* Sous-titre */}
          <p className="text-lg md:text-xl text-krak-text mb-10 leading-relaxed max-w-2xl mx-auto">
            L'application mobile éducative 100% ivoirienne qui transforme tes révisions. 
            De la 6e à la Terminale, apprends avec des vidéos courtes, révise en Squad 
            et progresse à ton rythme.
          </p>

          {/* Boutons d'action */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-gradient-krak text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              Découvrir le prototype
            </button>
            <button className="bg-white text-krak-dark border-2 border-gray-200 px-8 py-4 rounded-full font-bold text-lg hover:border-krak-blue hover:text-krak-blue transition-all duration-300">
              Espace Établissement
            </button>
          </div>
          
          {/* Petites réassurances visuelles */}
          <div className="mt-10 flex justify-center gap-8 text-sm text-gray-500 font-medium">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-krak-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Inclusif (Avatar LSF)
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-krak-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Fonctionne avec peu de data
            </div>
          </div>

        </div>
      </div>

      {/* Décoration de fond (Cercles floutés pour l'aspect moderne) */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-krak-blue/10 blur-3xl"></div>
        <div className="absolute top-[20%] -right-[10%] w-[400px] h-[400px] rounded-full bg-krak-teal/10 blur-3xl"></div>
      </div>
    </section>
  );
}