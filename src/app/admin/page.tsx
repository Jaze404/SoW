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
  BarChart3,
  Clock,
  Search,
  Settings,
  HelpCircle,
  TrendingUp,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Mock data
  const stats = {
    totalUsers: 1247,
    totalArtists: 89,
    totalEvents: 156,
    pendingVerifications: 23,
    userChange: { value: 1340, percent: 13.2 },
    artistChange: { value: 12, percent: 2.1 },
    eventChange: { value: 8, percent: 1.2 }
  };

  const users = [
    { id: 'user1', email: 'user1@example.com', firstName: 'John', lastName: 'Doe', role: 'user', isVerified: true, createdAt: '2024-01-01T10:00:00Z', dailyChange: 213.8, balance: 13954.04, apy: 8.56, state: 'Active', startDate: '05.10.2023' },
    { id: 'artist1', email: 'artist1@example.com', firstName: 'Priya', lastName: 'Naik', role: 'artist', isVerified: false, createdAt: '2024-01-05T10:00:00Z', dailyChange: 45.1, balance: 3954.04, apy: 5.44, state: 'Pending', startDate: '12.03.2023' },
    { id: 'organizer1', email: 'organizer1@example.com', firstName: 'Rajesh', lastName: 'Kumar', role: 'organizer', isVerified: true, createdAt: '2024-01-10T10:00:00Z', dailyChange: 13.5, balance: 3954.04, apy: 4.12, state: 'Active', startDate: '21.01.2023' },
  ];

  const artists = [
    { id: 1, name: 'Priya Naik', specialty: 'Classical Vocalist', isVerified: false, createdAt: '2024-01-05T10:00:00Z', dailyChange: 213.8, balance: 13954.04, apy: 8.56, state: 'Pending', startDate: '05.10.2023' },
    { id: 2, name: 'Rajesh Korgaonkar', specialty: 'Tabla Master', isVerified: true, createdAt: '2024-01-10T10:00:00Z', dailyChange: 45.1, balance: 3954.04, apy: 5.44, state: 'Active', startDate: '12.03.2023' },
  ];

  const events = [
    { id: 1, title: 'Konkani Cultural Festival', date: '2024-03-15', isVerified: true, status: 'upcoming', dailyChange: 213.8, balance: 13954.04, apy: 8.56, state: 'Fixed', startDate: '05.10.2023' },
    { id: 2, title: 'Traditional Music Concert', date: '2024-03-22', isVerified: false, status: 'upcoming', dailyChange: 45.1, balance: 3954.04, apy: 5.44, state: 'Flexible', startDate: '12.03.2023' },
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

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'statistics', label: 'Statistics & Income', icon: TrendingUp },
    { id: 'approval', label: 'Approval Queue', icon: Clock },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'artists', label: 'Artists', icon: Music },
    { id: 'events', label: 'Events', icon: Calendar },
  ];

  const handleApprove = async (eventId: number) => {
    try {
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

  // Generate mock chart data
  const generateChartData = () => {
    const points = 30;
    const data = [];
    for (let i = 0; i < points; i++) {
      data.push(Math.random() * 100 + 50);
    }
    return data;
  };

  const chartData = generateChartData();
  const maxValue = Math.max(...chartData);
  const minValue = Math.min(...chartData);
  const range = maxValue - minValue;

  // Generate SVG path for the chart
  const getChartPath = () => {
    const width = 800;
    const height = 200;
    const stepX = width / (chartData.length - 1);
    
    let path = `M 0 ${height - ((chartData[0] - minValue) / range) * height}`;
    chartData.forEach((value, index) => {
      if (index > 0) {
        const x = index * stepX;
        const y = height - ((value - minValue) / range) * height;
        path += ` L ${x} ${y}`;
      }
    });
    return path;
  };

  const getLiquidityDots = (level: number) => {
    const totalDots = 6;
    const filledDots = Math.round((level / 100) * totalDots);
    return Array.from({ length: totalDots }, (_, i) => i < filledDots);
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-pink-50 via-orange-50 to-orange-100 dark:from-black dark:via-gray-900 dark:to-black transition-colors duration-300">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white/80 dark:bg-gray-900/90 backdrop-blur-sm border-r border-gray-300 dark:border-red-900/30 transition-all duration-300 flex flex-col shadow-lg`}>
        {/* Logo */}
        <div className="p-6 border-b border-gray-300 dark:border-red-900/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-500 dark:from-red-600 dark:to-red-800 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg">K</span>
              </div>
              {sidebarOpen && (
                <h1 className="text-xl font-bold text-gray-900 dark:text-red-400">Konkani Platform</h1>
              )}
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-600 dark:text-red-400 hover:text-gray-900 dark:hover:text-red-300"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Search */}
        {sidebarOpen && (
          <div className="p-4 border-b border-gray-300 dark:border-red-900/30">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 dark:text-red-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-white/60 dark:bg-gray-800/60 border border-gray-300 dark:border-red-900/30 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-red-400/50 focus:outline-none focus:border-orange-500 dark:focus:border-red-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-red-900"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id
                  ? 'bg-gradient-to-r from-orange-500/20 to-pink-500/20 dark:from-red-600/30 dark:to-red-800/30 text-orange-600 dark:text-red-400 border border-orange-300 dark:border-red-700 shadow-sm'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-red-400'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Bottom Navigation */}
        <div className="p-4 border-t border-gray-300 dark:border-red-900/30 space-y-2">
          <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-red-400 transition-colors">
            <HelpCircle className="w-5 h-5" />
            {sidebarOpen && <span className="text-sm font-medium">Support</span>}
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-red-400 transition-colors">
            <Settings className="w-5 h-5" />
            {sidebarOpen && <span className="text-sm font-medium">Settings</span>}
          </button>
          {sidebarOpen && (
            <div className="pt-2">
              <ThemeToggle />
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white/90 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-300 dark:border-red-900/30 px-6 py-4 flex items-center justify-between shadow-sm">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-red-400">
              {activeTab === 'dashboard' ? 'Overview' : 
               activeTab === 'statistics' ? 'Statistics & Income' :
               activeTab === 'approval' ? 'Approval Queue' :
               activeTab === 'users' ? 'Users' :
               activeTab === 'artists' ? 'Artists' :
               activeTab === 'events' ? 'Events' : 'Dashboard'}
            </h2>
            <p className="text-sm text-gray-600 dark:text-red-300/70 mt-1">
              {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} - {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <select className="bg-white/90 dark:bg-gray-800/90 border border-gray-300 dark:border-red-900/30 rounded-lg px-4 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:border-orange-500 dark:focus:border-red-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-red-900">
              <option>Konkani Network</option>
            </select>
        </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'dashboard' && (
            <>
        {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
                  className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300 dark:border-red-900/30 rounded-xl p-6 shadow-md"
          >
                  <p className="text-sm text-gray-600 dark:text-red-300/70 mb-2">Your Balance</p>
                  <div className="flex items-baseline space-x-2 mb-2">
                    <p className="text-3xl font-bold text-gray-900 dark:text-red-400">${stats.totalUsers.toLocaleString()}</p>
              </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-green-600 dark:text-green-400 text-sm font-medium">+${stats.userChange.value.toLocaleString()}</span>
                    <span className="text-red-600 dark:text-red-400 text-sm font-medium">-{stats.userChange.percent}%</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
                  className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300 dark:border-red-900/30 rounded-xl p-6 shadow-md"
          >
                  <p className="text-sm text-gray-600 dark:text-red-300/70 mb-2">Your Deposits</p>
                  <div className="flex items-baseline space-x-2 mb-2">
                    <p className="text-3xl font-bold text-gray-900 dark:text-red-400">${stats.totalArtists.toLocaleString()}</p>
              </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-green-600 dark:text-green-400 text-sm font-medium">+${stats.artistChange.value.toLocaleString()}</span>
                    <span className="text-green-600 dark:text-green-400 text-sm font-medium">+{stats.artistChange.percent}%</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
                  className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300 dark:border-red-900/30 rounded-xl p-6 shadow-md"
          >
                  <p className="text-sm text-gray-600 dark:text-red-300/70 mb-2">Accrued Yield</p>
                  <div className="flex items-baseline space-x-2 mb-2">
                    <p className="text-3xl font-bold text-gray-900 dark:text-red-400">${stats.totalEvents.toLocaleString()}</p>
              </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-green-600 dark:text-green-400 text-sm font-medium">+${stats.eventChange.value.toLocaleString()}</span>
                    <span className="text-green-600 dark:text-green-400 text-sm font-medium">+{stats.eventChange.percent}%</span>
            </div>
          </motion.div>
        </div>

              {/* General Statistics */}
              <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300 dark:border-red-900/30 rounded-xl p-6 mb-8 shadow-md">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-red-400">General Statistics</h3>
                  <div className="flex items-center space-x-2">
                    {['Today', 'Last week', 'Last month', 'Last 6 month', 'Year'].map((period) => (
                      <button
                        key={period}
                        className="px-3 py-1 text-sm text-gray-600 dark:text-red-300/70 hover:text-gray-900 dark:hover:text-red-400 rounded-lg hover:bg-white/60 dark:hover:bg-gray-800/60 transition-colors"
                      >
                        {period}
                </button>
              ))}
                  </div>
                </div>
                <div className="h-64">
                  <svg width="100%" height="100%" viewBox="0 0 800 200" className="overflow-visible">
                    <defs>
                      <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f97316" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d={`${getChartPath()} L 800 200 L 0 200 Z`}
                      fill="url(#chartGradient)"
                    />
                    <path
                      d={getChartPath()}
                      fill="none"
                      stroke="#f97316"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300 dark:border-red-900/30 rounded-xl overflow-hidden shadow-md">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-300 dark:border-red-900/30">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Vault</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Daily</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider cursor-pointer hover:text-gray-900 dark:hover:text-red-400">
                          Balance <ChevronDown className="inline w-3 h-3 ml-1" />
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider cursor-pointer hover:text-gray-900 dark:hover:text-red-400">
                          APY <ChevronDown className="inline w-3 h-3 ml-1" />
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">State</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Start date</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Liquidity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-red-900/20 bg-white dark:bg-gray-900/50">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-gray-300 dark:bg-red-900/50 rounded-full"></div>
                            <div>
                                <div className="text-sm font-medium text-gray-900 dark:text-red-400">{user.firstName} {user.lastName}</div>
                                <div className="text-xs text-gray-600 dark:text-red-300/70">${user.balance.toLocaleString()}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-green-600 dark:text-green-400 text-sm font-medium">+${user.dailyChange.toFixed(1)}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-gray-900 dark:text-red-400 text-sm">${user.balance.toLocaleString()}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-gray-900 dark:text-red-400 text-sm">{user.apy}%</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              user.state === 'Active' || user.isVerified
                                ? 'bg-orange-100 dark:bg-red-900/30 text-orange-700 dark:text-red-400 border border-orange-300 dark:border-red-700'
                                : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-300 dark:border-green-700'
                            }`}>
                              {user.state}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-red-300/70">
                            {user.startDate}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-1">
                              {getLiquidityDots(50).map((filled, i) => (
                                <div
                                  key={i}
                                  className={`w-2 h-2 rounded-full ${filled ? 'bg-orange-500 dark:bg-red-500' : 'bg-gray-300 dark:bg-red-900/50'}`}
                                />
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'users' && (
            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300 dark:border-red-900/30 rounded-xl overflow-hidden shadow-md">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-300 dark:border-red-900/30">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">User</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Role</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-red-900/20 bg-white dark:bg-gray-900/50">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-red-400">{user.firstName} {user.lastName}</div>
                            <div className="text-sm text-gray-600 dark:text-red-300/70">{user.email}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-300 dark:border-blue-700">
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {user.isVerified ? (
                            <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                            ) : (
                            <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleVerify('user', user.id)}
                              className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDelete('user', user.id)}
                              className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'artists' && (
            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300 dark:border-red-900/30 rounded-xl overflow-hidden shadow-md">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-300 dark:border-red-900/30">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Artist</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Specialty</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-red-900/20 bg-white dark:bg-gray-900/50">
                  {artists.map((artist) => (
                      <tr key={artist.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900 dark:text-red-400">{artist.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-600 dark:text-red-300/70">{artist.specialty}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                        {artist.isVerified ? (
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-300 dark:border-green-700">
                              Verified
                            </span>
                        ) : (
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 dark:bg-red-900/30 text-orange-700 dark:text-red-400 border border-orange-300 dark:border-red-700">
                              Pending
                            </span>
                        )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleVerify('artist', artist.id)}
                              className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete('artist', artist.id)}
                              className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                        </td>
                      </tr>
                  ))}
                  </tbody>
                </table>
                </div>
              </div>
            )}

            {activeTab === 'approval' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-red-400">Event Approval Queue</h3>
                <span className="px-3 py-1 bg-orange-100 dark:bg-red-900/30 text-orange-700 dark:text-red-400 border border-orange-300 dark:border-red-700 rounded-full text-sm font-medium">
                    {pendingEvents.length} Pending
                  </span>
                </div>
                {pendingEvents.length === 0 ? (
                <div className="text-center py-12 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300 dark:border-red-900/30 rounded-xl shadow-md">
                  <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-red-300/70">No pending events to review</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingEvents.map((event) => (
                    <div key={event.id} className="border border-gray-300 dark:border-red-900/30 rounded-xl p-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-md">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                          <h4 className="text-lg font-semibold text-gray-900 dark:text-red-400 mb-2">{event.title}</h4>
                          <div className="space-y-1 text-sm text-gray-600 dark:text-red-300/70">
                            <p><strong className="text-gray-900 dark:text-red-400">Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
                            <p><strong className="text-gray-900 dark:text-red-400">Organizer:</strong> {event.organizerName} ({event.organizerEmail})</p>
                            <p><strong className="text-gray-900 dark:text-red-400">Submitted:</strong> {new Date(event.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-orange-100 dark:bg-red-900/30 text-orange-700 dark:text-red-400 border border-orange-300 dark:border-red-700 rounded-full text-xs font-medium">
                            {event.status}
                          </span>
                        </div>
                        
                        {showRejectModal === event.id ? (
                        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-700 rounded-lg">
                          <label className="block text-sm font-medium text-gray-900 dark:text-red-400 mb-2">
                              Rejection Reason *
                            </label>
                            <textarea
                              value={rejectionReason[event.id] || ''}
                              onChange={(e) => setRejectionReason(prev => ({ ...prev, [event.id]: e.target.value }))}
                              rows={3}
                            className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-red-300 dark:border-red-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 mb-3 text-gray-900 dark:text-gray-100"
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
                              className="px-4 py-2 border border-gray-300 dark:border-red-900/30 text-gray-700 dark:text-red-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50"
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
            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300 dark:border-red-900/30 rounded-xl overflow-hidden shadow-md">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-300 dark:border-red-900/30">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Event</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 dark:text-red-300/70 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-red-900/20 bg-white dark:bg-gray-900/50">
                  {events.map((event) => (
                      <tr key={event.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900 dark:text-red-400">{event.title}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-600 dark:text-red-300/70">{event.date}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                        {event.isVerified ? (
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-300 dark:border-green-700">
                              Verified
                            </span>
                        ) : (
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 dark:bg-red-900/30 text-orange-700 dark:text-red-400 border border-orange-300 dark:border-red-700">
                              Pending
                            </span>
                        )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleVerify('event', event.id)}
                              className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete('event', event.id)}
                              className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                    </div>
            </div>
          )}

          {activeTab === 'statistics' && (
            <div className="space-y-6">
              <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300 dark:border-red-900/30 rounded-xl p-6 shadow-md">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-red-400 mb-4">Statistics & Income</h3>
                <p className="text-gray-600 dark:text-red-300/70">Detailed statistics and income analytics coming soon...</p>
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
