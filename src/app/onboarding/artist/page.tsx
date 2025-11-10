'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Music, 
  MapPin, 
  DollarSign, 
  Calendar,
  Globe,
  Camera,
  X,
  Plus,
  Save,
  ArrowRight,
  Languages
} from 'lucide-react';

interface ArtistOnboardingData {
  bio: string;
  specialties: string[];
  languages: string[];
  experience: string;
  priceRange: string;
  location: string;
  website?: string;
  instagram?: string;
  youtube?: string;
  facebook?: string;
  portfolio: {
    type: 'image' | 'video';
    url: string;
    title: string;
    description?: string;
  }[];
}

export default function ArtistOnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<ArtistOnboardingData>({
    bio: '',
    specialties: [],
    languages: [],
    experience: '',
    priceRange: '',
    location: '',
    website: '',
    instagram: '',
    youtube: '',
    facebook: '',
    portfolio: []
  });

  const [newSpecialty, setNewSpecialty] = useState('');
  const [newLanguage, setNewLanguage] = useState('');
  const [newPortfolioTitle, setNewPortfolioTitle] = useState('');
  const [newPortfolioUrl, setNewPortfolioUrl] = useState('');
  const [newPortfolioType, setNewPortfolioType] = useState<'image' | 'video'>('image');

  const experienceOptions = [
    'Less than 1 year',
    '1-3 years',
    '3-5 years',
    '5-10 years',
    '10-15 years',
    '15+ years'
  ];

  const priceRangeOptions = [
    'Under ₹5,000',
    '₹5,000 - ₹10,000',
    '₹10,000 - ₹15,000',
    '₹15,000 - ₹25,000',
    '₹25,000 - ₹50,000',
    '₹50,000+',
    'Contact for pricing'
  ];

  const commonLanguages = ['Konkani', 'Hindi', 'Marathi', 'English', 'Tulu', 'Kannada', 'Malayalam', 'Portuguese'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // TODO: Save to backend API
      console.log('Artist onboarding data:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Redirect to artist profile
      router.push('/profile/artist');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Error saving profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const addSpecialty = () => {
    if (newSpecialty.trim() && !formData.specialties.includes(newSpecialty.trim())) {
      setFormData(prev => ({
        ...prev,
        specialties: [...prev.specialties, newSpecialty.trim()]
      }));
      setNewSpecialty('');
    }
  };

  const removeSpecialty = (specialty: string) => {
    setFormData(prev => ({
      ...prev,
      specialties: prev.specialties.filter(s => s !== specialty)
    }));
  };

  const addLanguage = () => {
    if (newLanguage.trim() && !formData.languages.includes(newLanguage.trim())) {
      setFormData(prev => ({
        ...prev,
        languages: [...prev.languages, newLanguage.trim()]
      }));
      setNewLanguage('');
    }
  };

  const removeLanguage = (language: string) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.filter(l => l !== language)
    }));
  };

  const addPortfolioItem = () => {
    if (newPortfolioTitle.trim() && newPortfolioUrl.trim()) {
      setFormData(prev => ({
        ...prev,
        portfolio: [...prev.portfolio, {
          type: newPortfolioType,
          url: newPortfolioUrl.trim(),
          title: newPortfolioTitle.trim(),
          description: ''
        }]
      }));
      setNewPortfolioTitle('');
      setNewPortfolioUrl('');
    }
  };

  const removePortfolioItem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      portfolio: prev.portfolio.filter((_, i) => i !== index)
    }));
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceedToNext = () => {
    switch (currentStep) {
      case 1:
        return formData.bio.trim().length >= 50 && 
               formData.specialties.length > 0 && 
               formData.location.trim() !== '';
      case 2:
        return formData.experience !== '' && formData.priceRange !== '';
      case 3:
        return true; // Portfolio and social media are optional
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-konkani-warm-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-6">
            <div className="w-12 h-12 rounded-full gradient-konkani flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Complete Your Artist Profile</h1>
          <p className="text-xl text-neutral-600">Tell us about yourself to attract more bookings</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex-1 flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step 
                    ? 'bg-konkani-coral-500 border-konkani-coral-500 text-white' 
                    : 'border-gray-300 text-gray-400'
                }`}>
                  {currentStep > step ? (
                    <span className="text-lg">✓</span>
                  ) : (
                    <span className="font-semibold">{step}</span>
                  )}
                </div>
                {step < 3 && (
                  <div className={`flex-1 h-1 mx-2 ${
                    currentStep > step ? 'bg-konkani-coral-500' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-sm">
            <span className={currentStep === 1 ? 'font-semibold text-konkani-coral-600' : 'text-gray-500'}>
              Basic Info
            </span>
            <span className={currentStep === 2 ? 'font-semibold text-konkani-coral-600' : 'text-gray-500'}>
              Experience & Pricing
            </span>
            <span className={currentStep === 3 ? 'font-semibold text-konkani-coral-600' : 'text-gray-500'}>
              Portfolio & Social
            </span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-2xl shadow-konkani p-8">
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">Basic Information</h2>
                
                {/* Bio */}
                <div>
                  <label htmlFor="bio" className="block text-sm font-medium text-neutral-700 mb-2">
                    Bio / About You <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                    rows={6}
                    className="block w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500 focus:border-transparent transition-colors"
                    placeholder="Tell potential clients about your background, achievements, and what makes you unique. (Minimum 50 characters)"
                    required
                  />
                  <p className="mt-1 text-sm text-gray-500">{formData.bio.length}/50 minimum characters</p>
                </div>

                {/* Location */}
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-neutral-700 mb-2">
                    <MapPin className="inline w-4 h-4 mr-1" />
                    Location <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="location"
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    className="block w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500 focus:border-transparent transition-colors"
                    placeholder="City, State (e.g., Mumbai, Maharashtra)"
                    required
                  />
                </div>

                {/* Specialties */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Specialties <span className="text-red-500">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {formData.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="inline-flex items-center px-3 py-1 bg-konkani-coral-100 text-konkani-coral-700 rounded-full text-sm"
                      >
                        {specialty}
                        <button
                          type="button"
                          onClick={() => removeSpecialty(specialty)}
                          className="ml-2 hover:text-konkani-coral-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newSpecialty}
                      onChange={(e) => setNewSpecialty(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialty())}
                      className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                      placeholder="Add specialty (e.g., Classical Vocal, Folk Music)"
                    />
                    <button
                      type="button"
                      onClick={addSpecialty}
                      className="px-4 py-2 bg-konkani-coral-500 text-white rounded-lg hover:bg-konkani-coral-600"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Languages */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <Languages className="inline w-4 h-4 mr-1" />
                    Languages You Perform In
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {commonLanguages.map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => {
                          if (formData.languages.includes(lang)) {
                            removeLanguage(lang);
                          } else {
                            setFormData(prev => ({ ...prev, languages: [...prev.languages, lang] }));
                          }
                        }}
                        className={`px-3 py-1 rounded-full text-sm border-2 transition-colors ${
                          formData.languages.includes(lang)
                            ? 'bg-konkani-coral-100 border-konkani-coral-500 text-konkani-coral-700'
                            : 'bg-white border-gray-300 text-gray-700 hover:border-konkani-coral-300'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newLanguage}
                      onChange={(e) => setNewLanguage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLanguage())}
                      className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                      placeholder="Add other language"
                    />
                    <button
                      type="button"
                      onClick={addLanguage}
                      className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Experience & Pricing */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">Experience & Pricing</h2>
                
                {/* Experience */}
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-neutral-700 mb-2">
                    <Calendar className="inline w-4 h-4 mr-1" />
                    Years of Experience <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="experience"
                    value={formData.experience}
                    onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                    className="block w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500 focus:border-transparent transition-colors"
                    required
                  >
                    <option value="">Select experience level</option>
                    {experienceOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label htmlFor="priceRange" className="block text-sm font-medium text-neutral-700 mb-2">
                    <DollarSign className="inline w-4 h-4 mr-1" />
                    Price Range per Event <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="priceRange"
                    value={formData.priceRange}
                    onChange={(e) => setFormData(prev => ({ ...prev, priceRange: e.target.value }))}
                    className="block w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500 focus:border-transparent transition-colors"
                    required
                  >
                    <option value="">Select price range</option>
                    {priceRangeOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <p className="mt-2 text-sm text-gray-500">
                    You can customize pricing for individual bookings later
                  </p>
                </div>
              </div>
            )}

            {/* Step 3: Portfolio & Social Media */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">Portfolio & Social Media</h2>
                
                {/* Portfolio */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <Camera className="inline w-4 h-4 mr-1" />
                    Portfolio (Optional)
                  </label>
                  <p className="text-sm text-gray-500 mb-4">
                    Add links to your videos, photos, or audio recordings
                  </p>
                  
                  {formData.portfolio.length > 0 && (
                    <div className="space-y-3 mb-4">
                      {formData.portfolio.map((item, index) => (
                        <div key={index} className="p-3 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-between">
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{item.title}</div>
                            <div className="text-sm text-gray-500">{item.type}</div>
                            <div className="text-xs text-gray-400 truncate">{item.url}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removePortfolioItem(index)}
                            className="ml-4 text-red-600 hover:text-red-700"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="border border-dashed border-gray-300 rounded-lg p-4 space-y-3">
                    <div className="flex space-x-2">
                      <select
                        value={newPortfolioType}
                        onChange={(e) => setNewPortfolioType(e.target.value as 'image' | 'video')}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                      >
                        <option value="image">Image</option>
                        <option value="video">Video</option>
                      </select>
                      <input
                        type="text"
                        value={newPortfolioTitle}
                        onChange={(e) => setNewPortfolioTitle(e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                        placeholder="Title"
                      />
                    </div>
                    <input
                      type="url"
                      value={newPortfolioUrl}
                      onChange={(e) => setNewPortfolioUrl(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                      placeholder="URL (YouTube, Instagram, etc.)"
                    />
                    <button
                      type="button"
                      onClick={addPortfolioItem}
                      className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center justify-center space-x-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Portfolio Item</span>
                    </button>
                  </div>
                </div>

                {/* Social Media */}
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-neutral-700">
                    <Globe className="inline w-4 h-4 mr-1" />
                    Social Media Links (Optional)
                  </label>
                  
                  <div>
                    <label htmlFor="website" className="block text-xs text-gray-600 mb-1">Website</label>
                    <input
                      id="website"
                      type="url"
                      value={formData.website}
                      onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="instagram" className="block text-xs text-gray-600 mb-1">Instagram</label>
                    <input
                      id="instagram"
                      type="text"
                      value={formData.instagram}
                      onChange={(e) => setFormData(prev => ({ ...prev, instagram: e.target.value }))}
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                      placeholder="@username or URL"
                    />
                  </div>

                  <div>
                    <label htmlFor="youtube" className="block text-xs text-gray-600 mb-1">YouTube</label>
                    <input
                      id="youtube"
                      type="text"
                      value={formData.youtube}
                      onChange={(e) => setFormData(prev => ({ ...prev, youtube: e.target.value }))}
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                      placeholder="Channel name or URL"
                    />
                  </div>

                  <div>
                    <label htmlFor="facebook" className="block text-xs text-gray-600 mb-1">Facebook</label>
                    <input
                      id="facebook"
                      type="text"
                      value={formData.facebook}
                      onChange={(e) => setFormData(prev => ({ ...prev, facebook: e.target.value }))}
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                      placeholder="Page name or URL"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
              <div>
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    ← Previous
                  </button>
                )}
              </div>
              <div className="flex space-x-4">
                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!canProceedToNext()}
                    className="px-6 py-2 bg-konkani-coral-500 text-white rounded-lg hover:bg-konkani-coral-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-2 bg-konkani-coral-500 text-white rounded-lg hover:bg-konkani-coral-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        <span>Complete Profile</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Skip Option */}
            {currentStep === 3 && (
              <div className="text-center mt-4">
                <button
                  type="button"
                  onClick={() => router.push('/profile/artist')}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Skip for now, complete later
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

