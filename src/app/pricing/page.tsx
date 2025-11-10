'use client';

import React, { useState } from 'react';
import { 
  Check, 
  X, 
  Star, 
  Crown, 
  Zap, 
  Shield, 
  Globe, 
  Users, 
  Calendar,
  Image as ImageIcon,
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  TrendingUp,
  Heart,
  Share2
} from 'lucide-react';
import Link from 'next/link';

interface PricingTier {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  limitations: string[];
  popular?: boolean;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  buttonText: string;
  buttonVariant: 'primary' | 'secondary' | 'outline';
}

export default function PricingPage() {
  const [selectedTier] = useState('premium');
  const [isAnnual, setIsAnnual] = useState(false);

  const pricingTiers: PricingTier[] = [
    {
      id: 'free',
      name: 'Free Access',
      price: 0,
      period: 'month',
      description: 'Perfect for getting started with basic event listings',
      features: [
        'Post unlimited events',
        'Basic artist profile',
        'Event discovery',
        'Community access',
        'Email support'
      ],
      limitations: [
        'No priority placement',
        'Basic profile features',
        'Standard support'
      ],
      icon: Users,
      color: 'bg-gray-500',
      buttonText: 'Get Started Free',
      buttonVariant: 'outline'
    },
    {
      id: 'basic',
      name: 'Basic Listing',
      price: 299,
      period: 'month',
      description: 'Enhanced visibility for your events and profile',
      features: [
        'Everything in Free',
        'Priority event placement',
        'Enhanced profile with photos',
        'Contact information display',
        'Basic analytics',
        'Priority support'
      ],
      limitations: [
        'No homepage features',
        'Limited promotional tools'
      ],
      icon: Star,
      color: 'bg-konkani-coral-500',
      buttonText: 'Choose Basic',
      buttonVariant: 'primary'
    },
    {
      id: 'premium',
      name: 'Premium Profile',
      price: 999,
      period: 'month',
      description: 'Maximum visibility and promotional features',
      features: [
        'Everything in Basic',
        'Homepage banner feature',
        'Weekly rotation on homepage',
        'Advanced analytics',
        'Social media integration',
        'Priority customer support',
        'Custom promotional tools',
        'Verified badge'
      ],
      limitations: [],
      popular: true,
      icon: Crown,
      color: 'bg-konkani-gold-500',
      buttonText: 'Go Premium',
      buttonVariant: 'primary'
    },
    {
      id: 'regional',
      name: 'Regional Promo Pack',
      price: 0,
      period: 'on-request',
      description: 'Custom promotional campaigns for maximum reach',
      features: [
        'Custom SMS campaigns',
        'Email marketing boost',
        'Social media promotion',
        'Regional targeting',
        'Dedicated account manager',
        'Custom reporting',
        'Multi-platform promotion'
      ],
      limitations: [
        'Custom pricing',
        'Minimum campaign duration'
      ],
      icon: Zap,
      color: 'bg-purple-500',
      buttonText: 'Contact Sales',
      buttonVariant: 'secondary'
    }
  ];

  const features = [
    {
      category: 'Event Management',
      items: [
        { name: 'Unlimited Event Listings', free: true, basic: true, premium: true, regional: true },
        { name: 'Event Poster Upload', free: true, basic: true, premium: true, regional: true },
        { name: 'Location & GPS Integration', free: true, basic: true, premium: true, regional: true },
        { name: 'Event Categories & Tags', free: true, basic: true, premium: true, regional: true },
        { name: 'Priority Event Placement', free: false, basic: true, premium: true, regional: true },
        { name: 'Homepage Banner Feature', free: false, basic: false, premium: true, regional: true }
      ]
    },
    {
      category: 'Artist Profiles',
      items: [
        { name: 'Artist Directory Listing', free: true, basic: true, premium: true, regional: true },
        { name: 'Profile Photos & Gallery', free: true, basic: true, premium: true, regional: true },
        { name: 'Contact Information', free: true, basic: true, premium: true, regional: true },
        { name: 'Portfolio Showcase', free: false, basic: true, premium: true, regional: true },
        { name: 'Verified Badge', free: false, basic: false, premium: true, regional: true },
        { name: 'Social Media Integration', free: false, basic: false, premium: true, regional: true }
      ]
    },
    {
      category: 'Promotional Tools',
      items: [
        { name: 'Basic Analytics', free: false, basic: true, premium: true, regional: true },
        { name: 'Advanced Analytics', free: false, basic: false, premium: true, regional: true },
        { name: 'SMS Notifications', free: false, basic: false, premium: false, regional: true },
        { name: 'Email Marketing', free: false, basic: false, premium: false, regional: true },
        { name: 'Social Media Boost', free: false, basic: false, premium: false, regional: true },
        { name: 'Custom Campaigns', free: false, basic: false, premium: false, regional: true }
      ]
    },
    {
      category: 'Support & Security',
      items: [
        { name: 'Email Support', free: true, basic: true, premium: true, regional: true },
        { name: 'Priority Support', free: false, basic: true, premium: true, regional: true },
        { name: 'Dedicated Account Manager', free: false, basic: false, premium: false, regional: true },
        { name: 'Anti-Fraud Protection', free: true, basic: true, premium: true, regional: true },
        { name: 'Content Moderation', free: true, basic: true, premium: true, regional: true },
        { name: 'Data Security', free: true, basic: true, premium: true, regional: true }
      ]
    }
  ];

  const paymentMethods = [
    { name: 'UPI', icon: '💳' },
    { name: 'Credit/Debit Cards', icon: '💳' },
    { name: 'Net Banking', icon: '🏦' },
    { name: 'International Cards', icon: '🌍' },
    { name: 'PayPal', icon: '💰' }
  ];

  const faqs = [
    {
      question: 'Can I change my plan anytime?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately for upgrades and at the next billing cycle for downgrades.'
    },
    {
      question: 'What happens to my events if I downgrade?',
      answer: 'Your existing events remain active, but you&apos;ll lose premium features like priority placement and advanced analytics.'
    },
    {
      question: 'Is there a free trial for paid plans?',
      answer: 'Yes, we offer a 14-day free trial for all paid plans. No credit card required to start your trial.'
    },
    {
      question: 'How does the Regional Promo Pack work?',
      answer: 'The Regional Promo Pack is a custom solution for large-scale promotions. Contact our sales team for pricing and campaign details.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept UPI, credit/debit cards, net banking, and international payment methods including PayPal.'
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. You&apos;ll continue to have access to paid features until the end of your billing period.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-konkani-coral-500 to-konkani-gold-500 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your Perfect Plan
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Start free and scale as you grow. Find the perfect plan for your Konkani cultural events and artist profile.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className={`text-lg ${!isAnnual ? 'text-white' : 'text-white/70'}`}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isAnnual ? 'bg-white' : 'bg-white/30'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-konkani-coral-500 transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-lg ${isAnnual ? 'text-white' : 'text-white/70'}`}>Annual</span>
            {isAnnual && (
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                Save 20%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${
                tier.popular ? 'ring-2 ring-konkani-coral-500 scale-105' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 left-0 right-0 bg-konkani-coral-500 text-white text-center py-2 text-sm font-semibold">
                  Most Popular
                </div>
              )}
              
              <div className="p-8">
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 ${tier.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <tier.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                  <p className="text-gray-600 mb-4">{tier.description}</p>
                  
                  <div className="mb-6">
                    {tier.price === 0 ? (
                      <span className="text-4xl font-bold text-gray-900">Free</span>
                    ) : (
                      <div>
                        <span className="text-4xl font-bold text-gray-900">
                          ₹{isAnnual ? Math.round(tier.price * 12 * 0.8) : tier.price}
                        </span>
                        <span className="text-gray-600">
                          /{isAnnual ? 'year' : tier.period}
                        </span>
                        {isAnnual && tier.price > 0 && (
                          <div className="text-sm text-green-600 font-medium">
                            Save ₹{Math.round(tier.price * 12 * 0.2)}/year
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                    tier.buttonVariant === 'primary'
                      ? 'bg-konkani-coral-500 text-white hover:bg-konkani-coral-600'
                      : tier.buttonVariant === 'secondary'
                      ? 'bg-purple-500 text-white hover:bg-purple-600'
                      : 'border-2 border-konkani-coral-500 text-konkani-coral-600 hover:bg-konkani-coral-50'
                  }`}
                >
                  {tier.buttonText}
                </button>
              </div>

              <div className="px-8 pb-8">
                <h4 className="font-semibold text-gray-900 mb-4">What&apos;s included:</h4>
                <ul className="space-y-3">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Comparison Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Compare All Features
          </h2>
          <p className="text-xl text-gray-600">
            See exactly what&apos;s included in each plan
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Features</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Free</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Basic</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Premium</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Regional</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {features.map((category, categoryIndex) => (
                  <React.Fragment key={categoryIndex}>
                    <tr className="bg-gray-50">
                      <td colSpan={5} className="px-6 py-3 text-sm font-semibold text-gray-900">
                        {category.category}
                      </td>
                    </tr>
                    {category.items.map((item, itemIndex) => (
                      <tr key={itemIndex} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-900">{item.name}</td>
                        <td className="px-6 py-4 text-center">
                          {item.free ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-400 mx-auto" />
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {item.basic ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-400 mx-auto" />
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {item.premium ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-400 mx-auto" />
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {item.regional ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-400 mx-auto" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Secure Payment Methods
            </h2>
            <p className="text-xl text-gray-600">
              We accept all major payment methods for your convenience
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8">
            {paymentMethods.map((method, index) => (
              <div key={index} className="flex items-center space-x-2 bg-gray-50 px-6 py-3 rounded-lg">
                <span className="text-2xl">{method.icon}</span>
                <span className="font-medium text-gray-700">{method.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our pricing
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-konkani-coral-500 to-konkani-gold-500 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of Konkani artists and event organizers on our platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <button className="bg-white text-konkani-coral-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Start Free Trial
              </button>
            </Link>
            <Link href="/contact">
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Contact Sales
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}