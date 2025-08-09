// import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award, Palette, Home as HomeIcon, Sparkles, GraduationCap } from 'lucide-react';

const Home = () => {
  const services = [
    {
      id: 'evenementielle',
      icon: <Sparkles className="w-8 h-8 text-pink-600" />,
      title: 'Décoration Événementielle',
      description: 'Mariages, anniversaires, événements corporatifs - nous créons des moments magiques.',
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      id: 'interieure',
      icon: <HomeIcon className="w-8 h-8 text-pink-600" />,
      title: 'Décoration Intérieure',
      description: 'Transformez votre espace de vie avec nos solutions de design personnalisées.',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      id: 'peinture',
      icon: <Palette className="w-8 h-8 text-pink-600" />,
      title: 'Peinture & Revêtements',
      description: 'Services de peinture professionnelle et pose de revêtements de qualité.',
      image: 'https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      id: 'formations',
      icon: <GraduationCap className="w-8 h-8 text-pink-600" />,
      title: 'Formations',
      description: 'Apprenez les techniques de décoration avec nos experts certifiés.',
      image: 'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=500'
    }
  ];

  const testimonials = [
    {
      name: 'Marie Dubois',
      rating: 5,
      text: 'Service exceptionnel ! L\'équipe de BONOUR a transformé mon salon au-delà de mes attentes.',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      name: 'Pierre Martin',
      rating: 5,
      text: 'Professionnalisme et créativité au rendez-vous. Je recommande vivement leurs services.',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      name: 'Sophie Laurent',
      rating: 5,
      text: 'Mon mariage était absolument parfait grâce à leur décoration événementielle !',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-white to-yellow-50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/10 to-yellow-400/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Transformez vos 
                <span className="text-pink-600"> espaces</span> avec 
                <span className="text-yellow-600"> style</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Group BONOUR Major de Décoration vous accompagne dans tous vos projets de décoration 
                avec passion, créativité et professionnalisme depuis plus de 10 ans.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/quote"
                  className="bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <span>Devis Gratuit</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/services"
                  className="border-2 border-pink-600 text-pink-600 px-8 py-4 rounded-lg font-semibold hover:bg-pink-50 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Nos Services</span>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-600/20 to-yellow-400/20 rounded-3xl transform rotate-3"></div>
              <img
                src="/img-reception.png" //https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600
                alt="Beautiful interior decoration"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="flex justify-center mb-4">
                <Users className="w-12 h-12 text-yellow-400" />
              </div>
              <h3 className="text-4xl font-bold text-pink-400 mb-2">500+</h3>
              <p className="text-gray-300">Clients Satisfaits</p>
            </div>
            <div>
              <div className="flex justify-center mb-4">
                <Award className="w-12 h-12 text-yellow-400" />
              </div>
              <h3 className="text-4xl font-bold text-pink-400 mb-2">10+</h3>
              <p className="text-gray-300">Années d'Expérience</p>
            </div>
            <div>
              <div className="flex justify-center mb-4">
                <Sparkles className="w-12 h-12 text-yellow-400" />
              </div>
              <h3 className="text-4xl font-bold text-pink-400 mb-2">1000+</h3>
              <p className="text-gray-300">Projets Réalisés</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos <span className="text-pink-600">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez notre gamme complète de services de décoration pour tous vos besoins
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.id} className="group">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                    <div className="absolute top-4 left-4 p-2 bg-white rounded-lg">
                      {service.icon}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <Link
                      to={`/services/${service.id}`}
                      className="inline-flex items-center space-x-2 text-pink-600 font-medium hover:text-pink-700 transition-colors"
                    >
                      <span>En savoir plus</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ce que disent nos <span className="text-pink-600">clients</span>
            </h2>
            <p className="text-xl text-gray-600">
              Découvrez l'expérience de nos clients satisfaits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-gray-600 text-sm">Client satisfait</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-pink-600 to-yellow-500 py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Prêt à transformer votre espace ?
          </h2>
          <p className="text-xl text-pink-100 mb-8">
            Contactez-nous dès aujourd'hui pour une consultation gratuite et donnons vie à vos rêves de décoration
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-pink-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center space-x-2"
            >
              <span>Nous Contacter</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/quote"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition-colors inline-flex items-center justify-center space-x-2"
            >
              <span>Devis Gratuit</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;