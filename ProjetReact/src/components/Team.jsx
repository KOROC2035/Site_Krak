import React from 'react';
import { motion } from 'framer-motion';

export default function Team() {
  return (
    <section className="py-20 bg-white border-t-4 border-krak-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-krak-light border-4 border-krak-dark rounded-3xl p-10 md:p-16 shadow-[8px_8px_0px_0px_#131b26] relative"
        >
          {/* Badge */}
          <div className="absolute -top-6 left-10 bg-krak-teal text-white border-4 border-krak-dark font-bold px-6 py-2 rounded-full transform -rotate-3">
            Le Projet
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-krak-dark mb-6 leading-tight">
                Par des élèves, <br />
                <span className="text-krak-blue">pour des élèves.</span>
              </h2>
              <p className="text-lg text-krak-text mb-6">
                KRAK n'est pas une simple application de plus. C'est une réponse directe à une injustice éducative, imaginée et développée par les élèves du Lycée Mixte 1 de Yamoussoukro dans le cadre du WAC 2026.
              </p>
              <p className="text-lg font-bold text-krak-dark">
                Coaché par M. SYLVAIN N'GUESSAN 
              </p>
            </div>

            <div className="bg-white border-4 border-krak-dark rounded-2xl p-8 shadow-[4px_4px_0px_0px_#2bc299]">
              <h3 className="text-2xl font-bold mb-4">Notre Mission</h3>
              <ul className="space-y-4 font-medium text-krak-text">
                <li className="flex items-start gap-3">
                  <span className="text-krak-teal text-xl">✓</span>
                  Démocratiser l'excellence scolaire.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-krak-teal text-xl">✓</span>
                  Rendre l'éducation accessible aux malentendants grâce à l'Avatar LSF.
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-krak-teal text-xl">✓</span>
                  Prouver que la jeunesse peut créer des solutions durables.
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}