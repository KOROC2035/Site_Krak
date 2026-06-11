import React from 'react';
import { motion } from 'framer-motion';

export default function Vision() {
  const objectifsSpecifiques = [
    {
      titre: "Contenus adaptés & légers",
      desc: "Proposer des vidéos pédagogiques courtes de 60 secondes adaptées au programme ivoirien, accessibles avec peu de data internet.",
      icon: "📱"
    },
    {
      titre: "Apprentissage Collaboratif",
      desc: "Regrouper les élèves en 'Squads' encadrés par des tuteurs, avec un système de motivation (points et badges).",
      icon: "🤝"
    },
    {
      titre: "Inclusion LSF",
      desc: "Intégrer un avatar 3D pour traduire les cours en langue des signes, une première pour les élèves malentendants.",
      icon: "🤟"
    },
    {
      titre: "Recherche Sécurisée",
      desc: "Offrir un moteur de recherche éducatif (Eco-Search) qui filtre les contenus non pédagogiques.",
      icon: "🛡️"
    },
    {
      titre: "Accessibilité Financière",
      desc: "Démocratiser le soutien scolaire avec un abonnement de 24 000 FCFA/an, 4 fois moins cher qu'un répétiteur.",
      icon: "💡"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="vision">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Titre de section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-krak-dark mb-4">
            Notre Vision
          </h2>
          <div className="w-24 h-1.5 bg-gradient-krak mx-auto rounded-full"></div>
        </div>

        {/* Bloc 1 : Le Problème & L'Importance */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-red-50 border-2 border-red-100 p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold text-red-600 mb-4 flex items-center gap-3">
              <span className="text-3xl">⚠️</span> Le Problème Identifié
            </h3>
            <p className="text-krak-text leading-relaxed mb-4">
              En Côte d'Ivoire, les difficultés scolaires viennent d'un manque d'accompagnement, pas d'un manque d'intelligence. Les cours de répétition (environ 120 000 FCFA/an) sont inaccessibles pour beaucoup de familles.
            </p>
            <p className="text-krak-text leading-relaxed">
              De plus, les méthodes classiques peinent à motiver une génération habituée au digital, et les élèves sourds ou malentendants souffrent d'un manque total de ressources numériques adaptées.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-blue-50 border-2 border-blue-100 p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold text-krak-blue mb-4 flex items-center gap-3">
              <span className="text-3xl">🌍</span> Pourquoi c'est important
            </h3>
            <p className="text-krak-text leading-relaxed">
              KRAK apporte une réponse concrète à l'inégalité d'accès au soutien, à la démotivation et à l'exclusion numérique liée au handicap. En s'appuyant sur les usages réels des jeunes (gamification, vidéos courtes), c'est une solution locale et immédiatement applicable.
            </p>
          </motion.div>
        </div>

        {/* Bloc 2 : L'Objectif Général (Mise en valeur forte) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-krak-dark text-white p-10 md:p-14 rounded-[2.5rem] shadow-2xl mb-20 text-center border-4 border-krak-teal relative"
        >
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-krak-teal text-krak-dark font-black px-6 py-2 rounded-full uppercase tracking-wider text-sm">
            Objectif Général
          </div>
          <p className="text-2xl md:text-3xl font-medium leading-tight">
            "Développer une application mobile éducative, accessible et inclusive qui permet aux élèves ivoiriens de mieux comprendre, rester motivés et progresser ensemble, à un coût bien inférieur au soutien traditionnel."
          </p>
        </motion.div>

        {/* Bloc 3 : Les Objectifs Spécifiques */}
        <div>
          <h3 className="text-3xl font-bold text-center text-krak-dark mb-12">
            Nos Objectifs Spécifiques
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {objectifsSpecifiques.map((obj, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-krak-light border-2 border-gray-100 p-6 rounded-2xl hover:border-krak-teal hover:shadow-lg transition-all"
              >
                <div className="text-4xl mb-4">{obj.icon}</div>
                <h4 className="text-xl font-bold text-krak-dark mb-3">{obj.titre}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {obj.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}