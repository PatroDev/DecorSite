import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Home, Palette, GraduationCap, Users } from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: 'evenementielle',
      icon: <Sparkles className="w-12 h-12 text-pink-600" />,
      title: 'Décoration Événementielle',
      description: 'Créez des moments inoubliables avec nos services de décoration pour tous vos événements spéciaux.',
      features: [
        'Mariages et cérémonies',
        'Anniversaires et fêtes privées',
        'Événements corporatifs',
        'Baptêmes et communions',
        'Décoration florale',
        'Éclairage d\'ambiance'
      ],
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=600',
      priceRange: 'À partir de 150€'
    },
    {
      id: 'interieure',
      icon: <Home className="w-12 h-12 text-pink-600" />,
      title: 'Décoration Intérieure',
      description: 'Transformez votre intérieur en un espace qui vous ressemble avec nos solutions personnalisées.',
      features: [
        'Conseil en aménagement',
        'Choix des couleurs et matériaux',
        'Mobilier sur mesure',
        'Textiles et accessoires',
        'Optimisation d\'espace',
        'Style et tendances'
      ],
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
      priceRange: 'À partir de 200€'
    },
    {
      id: 'peinture',
      icon: <Palette className="w-12 h-12 text-pink-600" />,
      title: 'Peinture & Revêtements',
      description: 'Services professionnels de peinture et pose de revêtements pour sublimer vos murs.',
      features: [
        'Peinture intérieure/extérieure',
        'Techniques décoratives',
        'Papier peint design',
        'Revêtements muraux',
        'Finitions spéciales',
        'Conseils couleurs'
      ],
      image: 'https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=600',
      priceRange: 'À partir de 25€/m²'
    },
    {
      id: 'formations',
      icon: <GraduationCap className="w-12 h-12 text-pink-600" />,
      title: 'Formations & Workshops',
      description: 'Apprenez les secrets de la décoration avec nos formations dispensées par des experts.',
      features: [
        'Formation décoration intérieure',
        'Techniques de peinture décorative',
        'Art floral',
        'Agencement d\'espace',
        'Workshops créatifs',
        'Certification professionnelle'
      ],
      image: 'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=600',
      priceRange: 'À partir de 120€/jour'
    },
    {
      id: 'consultation',
      icon: <Users className="w-12 h-12 text-pink-600" />,
      title: 'Consultation Design',
      description: 'Bénéficiez de l\'expertise de nos designers pour vos projets de décoration.',
      features: [
        'Analyse de l\'espace',
        'Conseils personnalisés',
        'Plans d\'aménagement',
        'Sélection de matériaux',
        'Budget et planning',
        'Suivi de projet'
      ],
      image: 'https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=600',
      priceRange: 'À partir de 80€/h'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 to-yellow-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Nos <span className="text-pink-600">Services</span> de Décoration
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Découvrez notre gamme complète de services professionnels pour tous vos projets de décoration, 
            de l'événementiel à l'aménagement intérieur.
          </p>
          <Link
            to="/quote"
            className="inline-flex items-center space-x-2 bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-colors"
          >
            <span>Demander un Devis</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={service.id} className={`flex flex-col lg:flex-row gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}>
                {/* Image */}
                <div className="lg:w-1/2">
                  <div className="relative group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-96 object-cover rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <div className="p-3 bg-white/10 backdrop-blur-sm rounded-lg">
                        {service.icon}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-1/2">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                  <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Nos prestations :</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-gray-600">
                          <div className="w-2 h-2 bg-pink-600 rounded-full flex-shrink-0"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-sm text-gray-500">Prix</p>
                      <p className="text-2xl font-bold text-pink-600">{service.priceRange}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to={`/services/${service.id}`}
                      className="bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700 transition-colors inline-flex items-center justify-center space-x-2"
                    >
                      <span>En savoir plus</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/quote"
                      className="border-2 border-pink-600 text-pink-600 px-6 py-3 rounded-lg font-semibold hover:bg-pink-50 transition-colors inline-flex items-center justify-center"
                    >
                      <span>Demander un devis</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Un projet en tête ?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Nos experts sont là pour vous accompagner dans la réalisation de tous vos projets de décoration.
            Contactez-nous pour une consultation personnalisée.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-colors inline-flex items-center justify-center space-x-2"
            >
              <span>Nous Contacter</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/quote"
              className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 hover:text-gray-900 transition-colors inline-flex items-center justify-center"
            >
              <span>Devis Gratuit</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;