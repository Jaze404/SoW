'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Calendar, 
  MapPin, 
  Upload, 
  Phone, 
  User, 
  FileText, 
  AlertCircle,
  CheckCircle,
  X,
  Camera,
  FileCheck,
  Shield,
  ArrowLeft
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function SubmitEventPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [formData, setFormData] = useState({
    // Event Details
    eventName: '',
    date: '',
    time: '',
    category: '',
    description: '',
    
    // Location
    location: '',
    address: '',
    pincode: '',
    coordinates: { lat: '', lng: '' },
    
    // Organizer Info
    organizerName: '',
    organizerPhone: '',
    organizerEmail: '',
    
    // Uploads
    poster: null as File | null,
    governmentId: null as File | null,
    letterOfAuthorization: null as File | null,
    venueConfirmation: null as File | null,
    
    // Anti-Fraud
    isOfficialOrganizer: true,
    declarationAccepted: false,
    
    // OTP
    otp: '',
    email: '',
    phone: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const categories = [
    'Festival',
    'Concert',
    'Workshop',
    'Drama',
    'Dance Performance',
    'Music Event',
    'Cultural Show',
    'Other'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0];
    if (file) {
      if (field === 'poster') {
        if (!file.type.startsWith('image/')) {
          setErrors(prev => ({ ...prev, poster: 'Poster must be an image file' }));
          return;
        }
        if (file.size > 5 * 1024 * 1024) {
          setErrors(prev => ({ ...prev, poster: 'Poster size must be less than 5MB' }));
          return;
        }
        setPreviewUrl(URL.createObjectURL(file));
      }
      setFormData(prev => ({ ...prev, [field]: file }));
      if (errors[field]) {
        setErrors(prev => ({ ...prev, [field]: '' }));
      }
    }
  };

  const validateStep = (stepNum: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (stepNum === 1) {
      if (!formData.eventName.trim()) newErrors.eventName = 'Event name is required';
      if (!formData.date) newErrors.date = 'Event date is required';
      if (!formData.time) newErrors.time = 'Event time is required';
      if (!formData.category) newErrors.category = 'Category is required';
      if (!formData.description.trim() || formData.description.length < 20) {
        newErrors.description = 'Description must be at least 20 characters';
      }
      if (!formData.poster) newErrors.poster = 'Poster is required';
    }

    if (stepNum === 2) {
      if (!formData.location.trim()) newErrors.location = 'Location is required';
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.pincode.trim() || !/^\d{6}$/.test(formData.pincode)) {
        newErrors.pincode = 'Valid 6-digit pincode is required';
      }
    }

    if (stepNum === 3) {
      if (!formData.organizerName.trim()) newErrors.organizerName = 'Organizer name is required';
      if (!formData.organizerPhone.trim() || !/^[+]?[\d\s-]{10,}$/.test(formData.organizerPhone)) {
        newErrors.organizerPhone = 'Valid phone number is required';
      }
      if (!formData.organizerEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.organizerEmail)) {
        newErrors.organizerEmail = 'Valid email is required';
      }
    }

    if (stepNum === 4) {
      if (!formData.venueConfirmation) {
        newErrors.venueConfirmation = 'Venue confirmation document is required';
      }
      if (!formData.isOfficialOrganizer && !formData.letterOfAuthorization) {
        newErrors.letterOfAuthorization = 'Letter of Authorization is required for third-party promoters';
      }
      if (!formData.declarationAccepted) {
        newErrors.declarationAccepted = 'You must accept the declaration of authenticity';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendOTP = async () => {
    if (!formData.organizerEmail && !formData.organizerPhone) {
      setErrors(prev => ({ ...prev, otp: 'Please provide email or phone number first' }));
      return;
    }

    // TODO: Call API to send OTP
    setOtpSent(true);
    alert('OTP sent to your email/phone. (Demo mode)');
  };

  const handleVerifyOTP = async () => {
    if (!formData.otp || formData.otp.length !== 6) {
      setErrors(prev => ({ ...prev, otp: 'Please enter a valid 6-digit OTP' }));
      return;
    }

    // TODO: Call API to verify OTP
    setOtpVerified(true);
    alert('OTP verified successfully! (Demo mode)');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(step)) return;
    
    if (step < 4) {
      setStep(step + 1);
      return;
    }

    if (!otpVerified) {
      setErrors(prev => ({ ...prev, otp: 'Please verify your OTP first' }));
      return;
    }

    setIsSubmitting(true);

    try {
      // Create FormData for file uploads
      const submitData = new FormData();
      submitData.append('title', formData.eventName);
      submitData.append('description', formData.description);
      submitData.append('date', `${formData.date}T${formData.time}:00Z`);
      submitData.append('category', formData.category.toLowerCase());
      submitData.append('location', formData.location);
      submitData.append('address', formData.address);
      submitData.append('pincode', formData.pincode);
      submitData.append('organizerName', formData.organizerName);
      submitData.append('organizerPhone', formData.organizerPhone);
      submitData.append('organizerEmail', formData.organizerEmail);
      submitData.append('isOfficialOrganizer', formData.isOfficialOrganizer.toString());
      
      if (formData.poster) submitData.append('poster', formData.poster);
      if (formData.governmentId) submitData.append('governmentId', formData.governmentId);
      if (formData.letterOfAuthorization) submitData.append('letterOfAuthorization', formData.letterOfAuthorization);
      if (formData.venueConfirmation) submitData.append('venueConfirmation', formData.venueConfirmation);

      // TODO: Call API to submit event
      console.log('Submitting event:', submitData);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert('Event submitted successfully! It will be reviewed by our admin team before going live.');
      // Reset form
      setFormData({
        eventName: '', date: '', time: '', category: '', description: '',
        location: '', address: '', pincode: '', coordinates: { lat: '', lng: '' },
        organizerName: '', organizerPhone: '', organizerEmail: '',
        poster: null, governmentId: null, letterOfAuthorization: null, venueConfirmation: null,
        isOfficialOrganizer: true, declarationAccepted: false,
        otp: '', email: '', phone: ''
      });
      setStep(1);
      setOtpSent(false);
      setOtpVerified(false);
      
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit event. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-konkani-coral-600 hover:text-konkani-coral-700 mb-4">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Post Your Event</h1>
          <p className="text-neutral-600">Share your Konkani cultural event with the community</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((stepNum) => (
              <div key={stepNum} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= stepNum 
                      ? 'bg-konkani-coral-500 text-white' 
                      : 'bg-neutral-200 text-neutral-600'
                  }`}>
                    {step > stepNum ? <CheckCircle className="w-6 h-6" /> : stepNum}
                  </div>
                  <span className="mt-2 text-xs text-neutral-600 text-center">
                    {stepNum === 1 && 'Event Details'}
                    {stepNum === 2 && 'Location'}
                    {stepNum === 3 && 'Organizer Info'}
                    {stepNum === 4 && 'Verification'}
                  </span>
                </div>
                {stepNum < 4 && (
                  <div className={`flex-1 h-1 mx-2 ${
                    step > stepNum ? 'bg-konkani-coral-500' : 'bg-neutral-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8">
          {/* Step 1: Event Details */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">Event Details</h2>
              
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Event Name *
                </label>
                <input
                  type="text"
                  name="eventName"
                  value={formData.eventName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                    errors.eventName ? 'border-red-500' : 'border-neutral-300 focus:ring-konkani-coral-500'
                  }`}
                  placeholder="e.g., Konkani Cultural Festival 2024"
                />
                {errors.eventName && <p className="mt-1 text-sm text-red-600">{errors.eventName}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                      errors.date ? 'border-red-500' : 'border-neutral-300 focus:ring-konkani-coral-500'
                    }`}
                  />
                  {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Time *
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                      errors.time ? 'border-red-500' : 'border-neutral-300 focus:ring-konkani-coral-500'
                    }`}
                  />
                  {errors.time && <p className="mt-1 text-sm text-red-600">{errors.time}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                    errors.category ? 'border-red-500' : 'border-neutral-300 focus:ring-konkani-coral-500'
                  }`}
                >
                  <option value="">Select category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                    errors.description ? 'border-red-500' : 'border-neutral-300 focus:ring-konkani-coral-500'
                  }`}
                  placeholder="Describe your event in detail..."
                />
                {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  <Camera className="w-4 h-4 inline mr-2" />
                  Event Poster *
                </label>
                <div className="mt-2 flex items-center space-x-4">
                  <label className="flex-1 cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'poster')}
                      className="hidden"
                    />
                    <div className="border-2 border-dashed border-neutral-300 rounded-lg p-6 text-center hover:border-konkani-coral-500 transition-colors">
                      <Upload className="w-8 h-8 mx-auto text-neutral-400 mb-2" />
                      <p className="text-sm text-neutral-600">
                        {formData.poster ? formData.poster.name : 'Click to upload poster'}
                      </p>
                      <p className="text-xs text-neutral-500 mt-1">PNG, JPG up to 5MB</p>
                    </div>
                  </label>
                  {previewUrl && (
                    <div className="w-32 h-32 rounded-lg overflow-hidden border border-neutral-300">
                      <img src={previewUrl} alt="Poster preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
                {errors.poster && <p className="mt-1 text-sm text-red-600">{errors.poster}</p>}
              </div>
            </motion.div>
          )}

          {/* Step 2: Location */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">Location Details</h2>
              
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Location (City/Region) *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                    errors.location ? 'border-red-500' : 'border-neutral-300 focus:ring-konkani-coral-500'
                  }`}
                  placeholder="e.g., Mumbai, Maharashtra"
                />
                {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Full Address *
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={2}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                    errors.address ? 'border-red-500' : 'border-neutral-300 focus:ring-konkani-coral-500'
                  }`}
                  placeholder="Enter complete venue address"
                />
                {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Pincode *
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  maxLength={6}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                    errors.pincode ? 'border-red-500' : 'border-neutral-300 focus:ring-konkani-coral-500'
                  }`}
                  placeholder="6-digit pincode"
                />
                {errors.pincode && <p className="mt-1 text-sm text-red-600">{errors.pincode}</p>}
              </div>
            </motion.div>
          )}

          {/* Step 3: Organizer Info */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">Organizer Information</h2>
              
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Organizer Name *
                </label>
                <input
                  type="text"
                  name="organizerName"
                  value={formData.organizerName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                    errors.organizerName ? 'border-red-500' : 'border-neutral-300 focus:ring-konkani-coral-500'
                  }`}
                  placeholder="Full name or organization name"
                />
                {errors.organizerName && <p className="mt-1 text-sm text-red-600">{errors.organizerName}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="organizerPhone"
                    value={formData.organizerPhone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                      errors.organizerPhone ? 'border-red-500' : 'border-neutral-300 focus:ring-konkani-coral-500'
                    }`}
                    placeholder="+91 98765 43210"
                  />
                  {errors.organizerPhone && <p className="mt-1 text-sm text-red-600">{errors.organizerPhone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="organizerEmail"
                    value={formData.organizerEmail}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                      errors.organizerEmail ? 'border-red-500' : 'border-neutral-300 focus:ring-konkani-coral-500'
                    }`}
                    placeholder="organizer@example.com"
                  />
                  {errors.organizerEmail && <p className="mt-1 text-sm text-red-600">{errors.organizerEmail}</p>}
                </div>
              </div>

              {/* OTP Verification */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center mb-3">
                  <Shield className="w-5 h-5 text-blue-600 mr-2" />
                  <h3 className="font-semibold text-blue-900">Identity Verification</h3>
                </div>
                {!otpSent ? (
                  <button
                    type="button"
                    onClick={handleSendOTP}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Send OTP to Email/Phone
                  </button>
                ) : !otpVerified ? (
                  <div>
                    <input
                      type="text"
                      name="otp"
                      value={formData.otp}
                      onChange={handleChange}
                      maxLength={6}
                      placeholder="Enter 6-digit OTP"
                      className="w-full px-4 py-2 border border-blue-300 rounded-lg mb-2"
                    />
                    {errors.otp && <p className="text-sm text-red-600 mb-2">{errors.otp}</p>}
                    <button
                      type="button"
                      onClick={handleVerifyOTP}
                      className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Verify OTP
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center text-green-700">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <span>OTP Verified Successfully</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 4: Verification & Documents */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">Verification & Documents</h2>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-yellow-900 mb-1">Anti-Fraud Measures</h3>
                    <p className="text-sm text-yellow-800">
                      To prevent fraudulent listings, please provide the required documents for verification.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Are you the official organizer? *
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="isOfficialOrganizer"
                      checked={formData.isOfficialOrganizer}
                      onChange={() => setFormData(prev => ({ ...prev, isOfficialOrganizer: true }))}
                      className="mr-2"
                    />
                    Yes, I am the official organizer
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="isOfficialOrganizer"
                      checked={!formData.isOfficialOrganizer}
                      onChange={() => setFormData(prev => ({ ...prev, isOfficialOrganizer: false }))}
                      className="mr-2"
                    />
                    No, I&apos;m a third-party promoter
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  <FileCheck className="w-4 h-4 inline mr-2" />
                  Venue Confirmation Document *
                </label>
                <p className="text-sm text-neutral-600 mb-2">
                  Upload venue booking confirmation, receipt, or permission letter
                </p>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileChange(e, 'venueConfirmation')}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                />
                {formData.venueConfirmation && (
                  <p className="mt-2 text-sm text-green-600">
                    ✓ {formData.venueConfirmation.name}
                  </p>
                )}
                {errors.venueConfirmation && <p className="mt-1 text-sm text-red-600">{errors.venueConfirmation}</p>}
              </div>

              {!formData.isOfficialOrganizer && (
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <FileText className="w-4 h-4 inline mr-2" />
                    Letter of Authorization (LoA) *
                  </label>
                  <p className="text-sm text-neutral-600 mb-2">
                    Upload authorization letter from the official organizer
                  </p>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(e, 'letterOfAuthorization')}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                  />
                  {errors.letterOfAuthorization && <p className="mt-1 text-sm text-red-600">{errors.letterOfAuthorization}</p>}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  <FileCheck className="w-4 h-4 inline mr-2" />
                  Government ID (Optional)
                </label>
                <p className="text-sm text-neutral-600 mb-2">
                  Required for high-value or repeated listings
                </p>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileChange(e, 'governmentId')}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-konkani-coral-500"
                />
              </div>

              <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-4">
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    name="declarationAccepted"
                    checked={formData.declarationAccepted}
                    onChange={(e) => setFormData(prev => ({ ...prev, declarationAccepted: e.target.checked }))}
                    className="mt-1 mr-3"
                  />
                  <span className="text-sm text-neutral-700">
                    I declare that all information provided is accurate and I accept full responsibility for the listing&apos;s accuracy. 
                    I understand that false information may result in the listing being removed and potential legal action. *
                  </span>
                </label>
                {errors.declarationAccepted && (
                  <p className="mt-2 text-sm text-red-600">{errors.declarationAccepted}</p>
                )}
              </div>
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex justify-between">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                Previous
              </button>
            )}
            <div className="ml-auto">
              <button
                type="submit"
                disabled={isSubmitting || (step === 4 && !otpVerified)}
                className="px-6 py-3 bg-konkani-coral-500 text-white rounded-lg hover:bg-konkani-coral-600 disabled:bg-neutral-300 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? 'Submitting...' : step === 4 ? 'Submit Event' : 'Next'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

