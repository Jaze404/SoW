const express = require('express');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// In-memory storage for demo (replace with database in production)
const users = [];
const artists = [];
const events = [];

// Apply admin authentication to all routes
router.use(authenticateToken);
router.use(requireRole(['admin']));

// Get admin dashboard stats
router.get('/stats', (req, res) => {
  try {
    const stats = {
      totalUsers: users.length,
      totalArtists: artists.length,
      totalEvents: events.length,
      verifiedArtists: artists.filter(a => a.isVerified).length,
      verifiedEvents: events.filter(e => e.isVerified).length,
      pendingVerifications: users.filter(u => !u.isVerified).length + 
                           artists.filter(a => !a.isVerified).length + 
                           events.filter(e => !e.isVerified).length,
      recentUsers: users.slice(-5),
      recentEvents: events.slice(-5),
      monthlyStats: {
        newUsers: users.filter(u => {
          const userDate = new Date(u.createdAt);
          const monthAgo = new Date();
          monthAgo.setMonth(monthAgo.getMonth() - 1);
          return userDate > monthAgo;
        }).length,
        newEvents: events.filter(e => {
          const eventDate = new Date(e.createdAt);
          const monthAgo = new Date();
          monthAgo.setMonth(monthAgo.getMonth() - 1);
          return eventDate > monthAgo;
        }).length
      }
    };

    res.json(stats);
  } catch (error) {
    console.error('Get admin stats error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get all users with admin details
router.get('/users', (req, res) => {
  try {
    const { page = 1, limit = 10, role, verified, search } = req.query;
    
    let filteredUsers = [...users];
    
    // Filter by role
    if (role) {
      filteredUsers = filteredUsers.filter(user => user.role === role);
    }
    
    // Filter by verification status
    if (verified !== undefined) {
      const isVerified = verified === 'true';
      filteredUsers = filteredUsers.filter(user => user.isVerified === isVerified);
    }
    
    // Search functionality
    if (search) {
      const searchLower = search.toLowerCase();
      filteredUsers = filteredUsers.filter(user => 
        user.firstName.toLowerCase().includes(searchLower) ||
        user.lastName.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower)
      );
    }
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
    
    res.json({
      users: paginatedUsers,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(filteredUsers.length / limit),
        totalUsers: filteredUsers.length,
        hasNext: endIndex < filteredUsers.length,
        hasPrev: startIndex > 0
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get all artists with admin details
router.get('/artists', (req, res) => {
  try {
    const { page = 1, limit = 10, verified, search } = req.query;
    
    let filteredArtists = [...artists];
    
    // Filter by verification status
    if (verified !== undefined) {
      const isVerified = verified === 'true';
      filteredArtists = filteredArtists.filter(artist => artist.isVerified === isVerified);
    }
    
    // Search functionality
    if (search) {
      const searchLower = search.toLowerCase();
      filteredArtists = filteredArtists.filter(artist => 
        artist.name.toLowerCase().includes(searchLower) ||
        artist.specialty.toLowerCase().includes(searchLower) ||
        artist.location.toLowerCase().includes(searchLower)
      );
    }
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedArtists = filteredArtists.slice(startIndex, endIndex);
    
    res.json({
      artists: paginatedArtists,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(filteredArtists.length / limit),
        totalArtists: filteredArtists.length,
        hasNext: endIndex < filteredArtists.length,
        hasPrev: startIndex > 0
      }
    });
  } catch (error) {
    console.error('Get artists error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get all events with admin details
router.get('/events', (req, res) => {
  try {
    const { page = 1, limit = 10, status, verified, search } = req.query;
    
    let filteredEvents = [...events];
    
    // Filter by status
    if (status) {
      filteredEvents = filteredEvents.filter(event => event.status === status);
    }
    
    // Filter by verification status
    if (verified !== undefined) {
      const isVerified = verified === 'true';
      filteredEvents = filteredEvents.filter(event => event.isVerified === isVerified);
    }
    
    // Search functionality
    if (search) {
      const searchLower = search.toLowerCase();
      filteredEvents = filteredEvents.filter(event => 
        event.title.toLowerCase().includes(searchLower) ||
        event.location.toLowerCase().includes(searchLower)
      );
    }
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedEvents = filteredEvents.slice(startIndex, endIndex);
    
    res.json({
      events: paginatedEvents,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(filteredEvents.length / limit),
        totalEvents: filteredEvents.length,
        hasNext: endIndex < filteredEvents.length,
        hasPrev: startIndex > 0
      }
    });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get pending events for approval queue
router.get('/events/pending', (req, res) => {
  try {
    const events = require('./events').events || [];
    const pendingEvents = events.filter(event => 
      event.status === 'pending' || (event.status === 'upcoming' && !event.isVerified)
    );
    
    res.json({
      events: pendingEvents,
      count: pendingEvents.length
    });
  } catch (error) {
    console.error('Get pending events error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Approve event
router.post('/events/:id/approve', (req, res) => {
  try {
    const events = require('./events').events || [];
    const eventId = parseInt(req.params.id);
    const eventIndex = events.findIndex(event => event.id === eventId);
    
    if (eventIndex === -1) {
      return res.status(404).json({ message: 'Event not found' });
    }
    
    events[eventIndex].isVerified = true;
    events[eventIndex].status = 'upcoming';
    events[eventIndex].verifiedAt = new Date().toISOString();
    events[eventIndex].submissionStatus = 'approved';
    events[eventIndex].approvedBy = req.user?.userId || 'admin';
    events[eventIndex].updatedAt = new Date().toISOString();
    
    res.json({ 
      message: 'Event approved successfully', 
      event: events[eventIndex] 
    });
  } catch (error) {
    console.error('Approve event error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Reject event with reason
router.post('/events/:id/reject', (req, res) => {
  try {
    const events = require('./events').events || [];
    const { reason } = req.body;
    
    if (!reason || reason.trim().length < 10) {
      return res.status(400).json({ message: 'Rejection reason is required (min 10 characters)' });
    }
    
    const eventId = parseInt(req.params.id);
    const eventIndex = events.findIndex(event => event.id === eventId);
    
    if (eventIndex === -1) {
      return res.status(404).json({ message: 'Event not found' });
    }
    
    events[eventIndex].isVerified = false;
    events[eventIndex].status = 'rejected';
    events[eventIndex].submissionStatus = 'rejected';
    events[eventIndex].rejectionReason = reason;
    events[eventIndex].rejectedBy = req.user?.userId || 'admin';
    events[eventIndex].rejectedAt = new Date().toISOString();
    events[eventIndex].updatedAt = new Date().toISOString();
    
    // TODO: Send notification email to organizer
    
    res.json({ 
      message: 'Event rejected successfully', 
      event: events[eventIndex] 
    });
  } catch (error) {
    console.error('Reject event error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Verify user/artist/event
router.post('/verify/:type/:id', (req, res) => {
  try {
    const { type, id } = req.params;
    
    if (type === 'user') {
      const userIndex = users.findIndex(user => user.id === id);
      if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
      }
      users[userIndex].isVerified = true;
      users[userIndex].verifiedAt = new Date().toISOString();
      res.json({ message: 'User verified successfully', user: users[userIndex] });
      
    } else if (type === 'artist') {
      const artistIndex = artists.findIndex(artist => artist.id === parseInt(id));
      if (artistIndex === -1) {
        return res.status(404).json({ message: 'Artist not found' });
      }
      artists[artistIndex].isVerified = true;
      artists[artistIndex].verifiedAt = new Date().toISOString();
      res.json({ message: 'Artist verified successfully', artist: artists[artistIndex] });
      
    } else if (type === 'event') {
      const eventIndex = events.findIndex(event => event.id === parseInt(id));
      if (eventIndex === -1) {
        return res.status(404).json({ message: 'Event not found' });
      }
      events[eventIndex].isVerified = true;
      events[eventIndex].verifiedAt = new Date().toISOString();
      res.json({ message: 'Event verified successfully', event: events[eventIndex] });
      
    } else {
      res.status(400).json({ message: 'Invalid type. Must be user, artist, or event' });
    }
  } catch (error) {
    console.error('Verify error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete user/artist/event
router.delete('/:type/:id', (req, res) => {
  try {
    const { type, id } = req.params;
    
    if (type === 'user') {
      const userIndex = users.findIndex(user => user.id === id);
      if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
      }
      users.splice(userIndex, 1);
      res.json({ message: 'User deleted successfully' });
      
    } else if (type === 'artist') {
      const artistIndex = artists.findIndex(artist => artist.id === parseInt(id));
      if (artistIndex === -1) {
        return res.status(404).json({ message: 'Artist not found' });
      }
      artists.splice(artistIndex, 1);
      res.json({ message: 'Artist deleted successfully' });
      
    } else if (type === 'event') {
      const eventIndex = events.findIndex(event => event.id === parseInt(id));
      if (eventIndex === -1) {
        return res.status(404).json({ message: 'Event not found' });
      }
      events.splice(eventIndex, 1);
      res.json({ message: 'Event deleted successfully' });
      
    } else {
      res.status(400).json({ message: 'Invalid type. Must be user, artist, or event' });
    }
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update user role
router.put('/users/:id/role', (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    
    if (!['user', 'artist', 'organizer', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }
    
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    users[userIndex].role = role;
    users[userIndex].updatedAt = new Date().toISOString();
    
    res.json({ message: 'User role updated successfully', user: users[userIndex] });
  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get platform settings
router.get('/settings', (req, res) => {
  try {
    const settings = {
      email: {
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port: process.env.EMAIL_PORT || 587,
        user: process.env.EMAIL_USER || '',
        secure: false
      },
      limits: {
        maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 10485760,
        rateLimitWindow: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
        rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100
      },
      features: {
        emailVerification: true,
        artistVerification: true,
        eventVerification: true,
        userRegistration: true
      }
    };
    
    res.json(settings);
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update platform settings
router.put('/settings', (req, res) => {
  try {
    const { email, limits, features } = req.body;
    
    // In a real application, you would update these in a database
    // For now, we'll just return success
    
    res.json({ 
      message: 'Settings updated successfully',
      settings: { email, limits, features }
    });
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get system logs (mock data)
router.get('/logs', (req, res) => {
  try {
    const logs = [
      {
        id: 1,
        level: 'info',
        message: 'User registration successful',
        timestamp: new Date().toISOString(),
        userId: 'user1',
        action: 'register'
      },
      {
        id: 2,
        level: 'warning',
        message: 'Failed login attempt',
        timestamp: new Date(Date.now() - 300000).toISOString(),
        userId: 'unknown',
        action: 'login'
      },
      {
        id: 3,
        level: 'error',
        message: 'Email sending failed',
        timestamp: new Date(Date.now() - 600000).toISOString(),
        userId: 'user2',
        action: 'email'
      }
    ];
    
    res.json({ logs });
  } catch (error) {
    console.error('Get logs error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;









