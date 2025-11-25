'use client';

import { useState } from 'react';
import { Flag, AlertCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReportButtonProps {
  eventId: string | number;
  eventTitle: string;
  variant?: 'dark' | 'light';
}

export default function ReportButton({ eventId, eventTitle, variant = 'dark' }: ReportButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const reportReasons = [
    'Fraudulent or Scam',
    'Inaccurate Information',
    'Spam or Duplicate',
    'Inappropriate Content',
    'Unauthorized Event',
    'Other'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!reason || !description.trim()) {
      alert('Please provide a reason and description');
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Call API to report event
      const response = await fetch(`/api/events/${eventId}/report`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          reason,
          description,
          reporterEmail: reporterEmail || null
        })
      });

      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setIsOpen(false);
          setSubmitted(false);
          setReason('');
          setDescription('');
          setReporterEmail('');
        }, 2000);
      } else {
        throw new Error('Failed to submit report');
      }
    } catch (error) {
      console.error('Report error:', error);
      alert('Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const baseButtonClasses = "inline-flex items-center justify-center space-x-2 p-2 rounded-full transition-colors";
  const buttonClasses =
    variant === 'dark'
      ? `${baseButtonClasses} bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm`
      : `${baseButtonClasses} bg-gray-100 text-gray-700 hover:bg-gray-200`;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={buttonClasses}
      >
        <Flag className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isSubmitting && setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <h2 className="text-xl font-bold text-neutral-900">Report Event</h2>
                    </div>
                    <button
                      onClick={() => !isSubmitting && setIsOpen(false)}
                      className="text-neutral-400 hover:text-neutral-600"
                      disabled={isSubmitting}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {submitted ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <AlertCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-neutral-900 mb-2">Report Submitted</h3>
                      <p className="text-neutral-600">
                        Thank you for your report. Our team will review it and take appropriate action.
                      </p>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm text-neutral-600 mb-6">
                        Reporting: <span className="font-semibold">{eventTitle}</span>
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-2">
                            Reason for Reporting *
                          </label>
                          <select
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                            required
                          >
                            <option value="">Select a reason</option>
                            {reportReasons.map((r) => (
                              <option key={r} value={r}>{r}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-2">
                            Description *
                          </label>
                          <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={4}
                            className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                            placeholder="Please provide details about why you're reporting this event..."
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-2">
                            Your Email (Optional)
                          </label>
                          <input
                            type="email"
                            value={reporterEmail}
                            onChange={(e) => setReporterEmail(e.target.value)}
                            className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                            placeholder="your@email.com"
                          />
                          <p className="mt-1 text-xs text-neutral-500">
                            We may contact you for additional information
                          </p>
                        </div>

                        <div className="flex space-x-3 pt-4">
                          <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            disabled={isSubmitting}
                            className="flex-1 px-4 py-2 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 disabled:opacity-50"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={isSubmitting || !reason || !description.trim()}
                            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isSubmitting ? 'Submitting...' : 'Submit Report'}
                          </button>
                        </div>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

