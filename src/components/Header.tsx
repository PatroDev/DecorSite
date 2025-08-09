import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ShoppingCart, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { items } = useCart();

  const services = [
    { id: 'evenementielle', name: 'Décoration Événementielle', path: '/services/evenementielle' },
    { id: 'interieure', name: 'Décoration Intérieure', path: '/services/interieure' },
    { id: 'peinture', name: 'Peinture & Revêtements', path: '/services/peinture' },
    { id: 'formations', name: 'Formations', path: '/services/formations' },
    { id: 'consultation', name: 'Consultation Design', path: '/services/consultation' }
  ];

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  // Fermer si clic en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-gradient-to-br from-pink-600/95 via-white to-yellow-500 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center">
              {/* <span className="text-white font-bold text-xl">B</span> */}
              <img src="/bonour-logo.png" alt="Group BONOUR Logo" className="rounded-full" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Group BONOUR</h1>
              <p className="text-sm text-pink-600">Major de Décoration</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-medium transition-colors ${
                location.pathname === '/' ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'
              }`}
            >
              Accueil
            </Link>
            
            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsServicesOpen((prev) => !prev)}
                onMouseEnter={() => setIsServicesOpen(true)}
                // onMouseLeave={() => setIsServicesOpen(false)}
                className="flex items-center space-x-1 font-medium text-gray-700 hover:text-pink-600 transition-colors"
              >
                <span>Prestations</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {isServicesOpen && (
                <div
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-100 py-2"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  // onMouseLeave={() => setIsServicesOpen(false)}
                >
                  {services.map((service) => (
                    <Link
                      key={service.id}
                      to={service.path}
                      className="block px-4 py-2 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/blog"
              className={`font-medium transition-colors ${
                location.pathname === '/blog' ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'
              }`}
            >
              Blog
            </Link>
            
            <Link
              to="/about"
              className={`font-medium transition-colors ${
                location.pathname === '/about' ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'
              }`}
            >
              À Propos
            </Link>
            
            <Link
              to="/contact"
              className={`font-medium transition-colors ${
                location.pathname === '/contact' ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            <Link
              to="/quote"
              className="hidden sm:flex items-center space-x-2 bg-yellow-400 text-black px-4 py-2 rounded-lg font-medium hover:bg-yellow-300 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Devis Gratuit</span>
            </Link>
            
            <Link
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-pink-600 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-pink-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <div className="space-y-2">
              <Link
                to="/"
                className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Accueil
              </Link>
              
              <div>
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-pink-600 transition-colors"
                >
                  <span>Prestations</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isServicesOpen && (
                  <div className="ml-4 space-y-2 mt-2">
                    {services.map((service) => (
                      <Link
                        key={service.id}
                        to={service.path}
                        className="block py-1 text-gray-600 hover:text-pink-600 transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              
              <Link
                to="/blog"
                className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>
              
              <Link
                to="/about"
                className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                À Propos
              </Link>
              
              <Link
                to="/contact"
                className="block py-2 text-gray-700 hover:text-pink-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              
              <Link
                to="/quote"
                className="block w-full mt-4 bg-yellow-400 text-black px-4 py-2 rounded-lg font-medium hover:bg-yellow-300 transition-colors text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Devis Gratuit
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;