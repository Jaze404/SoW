'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Music, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Trash2, 
  Edit,
  BarChart3,
  UserCheck,
  Clock
} from 'lucide-react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Mock data
  const stats = {
    totalUsers: 1247,
    totalArtists: 89,
    totalEvents: 156,
    pendingVerifications: 23
  };

  const users = [
    { id: 'user1', email: 'user1@example.com', firstName: 'John', lastName: 'Doe', role: 'user', isVerified: true, createdAt: '2024-01-01T10:00:00Z' },
    { id: 'artist1', email: 'artist1@example.com', firstName: 'Priya', lastName: 'Naik', role: 'artist', isVerified: false, createdAt: '2024-01-05T10:00:00Z' },
    { id: 'organizer1', email: 'organizer1@example.com', firstName: 'Rajesh', lastName: 'Kumar', role: 'organizer', isVerified: true, createdAt: '2024-01-10T10:00:00Z' },
    { id: 'admin1', email: 'admin1@example.com', firstName: 'Admin', lastName: 'User', role: 'admin', isVerified: true, createdAt: '2024-01-01T10:00:00Z' },
  ];

  const artists = [
    { id: 1, name: 'Priya Naik', specialty: 'Classical Vocalist', isVerified: false, createdAt: '2024-01-05T10:00:00Z' },
    { id: 2, name: 'Rajesh Korgaonkar', specialty: 'Tabla Master', isVerified: true, createdAt: '2024-01-10T10:00:00Z' },
  ];

  const events = [
    { id: 1, title: 'Konkani Cultural Festival', date: '2024-03-15', isVerified: true, status: 'upcoming' },
    { id: 2, title: 'Traditional Music Concert', date: '2024-03-22', isVerified: false, status: 'upcoming' },
  ];

  const handleVerify = (type: string, id: string | number) => {
    console.log(`Verifying ${type} ${id}`);
    alert(`${type} ${id} verified successfully! (This is a demo)`);
  };

  const handleDelete = (type: string, id: string | number) => {
    console.log(`Deleting ${type} ${id}`);
    alert(`${type} ${id} deleted successfully! (This is a demo)`);
  };

  const [pendingEvents, setPendingEvents] = useState([
    { 
      id: 3, 
      title: 'New Cultural Event', 
      date: '2024-04-01', 
      organizerName: 'John Doe',
      organizerEmail: 'john@example.com',
      isVerified: false, 
      status: 'pending',
      submissionStatus: 'pending',
      createdAt: '2024-01-15T10:00:00Z'
    },
  ]);
  const [rejectionReason, setRejectionReason] = useState<Record<number, string>>({});
  const [showRejectModal, setShowRejectModal] = useState<number | null>(null);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'approval', label: 'Approval Queue', icon: Clock },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'artists', label: 'Artists', icon: Music },
    { id: 'events', label: 'Events', icon: Calendar },
  ];

  const handleApprove = async (eventId: number) => {
    try {
      // TODO: Call API
      alert(`Event ${eventId} approved successfully! (Demo mode)`);
      setPendingEvents(prev => prev.filter(e => e.id !== eventId));
    } catch (error) {
      console.error('Approve error:', error);
      alert('Failed to approve event');
    }
  };

  const handleReject = async (eventId: number) => {
    if (!rejectionReason[eventId] || rejectionReason[eventId].trim().length < 10) {
      alert('Please provide a rejection reason (min 10 characters)');
      return;
    }

    try {
      // TODO: Call API
      alert(`Event ${eventId} rejected. Reason: ${rejectionReason[eventId]}`);
      setPendingEvents(prev => prev.filter(e => e.id !== eventId));
      setShowRejectModal(null);
      setRejectionReason(prev => {
        const newReason = { ...prev };
        delete newReason[eventId];
        return newReason;
      });
    } catch (error) {
      console.error('Reject error:', error);
      alert('Failed to reject event');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-2 text-gray-600">Manage your Konkani platform</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Music className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Artists</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalArtists}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Events</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalEvents}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending Verifications</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pendingVerifications}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-konkani-coral-500 text-konkani-coral-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <tab.icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </div>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'dashboard' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <UserCheck className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">New user registered</p>
                      <p className="text-sm text-gray-500">John Doe joined the platform</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Music className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Artist profile created</p>
                      <p className="text-sm text-gray-500">Priya Naik added her profile</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">User Management</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{user.firstName} {user.lastName}</div>
                              <div className="text-sm text-gray-500">{user.email}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {user.isVerified ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : (
                              <XCircle className="h-5 w-5 text-red-500" />
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                              onClick={() => handleVerify('user', user.id)}
                              className="text-green-600 hover:text-green-900 mr-3"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDelete('user', user.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'artists' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Artist Management</h3>
                <div className="space-y-4">
                  {artists.map((artist) => (
                    <div key={artist.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">{artist.name}</h4>
                        <p className="text-sm text-gray-500">{artist.specialty}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {artist.isVerified ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500" />
                        )}
                        <button
                          onClick={() => handleVerify('artist', artist.id)}
                          className="text-green-600 hover:text-green-900"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete('artist', artist.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'approval' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">Event Approval Queue</h3>
                  <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                    {pendingEvents.length} Pending
                  </span>
                </div>
                {pendingEvents.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <p className="text-gray-600">No pending events to review</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingEvents.map((event) => (
                      <div key={event.id} className="border border-gray-200 rounded-lg p-6 bg-white">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h4>
                            <div className="space-y-1 text-sm text-gray-600">
                              <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
                              <p><strong>Organizer:</strong> {event.organizerName} ({event.organizerEmail})</p>
                              <p><strong>Submitted:</strong> {new Date(event.createdAt).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                            {event.status}
                          </span>
                        </div>
                        
                        {showRejectModal === event.id ? (
                          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Rejection Reason *
                            </label>
                            <textarea
                              value={rejectionReason[event.id] || ''}
                              onChange={(e) => setRejectionReason(prev => ({ ...prev, [event.id]: e.target.value }))}
                              rows={3}
                              className="w-full px-3 py-2 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 mb-3"
                              placeholder="Please provide a detailed reason for rejection..."
                            />
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleReject(event.id)}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                              >
                                Confirm Rejection
                              </button>
                              <button
                                onClick={() => setShowRejectModal(null)}
                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleApprove(event.id)}
                              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center space-x-2"
                            >
                              <CheckCircle className="w-4 h-4" />
                              <span>Approve</span>
                            </button>
                            <button
                              onClick={() => setShowRejectModal(event.id)}
                              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center space-x-2"
                            >
                              <XCircle className="w-4 h-4" />
                              <span>Reject</span>
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'events' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Event Management</h3>
                <div className="space-y-4">
                  {events.map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">{event.title}</h4>
                        <p className="text-sm text-gray-500">{event.date}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {event.isVerified ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500" />
                        )}
                        <button
                          onClick={() => handleVerify('event', event.id)}
                          className="text-green-600 hover:text-green-900"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete('event', event.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}