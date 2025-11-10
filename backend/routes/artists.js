const express = require('express');
const { authenticateToken, requireRole, optionalAuth } = require('../middleware/auth');
const { validateArtistProfile } = require('../middleware/validation');

const router = express.Router();

// In-memory storage for demo (replace with database in production)
const artists = [
  {
    id: 1,
    userId: 'user1@example.com',
    name: 'Priya Naik',
    specialty: 'Classical Vocalist',
    bio: 'A renowned Konkani classical vocalist with over 15 years of experience in traditional music.',
    location: 'Mumbai',
    priceRange: { min: 4000, max: 8000 },
    rating: 4.9,
    reviewCount: 45,
    portfolio: [
      { type: 'audio', url: '/audio/sample1.mp3', title: 'Traditional Konkani Song' },
      { type: 'video', url: '/video/sample1.mp4', title: 'Live Performance' }
    ],
    availability: ['weekends', 'evenings'],
    languages: ['Konkani', 'Hindi', 'English'],
    instruments: ['Vocals'],
    experience: '15+ years',
    isVerified: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 2,
    userId: 'user2@example.com',
    name: 'Rajesh Korgaonkar',
    specialty: 'Tabla Master',
    bio: 'Master tabla player specializing in Konkani folk rhythms and classical compositions.',
    location: 'Goa',
    priceRange: { min: 3500, max: 7000 },
    rating: 4.8,
    reviewCount: 32,
    portfolio: [
      { type: 'video', url: '/video/tabla1.mp4', title: 'Tabla Solo Performance' }
    ],
    availability: ['weekdays', 'weekends'],
    languages: ['Konkani', 'Marathi', 'English'],
    instruments: ['Tabla', 'Dholak'],
    experience: '12+ years',
    isVerified: true,
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z'
  },
  {
    id: 3,
    userId: 'user3@example.com',
    name: 'Sunita Pai',
    specialty: 'Folk Dancer',
    bio: 'Traditional Konkani folk dancer and choreographer with expertise in various regional dance forms.',
    location: 'Mangalore',
    priceRange: { min: 5000, max: 10000 },
    rating: 4.9,
    reviewCount: 28,
    portfolio: [
      { type: 'video', url: '/video/dance1.mp4', title: 'Folk Dance Performance' },
      { type: 'image', url: '/images/dance1.jpg', title: 'Traditional Costume' }
    ],
    availability: ['weekends'],
    languages: ['Konkani', 'Kannada', 'English'],
    instruments: ['Vocals'],
    experience: '18+ years',
    isVerified: true,
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-05T10:00:00Z'
  }
];

// Get all artists with filtering and pagination
router.get('/', optionalAuth, (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      specialty,
      location,
      minPrice,
      maxPrice,
      rating,
      search
    } = req.query;

    let filteredArtists = [...artists];

    // Apply filters
    if (specialty) {
      filteredArtists = filteredArtists.filter(artist =>
        artist.specialty.toLowerCase().includes(specialty.toLowerCase())
      );
    }

    if (location) {
      filteredArtists = filteredArtists.filter(artist =>
        artist.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (minPrice) {
      filteredArtists = filteredArtists.filter(artist =>
        artist.priceRange.min >= parseInt(minPrice)
      );
    }

    if (maxPrice) {
      filteredArtists = filteredArtists.filter(artist =>
        artist.priceRange.max <= parseInt(maxPrice)
      );
    }

    if (rating) {
      filteredArtists = filteredArtists.filter(artist =>
        artist.rating >= parseFloat(rating)
      );
    }

    if (search) {
      const searchTerm = search.toLowerCase();
      filteredArtists = filteredArtists.filter(artist =>
        artist.name.toLowerCase().includes(searchTerm) ||
        artist.specialty.toLowerCase().includes(searchTerm) ||
        artist.bio.toLowerCase().includes(searchTerm)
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

// Get single artist by ID
router.get('/:id', optionalAuth, (req, res) => {
  try {
    const artistId = parseInt(req.params.id);
    const artist = artists.find(a => a.id === artistId);

    if (!artist) {
      return res.status(404).json({ message: 'Artist not found' });
    }

    res.json({ artist });

  } catch (error) {
    console.error('Get artist error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create artist profile (for authenticated users with artist role)
router.post('/', authenticateToken, requireRole(['artist']), validateArtistProfile, (req, res) => {
  try {
    const {
      specialty,
      bio,
      location,
      priceRange,
      availability,
      languages,
      instruments,
      experience
    } = req.body;

    // Check if artist profile already exists
    const existingArtist = artists.find(artist => artist.userId === req.user.userId);
    if (existingArtist) {
      return res.status(400).json({ message: 'Artist profile already exists' });
    }

    const newArtist = {
      id: artists.length + 1,
      userId: req.user.userId,
      name: `${req.user.firstName} ${req.user.lastName}`,
      specialty,
      bio,
      location,
      priceRange: priceRange || { min: 0, max: 0 },
      rating: 0,
      reviewCount: 0,
      portfolio: [],
      availability: availability || [],
      languages: languages || [],
      instruments: instruments || [],
      experience: experience || '0 years',
      isVerified: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    artists.push(newArtist);

    res.status(201).json({
      message: 'Artist profile created successfully',
      artist: newArtist
    });

  } catch (error) {
    console.error('Create artist error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update artist profile
router.put('/:id', authenticateToken, requireRole(['artist']), validateArtistProfile, (req, res) => {
  try {
    const artistId = parseInt(req.params.id);
    const artistIndex = artists.findIndex(artist => artist.id === artistId);

    if (artistIndex === -1) {
      return res.status(404).json({ message: 'Artist not found' });
    }

    // Check if user owns this artist profile
    if (artists[artistIndex].userId !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to update this profile' });
    }

    const {
      specialty,
      bio,
      location,
      priceRange,
      availability,
      languages,
      instruments,
      experience
    } = req.body;

    // Update artist data
    artists[artistIndex] = {
      ...artists[artistIndex],
      specialty,
      bio,
      location,
      priceRange: priceRange || artists[artistIndex].priceRange,
      availability: availability || artists[artistIndex].availability,
      languages: languages || artists[artistIndex].languages,
      instruments: instruments || artists[artistIndex].instruments,
      experience: experience || artists[artistIndex].experience,
      updatedAt: new Date().toISOString()
    };

    res.json({
      message: 'Artist profile updated successfully',
      artist: artists[artistIndex]
    });

  } catch (error) {
    console.error('Update artist error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete artist profile
router.delete('/:id', authenticateToken, requireRole(['artist']), (req, res) => {
  try {
    const artistId = parseInt(req.params.id);
    const artistIndex = artists.findIndex(artist => artist.id === artistId);

    if (artistIndex === -1) {
      return res.status(404).json({ message: 'Artist not found' });
    }

    // Check if user owns this artist profile
    if (artists[artistIndex].userId !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this profile' });
    }

    artists.splice(artistIndex, 1);

    res.json({ message: 'Artist profile deleted successfully' });

  } catch (error) {
    console.error('Delete artist error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get featured artists
router.get('/featured/list', (req, res) => {
  try {
    const featuredArtists = artists
      .filter(artist => artist.isVerified && artist.rating >= 4.5)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 6);

    res.json({ artists: featuredArtists });

  } catch (error) {
    console.error('Get featured artists error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;

