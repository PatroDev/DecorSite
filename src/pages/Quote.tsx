import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, FileText, Send, CheckCircle, Euro } from 'lucide-react';

const Quote = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Informations personnelles
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    
    // Projet
    projectType: '',
    customProjectType: '',
    budget: '',
    timeline: '',
    location: '',
    surface: '',
    
    // Détails
    description: '',
    preferences: '',
    inspiration: '',
    constraints: '',
    
    // Rendez-vous
    visitNeeded: '',
    preferredDate: '',
    preferredTime: '',
    additionalNotes: ''
  });

  const projectTypes = [
    'Décoration Événementielle',
    'Décoration Intérieure',
    'Peinture & Revêtements',
    'Formation',
    'Consultation Design',
    'Autre (précisez)'
  ];

  const budgetRanges = [
    'Moins de 500€',
    '500€ - 1 000€',
    '1 000€ - 2 500€',
    '2 500€ - 5 000€',
    '5 000€ - 10 000€',
    'Plus de 10 000€'
  ];

  const timelineOptions = [
    'Urgent (moins d\'1 semaine)',
    '1-2 semaines',
    '1 mois',
    '2-3 mois',
    'Plus de 3 mois',
    'Flexible'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Quote submitted:', formData);
    alert('Votre demande de devis a été envoyée ! Nous vous recontacterons dans les 24h.');
    // Reset form or redirect
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 4));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const steps = [
    { number: 1, title: 'Informations', icon: <FileText className="w-5 h-5" /> },
    { number: 2, title: 'Projet', icon: <Euro className="w-5 h-5" /> },
    { number: 3, title: 'Détails', icon: <CheckCircle className="w-5 h-5" /> },
    { number: 4, title: 'Rendez-vous', icon: <Calendar className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/services"
            className="inline-flex items-center space-x-2 text-pink-600 hover:text-pink-700 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour aux services</span>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Demande de Devis Gratuit</h1>
          <p className="text-xl text-gray-600">
            Obtenez un devis personnalisé pour votre projet de décoration en quelques minutes
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-colors ${
                  currentStep >= step.number
                    ? 'bg-pink-600 border-pink-600 text-white'
                    : 'bg-white border-gray-300 text-gray-500'
                }`}>
                  {currentStep > step.number ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    step.icon
                  )}
                </div>
                <span className={`ml-2 font-medium ${
                  currentStep >= step.number ? 'text-pink-600' : 'text-gray-500'
                }`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`flex-1 mx-4 h-0.5 ${
                    currentStep > step.number ? 'bg-pink-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Informations personnelles</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                      placeholder="Votre prénom"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                      placeholder="votre@email.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                      placeholder="+33 1 23 45 67 89"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Project Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Détails du projet</h2>
                
                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-2">
                    Type de projet *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                  >
                    <option value="">Sélectionnez un type de projet</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {formData.projectType === 'Autre (précisez)' && (
                  <div>
                    <label htmlFor="customProjectType" className="block text-sm font-medium text-gray-700 mb-2">
                      Précisez votre projet
                    </label>
                    <input
                      type="text"
                      id="customProjectType"
                      name="customProjectType"
                      value={formData.customProjectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                      placeholder="Décrivez votre projet"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                      Budget approximatif
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                    >
                      <option value="">Sélectionnez une fourchette</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-2">
                      Délai souhaité
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                    >
                      <option value="">Sélectionnez un délai</option>
                      {timelineOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                      Lieu du projet
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                      placeholder="Ville, département"
                    />
                  </div>

                  <div>
                    <label htmlFor="surface" className="block text-sm font-medium text-gray-700 mb-2">
                      Surface (m²)
                    </label>
                    <input
                      type="text"
                      id="surface"
                      name="surface"
                      value={formData.surface}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                      placeholder="Ex: 50 m²"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Project Details */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Description détaillée</h2>
                
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                    Description du projet *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    required
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                    placeholder="Décrivez en détail votre projet, vos attentes, l'ambiance souhaitée..."
                  />
                </div>

                <div>
                  <label htmlFor="preferences" className="block text-sm font-medium text-gray-700 mb-2">
                    Préférences de style
                  </label>
                  <textarea
                    id="preferences"
                    name="preferences"
                    rows={3}
                    value={formData.preferences}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                    placeholder="Moderne, classique, bohème, industriel, couleurs préférées..."
                  />
                </div>

                <div>
                  <label htmlFor="inspiration" className="block text-sm font-medium text-gray-700 mb-2">
                    Sources d'inspiration
                  </label>
                  <textarea
                    id="inspiration"
                    name="inspiration"
                    rows={3}
                    value={formData.inspiration}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                    placeholder="Pinterest, Instagram, magazines, références que vous appréciez..."
                  />
                </div>

                <div>
                  <label htmlFor="constraints" className="block text-sm font-medium text-gray-700 mb-2">
                    Contraintes particulières
                  </label>
                  <textarea
                    id="constraints"
                    name="constraints"
                    rows={3}
                    value={formData.constraints}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                    placeholder="Budget serré, délais, contraintes techniques, enfants, animaux..."
                  />
                </div>
              </div>
            )}

            {/* Step 4: Appointment */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Rendez-vous (optionnel)</h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Souhaitez-vous une visite sur site ?
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="visitNeeded"
                        value="yes"
                        checked={formData.visitNeeded === 'yes'}
                        onChange={handleChange}
                        className="text-pink-600 focus:ring-pink-600"
                      />
                      <span className="ml-2">Oui, j'aimerais une visite sur site</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="visitNeeded"
                        value="no"
                        checked={formData.visitNeeded === 'no'}
                        onChange={handleChange}
                        className="text-pink-600 focus:ring-pink-600"
                      />
                      <span className="ml-2">Non, un devis à distance suffit</span>
                    </label>
                  </div>
                </div>

                {formData.visitNeeded === 'yes' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="preferredDate" className="block text-sm font-medium text-gray-700 mb-2">
                          Date préférée
                        </label>
                        <input
                          type="date"
                          id="preferredDate"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleChange}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label htmlFor="preferredTime" className="block text-sm font-medium text-gray-700 mb-2">
                          Créneau préféré
                        </label>
                        <select
                          id="preferredTime"
                          name="preferredTime"
                          value={formData.preferredTime}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                        >
                          <option value="">Sélectionnez un créneau</option>
                          <option value="morning">Matin (9h-12h)</option>
                          <option value="afternoon">Après-midi (14h-17h)</option>
                          <option value="evening">Soirée (18h-20h)</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label htmlFor="additionalNotes" className="block text-sm font-medium text-gray-700 mb-2">
                    Notes additionnelles
                  </label>
                  <textarea
                    id="additionalNotes"
                    name="additionalNotes"
                    rows={4}
                    value={formData.additionalNotes}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                    placeholder="Informations complémentaires, questions particulières..."
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-8 mt-8 border-t border-gray-200">
              <div>
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    Précédent
                  </button>
                )}
              </div>

              <div>
                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-8 py-3 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition-colors"
                  >
                    Suivant
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-8 py-3 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition-colors inline-flex items-center space-x-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>Envoyer ma demande</span>
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Contact Information */}
        <div className="mt-8 text-center bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Besoin d'aide ?</h3>
          <p className="text-gray-600 mb-4">
            Notre équipe est disponible pour vous accompagner dans votre demande
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+33123456789"
              className="inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              📞 +33 1 23 45 67 89
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-4 py-2 border-2 border-pink-600 text-pink-600 rounded-lg hover:bg-pink-50 transition-colors"
            >
              ✉️ Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quote;