const express = require('express');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// In-memory storage for demo (replace with database in production)
const users = [
  // Artist Account
  {
    id: 'artist1',
    email: 'artist@example.com',
    firstName: 'Priya',
    lastName: 'Naik',
    role: 'artist',
    phone: '+91 98765 43210',
    password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyPjJBQGPGXe', // password: demo123
    isVerified: true,
    location: 'Mumbai, Maharashtra',
    profile: {
      bio: 'Passionate Konkani classical vocalist with over 15 years of experience',
      location: 'Mumbai, Maharashtra',
      website: 'https://priyanaik.com',
      specialties: ['Classical Vocal', 'Konkani Folk', 'Devotional Songs'],
      priceRange: '₹15,000 - ₹25,000',
      rating: 4.8,
      reviewCount: 127,
      socialMedia: {
        instagram: '@priyanaik_music',
        youtube: 'Priya Naik Music'
      }
    },
    createdAt: '2024-01-15T10:00:00Z',
    lastLogin: '2024-01-20T15:30:00Z'
  },
  // Organizer Account
  {
    id: 'org1',
    email: 'organizer@example.com',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    role: 'organizer',
    phone: '+91 98765 43211',
    password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyPjJBQGPGXe', // password: demo123
    isVerified: true,
    location: 'Goa, India',
    profile: {
      bio: 'Dedicated to promoting Konkani culture through organizing memorable cultural events',
      location: 'Goa, India',
      organizationName: 'Konkani Cultural Society',
      eventsOrganized: 45,
      upcomingEvents: 8
    },
    createdAt: '2024-01-10T10:00:00Z',
    lastLogin: '2024-01-20T16:00:00Z'
  },
  // Viewer Account
  {
    id: 'viewer1',
    email: 'viewer@example.com',
    firstName: 'Sunita',
    lastName: 'Pai',
    role: 'viewer',
    phone: '+91 98765 43212',
    password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyPjJBQGPGXe', // password: demo123
    isVerified: true,
    location: 'Bangalore, Karnataka',
    profile: {
      bio: 'Passionate about Konkani culture. Love attending cultural events and supporting local artists.',
      location: 'Bangalore, Karnataka',
      eventsAttended: 12,
      eventsSaved: 8,
      artistsFollowed: 15
    },
    createdAt: '2024-01-12T10:00:00Z',
    lastLogin: '2024-01-20T14:30:00Z'
  }
];

// Get user profile
router.get('/profile', authenticateToken, (req, res) => {
  try {
    const user = users.find(u => u.email === req.user.email);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });

  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update user profile
router.put('/profile', authenticateToken, (req, res) => {
  try {
    const userIndex = users.findIndex(u => u.email === req.user.email);
    if (userIndex === -1) {
      return res.status(404).json({ message: 'User not found' });
    }

    const {
      firstName,
      lastName,
      phone,
      bio,
      location,
      website,
      socialMedia
    } = req.body;

    // Update user data
    users[userIndex] = {
      ...users[userIndex],
      firstName: firstName || users[userIndex].firstName,
      lastName: lastName || users[userIndex].lastName,
      phone: phone || users[userIndex].phone,
      profile: {
        ...users[userIndex].profile,
        bio: bio || users[userIndex].profile?.bio,
        location: location || users[userIndex].profile?.location,
        website: website || users[userIndex].profile?.website,
        socialMedia: socialMedia || users[userIndex].profile?.socialMedia
      },
      updatedAt: new Date().toISOString()
    };

    res.json({
      message: 'Profile updated successfully',
      user: users[userIndex]
    });

  } catch (error) {
    console.error('Update user profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get user dashboard data
router.get('/dashboard', authenticateToken, (req, res) => {
  try {
    const user = users.find(u => u.email === req.user.email);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Mock dashboard data based on user role
    let dashboardData = {
      user: {
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role
      },
      stats: {},
      recentActivity: []
    };

    if (user.role === 'artist') {
      dashboardData.stats = {
        totalBookings: 25,
        totalEarnings: 125000,
        averageRating: 4.8,
        upcomingEvents: 3
      };
      dashboardData.recentActivity = [
        { type: 'booking', message: 'New booking for Cultural Festival', date: '2024-01-20' },
        { type: 'review', message: 'Received 5-star review from event organizer', date: '2024-01-18' }
      ];
    } else if (user.role === 'organizer') {
      dashboardData.stats = {
        totalEvents: 8,
        totalAttendees: 1200,
        upcomingEvents: 2,
        totalSpent: 45000
      };
      dashboardData.recentActivity = [
        { type: 'event', message: 'New event created: Dance Workshop', date: '2024-01-20' },
        { type: 'booking', message: 'Artist confirmed for Cultural Festival', date: '2024-01-19' }
      ];
    } else {
      dashboardData.stats = {
        eventsAttended: 5,
        favoriteArtists: 3,
        upcomingEvents: 1,
        totalSpent: 2500
      };
      dashboardData.recentActivity = [
        { type: 'registration', message: 'Registered for Traditional Music Concert', date: '2024-01-20' },
        { type: 'review', message: 'Left review for Priya Naik', date: '2024-01-18' }
      ];
    }

    res.json(dashboardData);

  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Change password
router.put('/change-password', authenticateToken, (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current password and new password are required' });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ message: 'New password must be at least 8 characters long' });
    }

    // In a real application, you would:
    // 1. Verify the current password
    // 2. Hash the new password
    // 3. Update the password in the database

    res.json({ message: 'Password changed successfully' });

  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete user account
router.delete('/account', authenticateToken, (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: 'Password is required to delete account' });
    }

    // In a real application, you would:
    // 1. Verify the password
    // 2. Delete all user data
    // 3. Cancel any upcoming bookings/events

    const userIndex = users.findIndex(u => u.email === req.user.email);
    if (userIndex !== -1) {
      users.splice(userIndex, 1);
    }

    res.json({ message: 'Account deleted successfully' });

  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;



















