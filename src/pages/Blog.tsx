import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Eye } from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'Les tendances décoration 2024 : couleurs et matières à adopter',
      excerpt: 'Découvrez les dernières tendances en matière de décoration intérieure pour cette nouvelle année. Des couleurs apaisantes aux matières naturelles...',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=500',
      author: 'Sophie BONOUR',
      date: '15 Mars 2024',
      views: '2.3k',
      category: 'Tendances',
      featured: true
    },
    {
      id: 2,
      title: 'Comment organiser un mariage champêtre parfait',
      excerpt: 'Tous nos conseils pour créer une décoration de mariage champêtre authentique et romantique. De la sélection florale aux détails qui font la différence...',
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=500',
      author: 'Marie BONOUR',
      date: '10 Mars 2024',
      views: '1.8k',
      category: 'Événementiel'
    },
    {
      id: 3,
      title: 'Optimiser un petit espace : astuces de pro',
      excerpt: 'Découvrez nos techniques professionnelles pour maximiser l\'espace dans les petits logements. Couleurs, mobilier malin et astuces de rangement...',
      image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=500',
      author: 'Antoine BONOUR',
      date: '5 Mars 2024',
      views: '3.1k',
      category: 'Aménagement'
    },
    {
      id: 4,
      title: 'Peinture décorative : techniques et effets tendance',
      excerpt: 'Apprenez les techniques de peinture décorative qui font sensation. Effet béton, patine, dorure... transformez vos murs en véritables œuvres d\'art...',
      image: 'https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=500',
      author: 'Claire BONOUR',
      date: '28 Février 2024',
      views: '1.5k',
      category: 'DIY'
    },
    {
      id: 5,
      title: 'L\'art floral dans la décoration événementielle',
      excerpt: 'Les fleurs sont l\'âme de tout événement réussi. Découvrez comment les intégrer harmonieusement dans vos compositions et créer des ambiances uniques...',
      image: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=500',
      author: 'Sophie BONOUR',
      date: '22 Février 2024',
      views: '2.7k',
      category: 'Événementiel'
    },
    {
      id: 6,
      title: 'Créer une chambre cocooning parfaite',
      excerpt: 'Transformez votre chambre en véritable havre de paix. Nos conseils pour choisir les bonnes couleurs, textiles et éclairage pour un confort optimal...',
      image: 'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=500',
      author: 'Marie BONOUR',
      date: '18 Février 2024',
      views: '4.2k',
      category: 'Bien-être'
    }
  ];

  const categories = ['Toutes', 'Tendances', 'Événementiel', 'Aménagement', 'DIY', 'Bien-être'];
  const [selectedCategory, setSelectedCategory] = React.useState('Toutes');

  const filteredPosts = selectedCategory === 'Toutes' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 to-yellow-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Notre <span className="text-pink-600">Blog</span> Décoration
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez nos conseils, astuces et inspirations décoration. 
            L\'équipe Group BONOUR partage son expertise pour vous aider dans tous vos projets.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-pink-600 to-yellow-500 rounded-2xl overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12 text-white">
                  <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                    Article à la une
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-pink-100 mb-6 text-lg">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center space-x-4 mb-6 text-pink-100">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span className="text-sm">{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{featuredPost.date}</span>
                    </div>
                  </div>
                  <Link
                    to={`/blog/${featuredPost.id}`}
                    className="bg-white text-pink-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
                  >
                    <span>Lire l'article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="h-64 lg:h-auto">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-pink-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-pink-50 hover:text-pink-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{post.views}</span>
                    </div>
                  </div>
                  <Link
                    to={`/blog/${post.id}`}
                    className="text-pink-600 font-medium hover:text-pink-700 transition-colors inline-flex items-center space-x-2"
                  >
                    <span>Lire la suite</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Restez informé de nos dernières actualités
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Inscrivez-vous à notre newsletter pour recevoir nos conseils décoration et nos actualités en exclusivité.
          </p>
          <form className="max-w-md mx-auto">
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700 transition-colors"
              >
                S'inscrire
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Blog;