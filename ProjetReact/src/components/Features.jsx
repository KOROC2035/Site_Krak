import React from 'react';

export default function Features() {
  const modules = [
    {
      title: "Krak-Minutes",
      description: "Vidéos de 60 secondes sur les notions clés, compressées pour fonctionner avec peu de data.",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      icon: "k" // Remplacer par votre icône KRAK
    },
    {
      title: "Les Squads",
      description: "Groupes de 10 à 12 élèves avec un tuteur. Gagnez des points et progressez ensemble !",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      icon: "👥" 
    },
    {
      title: "Avatar LSF",
      description: "Notre avatar 3D exclusif traduit les contenus en langue des signes ivoirienne.",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      icon: "🤟"
    },
    {
      title: "Eco-Search & KRAKI",
      description: "Moteur de recherche filtré et assistant IA pour t'aider dans tes exercices sans te distraire.",
      bgColor: "bg-teal-50",
      borderColor: "border-teal-200",
      icon: "🔍"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-krak-dark mb-4">
            Tout ce dont tu as besoin pour réussir
          </h2>
          <p className="text-lg text-krak-text max-w-2xl mx-auto">
            Une interface pensée comme tes réseaux sociaux préférés, mais conçue pour te faire exceller en classe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {modules.map((mod, index) => (
            <div 
              key={index} 
              className={`${mod.bgColor} ${mod.borderColor} border-2 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[4px_4px_0px_0px_rgba(43,194,153,0.3)] cursor-pointer`}
            >
              <div className="text-4xl mb-4 bg-white w-14 h-14 flex items-center justify-center rounded-xl shadow-sm border border-gray-100">
                {mod.icon}
              </div>
              <h3 className="text-xl font-bold text-krak-dark mb-2">{mod.title}</h3>
              <p className="text-krak-text text-sm leading-relaxed">{mod.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}