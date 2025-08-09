import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, Clock, Users, Award } from 'lucide-react';

const ServiceDetail = () => {
  const { serviceId } = useParams<{ serviceId: string }>();

  const services: { [key: string]: any } = {
    evenementielle: {
      title: 'Décoration Événementielle',
      subtitle: 'Créez des moments magiques et inoubliables',
      description: 'Spécialisés dans la décoration événementielle depuis plus de 10 ans, nous transformons vos rêves en réalité pour tous vos événements spéciaux. De l\'intime au grandiose, chaque détail compte pour faire de votre événement un moment unique.',
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800',
      priceRange: 'À partir de 150€',
      duration: '1-3 jours',
      teamSize: '2-8 personnes',
      features: [
        'Mariages de rêve avec décoration florale et éclairage d\'ambiance',
        'Anniversaires personnalisés selon vos thèmes préférés',
        'Événements corporatifs avec identité visuelle sur mesure',
        'Baptêmes et communions dans une atmosphère chaleureuse',
        'Fêtes privées avec décoration créative et originale',
        'Coordination complète de l\'événement'
      ],
      process: [
        'Consultation initiale et définition des besoins',
        'Création du concept et présentation des visuels',
        'Planification détaillée et validation du devis',
        'Préparation et sourcing des matériaux',
        'Installation et mise en place le jour J',
        'Démontage et nettoyage post-événement'
      ],
      gallery: [
        'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=400'
      ]
    },
    interieure: {
      title: 'Décoration Intérieure',
      subtitle: 'Transformez votre espace de vie',
      description: 'Nos designers d\'intérieur créent des espaces qui reflètent votre personnalité et répondent à vos besoins. Du conseil en couleurs à l\'aménagement complet, nous vous accompagnons dans chaque étape de votre projet.',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      priceRange: 'À partir de 200€',
      duration: '2-4 semaines',
      teamSize: '1-4 personnes',
      features: [
        'Analyse de l\'espace et conseil en aménagement',
        'Sélection des couleurs et harmonies chromatiques',
        'Choix du mobilier et des accessoires décoratifs',
        'Optimisation de l\'éclairage naturel et artificiel',
        'Textiles et rideaux sur mesure',
        'Suivi personnalisé tout au long du projet'
      ],
      process: [
        'Visite du lieu et analyse des contraintes',
        'Définition du style et des préférences',
        'Proposition de concepts et planches tendances',
        'Sélection des matériaux et finitions',
        'Coordination des artisans et fournisseurs',
        'Finalisation et mise en scène de l\'espace'
      ],
      gallery: [
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=400'
      ]
    },
    peinture: {
      title: 'Peinture & Revêtements',
      subtitle: 'Sublimez vos murs avec expertise',
      description: 'Nos artisans peintres maîtrisent toutes les techniques de peinture décorative et de pose de revêtements. De la peinture classique aux finitions les plus sophistiquées, nous donnons vie à vos murs.',
      image: 'https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=800',
      priceRange: 'À partir de 25€/m²',
      duration: '3-10 jours',
      teamSize: '2-4 personnes',
      features: [
        'Peinture intérieure et extérieure haute qualité',
        'Techniques décoratives : patine, effet béton, etc.',
        'Pose de papier peint design et panoramique',
        'Revêtements muraux texturés et tendance',
        'Finitions spéciales : dorure, métallique, pailletée',
        'Conseils en harmonies coloristiques'
      ],
      process: [
        'Diagnostic et préparation des supports',
        'Conseil couleurs et choix des finitions',
        'Protection du mobilier et des sols',
        'Préparation des murs et traitement',
        'Application des peintures et revêtements',
        'Finitions et nettoyage du chantier'
      ],
      gallery: [
        'https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/1571439/pexels-photo-1571439.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/1669754/pexels-photo-1669754.jpeg?auto=compress&cs=tinysrgb&w=400'
      ]
    },
    formations: {
      title: 'Formations & Workshops',
      subtitle: 'Apprenez les secrets de la décoration',
      description: 'Nos formations vous transmettent les techniques professionnelles de décoration. Que vous soyez débutant ou professionnel, nos experts partagent leur savoir-faire dans un environnement convivial et pédagogique.',
      image: 'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=800',
      priceRange: 'À partir de 120€/jour',
      duration: '1-5 jours',
      teamSize: '1-2 formateurs',
      features: [
        'Formation décoration intérieure complète',
        'Techniques de peinture décorative avancées',
        'Art floral et compositions créatives',
        'Agencement d\'espace et feng shui',
        'Workshops créatifs pour particuliers',
        'Certification professionnelle reconnue'
      ],
      process: [
        'Évaluation du niveau et des objectifs',
        'Programme personnalisé selon les besoins',
        'Sessions théoriques et pratiques',
        'Exercices d\'application sur projets réels',
        'Évaluation des acquis et conseils',
        'Remise du certificat de formation'
      ],
      gallery: [
        'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3183156/pexels-photo-3183156.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=400'
      ]
    },
    consultation: {
      title: 'Consultation Design',
      subtitle: 'Expertise personnalisée pour vos projets',
      description: 'Bénéficiez de l\'expertise de nos designers pour optimiser vos espaces. Nos consultations vous guident dans vos choix décoratifs avec des conseils professionnels personnalisés.',
      image: 'https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=800',
      priceRange: 'À partir de 80€/h',
      duration: '1-3 heures',
      teamSize: '1 consultant',
      features: [
        'Analyse complète de votre espace',
        'Conseils personnalisés en décoration',
        'Plans d\'aménagement et optimisation',
        'Sélection de matériaux et coloris',
        'Établissement du budget prévisionnel',
        'Suivi et accompagnement projet'
      ],
      process: [
        'Prise de rendez-vous et briefing',
        'Visite sur site et prise de mesures',
        'Analyse des besoins et contraintes',
        'Proposition de solutions adaptées',
        'Remise du rapport de consultation',
        'Suivi et réponses aux questions'
      ],
      gallery: [
        'https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3182804/pexels-photo-3182804.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3184636/pexels-photo-3184636.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/3183165/pexels-photo-3183165.jpeg?auto=compress&cs=tinysrgb&w=400'
      ]
    }
  };

  const service = serviceId ? services[serviceId] : null;

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Service non trouvé</h1>
          <Link to="/services" className="text-pink-600 hover:text-pink-700">
            Retour aux services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-pink-600">Accueil</Link>
            <span className="text-gray-400">/</span>
            <Link to="/services" className="text-gray-500 hover:text-pink-600">Services</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{service.title}</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Link
                to="/services"
                className="inline-flex items-center space-x-2 text-pink-600 hover:text-pink-700 mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Retour aux services</span>
              </Link>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {service.title}
              </h1>
              <p className="text-xl text-pink-600 mb-6">{service.subtitle}</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {service.description}
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Clock className="w-6 h-6 text-pink-600" />
                  </div>
                  <p className="text-sm text-gray-500">Durée</p>
                  <p className="font-semibold">{service.duration}</p>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Users className="w-6 h-6 text-pink-600" />
                  </div>
                  <p className="text-sm text-gray-500">Équipe</p>
                  <p className="font-semibold">{service.teamSize}</p>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Award className="w-6 h-6 text-pink-600" />
                  </div>
                  <p className="text-sm text-gray-500">À partir de</p>
                  <p className="font-semibold text-pink-600">{service.priceRange}</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/quote"
                  className="bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-colors inline-flex items-center justify-center space-x-2"
                >
                  <span>Demander un devis</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  className="border-2 border-pink-600 text-pink-600 px-8 py-4 rounded-lg font-semibold hover:bg-pink-50 transition-colors inline-flex items-center justify-center"
                >
                  <span>Nous contacter</span>
                </Link>
              </div>
            </div>
            
            <div>
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Nos prestations incluses</h2>
              <ul className="space-y-4">
                {service.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-pink-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Notre processus</h2>
              <ol className="space-y-4">
                {service.process.map((step: string, index: number) => (
                  <li key={index} className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-gray-700 pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Quelques-unes de nos réalisations
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {service.gallery.map((image: string, index: number) => (
              <div key={index} className="aspect-square overflow-hidden rounded-lg">
                <img
                  src={image}
                  alt={`Réalisation ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-pink-600 to-yellow-500 py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-xl text-pink-100 mb-8">
            Contactez-nous dès aujourd'hui pour discuter de vos besoins et obtenir un devis personnalisé.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/quote"
              className="bg-white text-pink-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center space-x-2"
            >
              <span>Devis Gratuit</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition-colors inline-flex items-center justify-center"
            >
              <span>Nous Contacter</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;