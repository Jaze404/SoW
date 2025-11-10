'use client';

import { motion } from 'framer-motion';
import { 
  Shield, 
  FileText, 
  Users, 
  Lock,
  Eye,
  AlertCircle,
  CheckCircle,
  Info
} from 'lucide-react';
import Link from 'next/link';

export default function TermsPage() {
  const sections = [
    {
      title: 'Acceptance of Terms',
      icon: CheckCircle,
      content: 'By accessing and using the Konkani Platform, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.'
    },
    {
      title: 'Use License',
      icon: FileText,
      content: 'Permission is granted to temporarily download one copy of the materials on Konkani Platform for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not modify or copy the materials.'
    },
    {
      title: 'User Accounts',
      icon: Users,
      content: 'You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account or password.'
    },
    {
      title: 'Privacy Policy',
      icon: Lock,
      content: 'Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information when you use our service. By using our service, you agree to the collection and use of information in accordance with this policy.'
    },
    {
      title: 'Content Guidelines',
      icon: Eye,
      content: 'Users are responsible for the content they post. Content must be respectful, culturally appropriate, and comply with all applicable laws. We reserve the right to remove content that violates these guidelines.'
    },
    {
      title: 'Prohibited Uses',
      icon: AlertCircle,
      content: 'You may not use our service for any unlawful purpose or to solicit others to perform unlawful acts. You may not violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances.'
    }
  ];

  const keyPoints = [
    'All users must be 18 years or older to create an account',
    'Artists must provide authentic credentials and portfolio',
    'Event organizers are responsible for accurate event information',
    'Payment processing is handled securely through third-party providers',
    'We reserve the right to suspend accounts that violate our terms',
    'Users can delete their accounts at any time',
    'We may update these terms with 30 days notice',
    'Disputes will be resolved through binding arbitration'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-orange-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
            Terms &
            <span className="block bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Conditions
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Please read these terms and conditions carefully before using our platform. By using our service, you agree to be bound by these terms.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: January 15, 2024
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Info className="w-8 h-8 text-blue-500" />
            <h2 className="text-2xl font-bold text-gray-900">Introduction</h2>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Welcome to the Konkani Platform. These terms and conditions outline the rules and regulations for the use of our website and services. The Konkani Platform is operated by Konkani Cultural Foundation, a registered non-profit organization dedicated to preserving and promoting Konkani culture.
          </p>
        </motion.div>

        {/* Main Sections */}
        <div className="space-y-8 mb-16">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <section.icon className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{section.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{section.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Points to Remember</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {keyPoints.map((point, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{point}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Payment Terms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment and Fees</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">Commission Structure</h3>
              <p className="text-gray-700">
                We charge a 5% commission on successful bookings between artists and event organizers. This fee is only applied when a booking is confirmed and payment is processed.
              </p>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">Refund Policy</h3>
              <p className="text-gray-700">
                Refunds are processed within 5-7 business days for cancelled events. Service fees are non-refundable, but booking amounts are fully refundable.
              </p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">Payment Security</h3>
              <p className="text-gray-700">
                All payments are processed through secure, encrypted channels. We never store your payment information on our servers.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Intellectual Property */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Intellectual Property Rights</h2>
          <div className="space-y-4">
            <p className="text-gray-700">
              The service and its original content, features, and functionality are and will remain the exclusive property of Konkani Cultural Foundation and its licensors. The service is protected by copyright, trademark, and other laws.
            </p>
            <p className="text-gray-700">
              Users retain ownership of their content but grant us a license to use, display, and distribute their content on our platform for the purpose of providing our services.
            </p>
            <p className="text-gray-700">
              Any unauthorized use of our trademarks, logos, or other intellectual property is strictly prohibited.
            </p>
          </div>
        </motion.div>

        {/* Limitation of Liability */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Limitation of Liability</h2>
          <div className="space-y-4">
            <p className="text-gray-700">
              In no event shall Konkani Cultural Foundation, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the service.
            </p>
            <p className="text-gray-700">
              We act as a platform connecting artists and event organizers. We are not responsible for the quality of services provided by artists or the accuracy of event information provided by organizers.
            </p>
          </div>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl p-8 text-white text-center"
        >
          <h2 className="text-2xl font-bold mb-4">Questions About These Terms?</h2>
          <p className="text-lg mb-6 opacity-90">
            If you have any questions about these Terms and Conditions, please contact us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-orange-600 rounded-xl hover:bg-orange-50 transition-all duration-300 font-semibold"
            >
              Contact Us
            </Link>
            <Link
              href="/privacy"
              className="px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-xl hover:bg-white/30 transition-all duration-300 font-semibold"
            >
              Privacy Policy
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

