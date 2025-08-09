import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, Heart, Star, ArrowRight, Facebook } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: 'Sophie BONOUR',
      role: 'Fondatrice & Designer en Chef',
      specialty: 'Spécialisée en décoration événementielle et intérieure',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
      experience: '12 ans'
    },
    {
      name: 'Marie BONOUR',
      role: 'Directrice Créative',
      specialty: 'Experte en harmonies coloristiques et tendances',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300',
      experience: '8 ans'
    },
    {
      name: 'Antoine BONOUR',
      role: 'Chef de Projet',
      specialty: 'Coordination et gestion des grands projets',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300',
      experience: '10 ans'
    },
    {
      name: 'Claire BONOUR',
      role: 'Spécialiste Formations',
      specialty: 'Transmission de savoir-faire et techniques avancées',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=300',
      experience: '6 ans'
    }
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8 text-pink-600" />,
      title: 'Passion',
      description: 'Nous mettons notre cœur dans chaque projet, guidés par notre amour pour la beauté et l\'harmonie.'
    },
    {
      icon: <Award className="w-8 h-8 text-pink-600" />,
      title: 'Excellence',
      description: 'Nous visons la perfection dans chaque détail, avec un savoir-faire reconnu et certifié.'
    },
    {
      icon: <Users className="w-8 h-8 text-pink-600" />,
      title: 'Collaboration',
      description: 'Nous travaillons main dans la main avec nos clients pour concrétiser leurs rêves les plus fous.'
    },
    {
      icon: <Star className="w-8 h-8 text-pink-600" />,
      title: 'Innovation',
      description: 'Nous restons à l\'avant-garde des tendances tout en respectant les styles intemporels.'
    }
  ];

  const achievements = [
    { number: '500+', label: 'Clients Satisfaits', description: 'Particuliers et professionnels' },
    { number: '1000+', label: 'Projets Réalisés', description: 'En France et à l\'international' },
    { number: '10+', label: 'Années d\'Expérience', description: 'Au service de la décoration' },
    { number: '50+', label: 'Formations Dispensées', description: 'Professionnels formés chaque année' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-white to-yellow-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/5 to-yellow-400/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                À propos de <span className="text-pink-600">Group BONOUR</span>
              </h1>
              <div className="text-2xl text-yellow-600 font-semibold mb-6">
                Major de Décoration
              </div>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Depuis plus de 10 ans, Group BONOUR Major de Décoration transforme vos espaces avec passion, 
                créativité et professionnalisme. Nous sommes une famille d'artistes décorateurs dédiée à 
                sublimer chaque moment de votre vie.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/services"
                  className="bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-colors inline-flex items-center justify-center space-x-2"
                >
                  <span>Découvrir nos services</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="https://www.facebook.com/bonourmajor.dedecoration"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-pink-600 text-pink-600 px-8 py-4 rounded-lg font-semibold hover:bg-pink-50 transition-colors inline-flex items-center justify-center space-x-2"
                >
                  <Facebook className="w-5 h-5" />
                  <span>Notre Facebook</span>
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-600/20 to-yellow-400/20 rounded-3xl transform rotate-3"></div>
              <img
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Group BONOUR team at work"
                className="relative rounded-3xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Notre équipe en formation"
                className="rounded-2xl shadow-lg w-full h-96 object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Notre <span className="text-pink-600">Histoire</span>
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Fondée en 2014 par Sophie BONOUR, Group BONOUR Major de Décoration est née d'une passion 
                  familiale pour l'art et la beauté. Ce qui a commencé comme un rêve de créer des espaces 
                  uniques est devenu une entreprise reconnue dans le domaine de la décoration.
                </p>
                <p>
                  Au fil des années, notre équipe s'est enrichie de talents créatifs, chacun apportant 
                  son expertise unique. Nous avons développé une approche holistique de la décoration, 
                  alliant tradition artisanale et innovations contemporaines.
                </p>
                <p>
                  Aujourd'hui, nous sommes fiers d'avoir accompagné plus de 500 clients dans la réalisation 
                  de leurs projets, des plus intimes aux plus grandioses. Chaque projet reste pour nous 
                  une nouvelle aventure créative.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-20 bg-gradient-to-br from-pink-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos <span className="text-pink-600">Valeurs</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Les principes qui guident notre travail au quotidien et font de chaque projet une réussite
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Rencontrez notre <span className="text-pink-600">Équipe</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des professionnels passionnés, créatifs et dévoués à l'excellence de votre projet
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-2">
                  <div className="relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="text-sm font-medium">{member.experience} d'expérience</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    <p className="text-pink-600 font-medium mb-2">{member.role}</p>
                    <p className="text-gray-600 text-sm">{member.specialty}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres Clés */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Nos <span className="text-yellow-400">Réalisations</span> en Chiffres
            </h2>
            <p className="text-xl text-gray-300">
              Plus d'une décennie d'excellence au service de la décoration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-pink-400 mb-2">
                  {achievement.number}
                </div>
                <div className="text-xl font-semibold text-white mb-2">
                  {achievement.label}
                </div>
                <div className="text-gray-400">
                  {achievement.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notre Mission */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-yellow-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Notre Mission
          </h2>
          <p className="text-2xl text-pink-100 mb-8 leading-relaxed">
            "Transformer chaque espace en un lieu unique qui raconte votre histoire, 
            reflète votre personnalité et vous procure bonheur et sérénité au quotidien."
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-pink-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center space-x-2"
            >
              <span>Parlons de votre projet</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/quote"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition-colors inline-flex items-center justify-center"
            >
              <span>Devis Gratuit</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Retrouvez-nous également sur
          </h3>
          <a
            href="https://www.facebook.com/bonourmajor.dedecoration"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <Facebook className="w-6 h-6" />
            <span>Group BONOUR Major de Décoration - Facebook</span>
          </a>
          <p className="text-gray-600 mt-4">
            Suivez nos dernières réalisations, conseils et actualités sur notre page Facebook officielle
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;