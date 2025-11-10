'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Music, Calendar, Users, Star, CheckCircle, Play, Heart } from 'lucide-react';

export default function JoinUsPage() {
  const [activeTab, setActiveTab] = useState('artists');

  const features = [
    {
      icon: Music,
      title: 'Showcase Your Talent',
      description: 'Create a professional profile and showcase your Konkani cultural skills to a global audience.'
    },
    {
      icon: Calendar,
      title: 'Get Booked for Events',
      description: 'Connect with event organizers and get opportunities to perform at cultural events.'
    },
    {
      icon: Users,
      title: 'Build Your Network',
      description: 'Connect with fellow artists, organizers, and community members who share your passion.'
    },
    {
      icon: Star,
      title: 'Earn Recognition',
      description: 'Get reviews, ratings, and build your reputation in the Konkani cultural community.'
    }
  ];

  const benefits = [
    'Free to join and create your profile',
    'Access to exclusive cultural events',
    'Direct booking and payment system',
    'Professional portfolio management',
    'Community support and networking',
    'Marketing and promotion tools'
  ];

  const testimonials = [
    {
      name: 'Priya Naik',
      role: 'Classical Vocalist',
      location: 'Mumbai',
      content: 'The platform helped me connect with amazing event organizers. I\'ve performed at 15+ events this year!',
      rating: 5
    },
    {
      name: 'Rajesh Korgaonkar',
      role: 'Tabla Master',
      location: 'Goa',
      content: 'As a traditional musician, finding the right audience was challenging. This platform changed everything.',
      rating: 5
    },
    {
      name: 'Sunita Pai',
      role: 'Folk Dancer',
      location: 'Mangalore',
      content: 'The community here is so supportive. I\'ve learned so much from other artists and organizers.',
      rating: 5
    }
  ];

  const tabs = [
    { id: 'artists', label: 'For Artists', icon: Music },
    { id: 'organizers', label: 'For Organizers', icon: Calendar },
    { id: 'community', label: 'For Community', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-konkani-coral-50 to-konkani-gold-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Join the{' '}
              <span className="gradient-konkani bg-clip-text text-transparent">
                Konkani Community
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600 mb-8 max-w-3xl mx-auto">
              Connect with talented artists, create memorable events, and celebrate our rich cultural heritage together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="group px-8 py-4 bg-konkani-coral-500 text-white rounded-full hover:bg-konkani-coral-600 transition-all duration-300 hover:shadow-konkani-lg font-semibold text-lg flex items-center justify-center space-x-2"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="group px-8 py-4 border-2 border-konkani-coral-500 text-konkani-coral-600 rounded-full hover:bg-konkani-coral-500 hover:text-white transition-all duration-300 font-semibold text-lg flex items-center justify-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-konkani-coral-600 mb-2">500+</div>
              <div className="text-neutral-600 font-medium">Talented Artists</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-konkani-coral-600 mb-2">200+</div>
              <div className="text-neutral-600 font-medium">Events Hosted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-konkani-coral-600 mb-2">10K+</div>
              <div className="text-neutral-600 font-medium">Community Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-konkani-coral-600 mb-2">50+</div>
              <div className="text-neutral-600 font-medium">Cities Covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Choose Your Path</h2>
            <p className="text-xl text-neutral-600">Join as an artist, organizer, or community member</p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-full p-2 shadow-konkani">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-3 rounded-full flex items-center space-x-2 transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-konkani-coral-500 text-white shadow-konkani'
                        : 'text-neutral-600 hover:text-konkani-coral-600'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-2xl shadow-konkani p-8">
            {activeTab === 'artists' && (
              <div>
                <h3 className="text-3xl font-bold text-neutral-900 mb-6">For Artists</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-semibold text-neutral-900 mb-4">What you get:</h4>
                    <ul className="space-y-3">
                      {benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-neutral-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-neutral-900 mb-4">Success Stories</h4>
                    <div className="space-y-4">
                      {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-neutral-50 rounded-lg p-4">
                          <div className="flex items-center space-x-1 mb-2">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 text-konkani-gold-500 fill-current" />
                            ))}
                          </div>
                          <p className="text-neutral-700 mb-2">&ldquo;{testimonial.content}&rdquo;</p>
                          <div className="text-sm text-neutral-600">
                            <strong>{testimonial.name}</strong> - {testimonial.role}, {testimonial.location}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'organizers' && (
              <div>
                <h3 className="text-3xl font-bold text-neutral-900 mb-6">For Event Organizers</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-semibold text-neutral-900 mb-4">What you get:</h4>
                    <ul className="space-y-3">
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Access to verified artists and performers</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Easy event creation and management tools</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Built-in booking and payment system</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Event promotion and marketing support</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Community engagement tools</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Analytics and reporting dashboard</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-neutral-900 mb-4">Why choose us?</h4>
                    <div className="space-y-4">
                      <div className="bg-neutral-50 rounded-lg p-4">
                        <h5 className="font-semibold text-neutral-900 mb-2">Verified Artists</h5>
                        <p className="text-neutral-700">All artists are verified and have proven track records in Konkani cultural events.</p>
                      </div>
                      <div className="bg-neutral-50 rounded-lg p-4">
                        <h5 className="font-semibold text-neutral-900 mb-2">Easy Booking</h5>
                        <p className="text-neutral-700">Streamlined booking process with instant confirmations and secure payments.</p>
                      </div>
                      <div className="bg-neutral-50 rounded-lg p-4">
                        <h5 className="font-semibold text-neutral-900 mb-2">Support</h5>
                        <p className="text-neutral-700">Dedicated support team to help you create successful cultural events.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'community' && (
              <div>
                <h3 className="text-3xl font-bold text-neutral-900 mb-6">For Community Members</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-semibold text-neutral-900 mb-4">What you get:</h4>
                    <ul className="space-y-3">
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Discover amazing Konkani cultural events</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Connect with like-minded community members</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Get early access to exclusive events</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Support local artists and cultural preservation</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Share your cultural experiences</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-neutral-700">Stay updated with community news</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-neutral-900 mb-4">Join the Movement</h4>
                    <div className="space-y-4">
                      <div className="bg-neutral-50 rounded-lg p-4">
                        <h5 className="font-semibold text-neutral-900 mb-2">Cultural Preservation</h5>
                        <p className="text-neutral-700">Help preserve and promote Konkani culture for future generations.</p>
                      </div>
                      <div className="bg-neutral-50 rounded-lg p-4">
                        <h5 className="font-semibold text-neutral-900 mb-2">Community Building</h5>
                        <p className="text-neutral-700">Be part of a vibrant community that celebrates our shared heritage.</p>
                      </div>
                      <div className="bg-neutral-50 rounded-lg p-4">
                        <h5 className="font-semibold text-neutral-900 mb-2">Support Artists</h5>
                        <p className="text-neutral-700">Directly support talented Konkani artists and their craft.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Why Choose Our Platform?</h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              We provide everything you need to connect, create, and celebrate Konkani culture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-konkani-coral-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-konkani-coral-200 transition-colors">
                    <Icon className="w-8 h-8 text-konkani-coral-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">{feature.title}</h3>
                  <p className="text-neutral-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-konkani">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Start your journey today and be part of something bigger than yourself. 
            Together, we can preserve and celebrate our beautiful Konkani heritage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="group px-8 py-4 bg-white text-konkani-coral-600 rounded-full hover:bg-neutral-100 transition-all duration-300 font-semibold text-lg flex items-center justify-center space-x-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-konkani-coral-600 transition-all duration-300 font-semibold text-lg flex items-center justify-center space-x-2"
            >
              <span>Sign In</span>
            </Link>
          </div>
          <p className="text-white/75 text-sm mt-4">
            Made with <Heart className="w-4 h-4 text-red-400 fill-current inline" /> for the Konkani community
          </p>
        </div>
      </section>
    </div>
  );
}



