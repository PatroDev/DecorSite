import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">B</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Group BONOUR</h3>
                <p className="text-sm text-pink-400">Major de Décoration</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Votre partenaire de confiance pour tous vos projets de décoration. 
              Nous transformons vos espaces avec créativité et professionnalisme.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-yellow-400">Nos Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services/evenementielle" className="text-gray-300 hover:text-pink-400 transition-colors">Décoration Événementielle</Link></li>
              <li><Link to="/services/interieure" className="text-gray-300 hover:text-pink-400 transition-colors">Décoration Intérieure</Link></li>
              <li><Link to="/services/peinture" className="text-gray-300 hover:text-pink-400 transition-colors">Peinture & Revêtements</Link></li>
              <li><Link to="/services/formations" className="text-gray-300 hover:text-pink-400 transition-colors">Formations</Link></li>
              <li><Link to="/services/consultation" className="text-gray-300 hover:text-pink-400 transition-colors">Consultation Design</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-yellow-400">Liens Rapides</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-gray-300 hover:text-pink-400 transition-colors">Accueil</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-pink-400 transition-colors">À Propos</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-pink-400 transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-pink-400 transition-colors">Contact</Link></li>
              <li><Link to="/quote" className="text-gray-300 hover:text-pink-400 transition-colors">Demander un Devis</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-yellow-400">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-pink-400" />
                <span className="text-gray-300">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-pink-400" />
                <span className="text-gray-300">contact@groupbonour.fr</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-pink-400" />
                <span className="text-gray-300">Paris, France</span>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              <a
                href="https://www.facebook.com/bonourmajor.dedecoration"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-pink-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-800 rounded-lg hover:bg-pink-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Group BONOUR Major de Décoration. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;