const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { authenticateToken, requireRole, optionalAuth } = require('../middleware/auth');
const { validateEvent } = require('../middleware/validation');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = './uploads/events';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files (JPEG, PNG) and PDF files are allowed'));
    }
  }
});

// Store for reports
const reports = [];

// In-memory storage for demo (replace with database in production)
const events = [
  {
    id: 1,
    organizerId: 'organizer1@example.com',
    title: 'Konkani Cultural Festival 2024',
    description: 'A grand celebration of Konkani culture featuring traditional music, dance, and cuisine. Join us for an unforgettable evening of cultural performances and community bonding.',
    date: '2024-03-15T18:00:00Z',
    location: 'Mumbai, Maharashtra',
    address: 'Bandra Kurla Complex, Mumbai',
    maxAttendees: 500,
    currentAttendees: 350,
    price: 0,
    category: 'festival',
    status: 'upcoming',
    featuredArtists: [1, 2, 3],
    tags: ['cultural', 'music', 'dance', 'community'],
    images: ['/images/festival1.jpg', '/images/festival2.jpg'],
    requirements: ['Traditional attire encouraged', 'All ages welcome'],
    isVerified: true,
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-01T10:00:00Z'
  },
  {
    id: 2,
    organizerId: 'organizer2@example.com',
    title: 'Traditional Music Concert',
    description: 'An intimate evening of traditional Konkani music featuring renowned artists from Goa and Karnataka. Experience the soulful melodies of our cultural heritage.',
    date: '2024-03-22T19:30:00Z',
    location: 'Goa, India',
    address: 'Kala Academy, Panaji',
    maxAttendees: 200,
    currentAttendees: 120,
    price: 500,
    category: 'concert',
    status: 'upcoming',
    featuredArtists: [1, 2],
    tags: ['music', 'traditional', 'concert'],
    images: ['/images/concert1.jpg'],
    requirements: ['Advance booking required'],
    isVerified: true,
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-05T10:00:00Z'
  },
  {
    id: 3,
    organizerId: 'organizer3@example.com',
    title: 'Dance Workshop Series',
    description: 'Learn traditional Konkani dance forms from expert instructors. Perfect for beginners and intermediate dancers. Includes costume and music.',
    date: '2024-03-28T10:00:00Z',
    location: 'Bangalore, Karnataka',
    address: 'Cultural Center, Koramangala',
    maxAttendees: 150,
    currentAttendees: 85,
    price: 1200,
    category: 'workshop',
    status: 'upcoming',
    featuredArtists: [3],
    tags: ['dance', 'workshop', 'learning'],
    images: ['/images/workshop1.jpg'],
    requirements: ['Comfortable clothing', 'Water bottle'],
    isVerified: true,
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z'
  }
];

// Get all events with filtering and pagination
router.get('/', optionalAuth, (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      location,
      minPrice,
      maxPrice,
      dateFrom,
      dateTo,
      status,
      search
    } = req.query;

    let filteredEvents = [...events];

    // Apply filters
    if (category) {
      filteredEvents = filteredEvents.filter(event =>
        event.category === category
      );
    }

    if (location) {
      filteredEvents = filteredEvents.filter(event =>
        event.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (minPrice !== undefined) {
      filteredEvents = filteredEvents.filter(event =>
        event.price >= parseInt(minPrice)
      );
    }

    if (maxPrice !== undefined) {
      filteredEvents = filteredEvents.filter(event =>
        event.price <= parseInt(maxPrice)
      );
    }

    if (dateFrom) {
      filteredEvents = filteredEvents.filter(event =>
        new Date(event.date) >= new Date(dateFrom)
      );
    }

    if (dateTo) {
      filteredEvents = filteredEvents.filter(event =>
        new Date(event.date) <= new Date(dateTo)
      );
    }

    if (status) {
      filteredEvents = filteredEvents.filter(event =>
        event.status === status
      );
    }

    if (search) {
      const searchTerm = search.toLowerCase();
      filteredEvents = filteredEvents.filter(event =>
        event.title.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm) ||
        event.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    // Sort by date (upcoming first)
    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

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

// Get single event by ID
router.get('/:id', optionalAuth, (req, res) => {
  try {
    const eventId = parseInt(req.params.id);
    const event = events.find(e => e.id === eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json({ event });

  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create event submission (public, requires OTP verification)
router.post('/submit', upload.fields([
  { name: 'poster', maxCount: 1 },
  { name: 'governmentId', maxCount: 1 },
  { name: 'letterOfAuthorization', maxCount: 1 },
  { name: 'venueConfirmation', maxCount: 1 }
]), (req, res) => {
  try {
    const {
      title,
      description,
      date,
      category,
      location,
      address,
      pincode,
      organizerName,
      organizerPhone,
      organizerEmail,
      isOfficialOrganizer
    } = req.body;

    // Validate required fields
    if (!title || !description || !date || !category || !location || !address || !pincode || 
        !organizerName || !organizerPhone || !organizerEmail) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    if (!req.files || !req.files.poster || req.files.poster.length === 0) {
      return res.status(400).json({ message: 'Event poster is required' });
    }

    if (!req.files.venueConfirmation || req.files.venueConfirmation.length === 0) {
      return res.status(400).json({ message: 'Venue confirmation document is required' });
    }

    if (isOfficialOrganizer === 'false' && (!req.files.letterOfAuthorization || req.files.letterOfAuthorization.length === 0)) {
      return res.status(400).json({ message: 'Letter of Authorization is required for third-party promoters' });
    }

    const newEvent = {
      id: events.length + 1,
      organizerId: null, // Will be set after verification
      title,
      description,
      date,
      location,
      address,
      pincode,
      organizerName,
      organizerPhone,
      organizerEmail,
      category: category.toLowerCase(),
      status: 'pending', // Awaiting admin approval
      featuredArtists: [],
      tags: [],
      images: [req.files.poster[0].path], // Store file path
      requirements: [],
      isVerified: false,
      isOfficialOrganizer: isOfficialOrganizer === 'true',
      
      // Document paths
      documents: {
        poster: req.files.poster[0].path,
        venueConfirmation: req.files.venueConfirmation[0].path,
        letterOfAuthorization: req.files.letterOfAuthorization?.[0]?.path || null,
        governmentId: req.files.governmentId?.[0]?.path || null
      },
      
      submissionStatus: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    events.push(newEvent);

    res.status(201).json({
      message: 'Event submitted successfully. It will be reviewed by our admin team before going live.',
      eventId: newEvent.id
    });

  } catch (error) {
    console.error('Event submission error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create event (for authenticated users with organizer role)
router.post('/', authenticateToken, requireRole(['organizer']), validateEvent, (req, res) => {
  try {
    const {
      title,
      description,
      date,
      location,
      address,
      maxAttendees,
      price,
      category,
      featuredArtists,
      tags,
      requirements
    } = req.body;

    const newEvent = {
      id: events.length + 1,
      organizerId: req.user.userId,
      title,
      description,
      date,
      location,
      address: address || location,
      maxAttendees: maxAttendees || 100,
      currentAttendees: 0,
      price: price || 0,
      category: category || 'general',
      status: 'upcoming',
      featuredArtists: featuredArtists || [],
      tags: tags || [],
      images: [],
      requirements: requirements || [],
      isVerified: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    events.push(newEvent);

    res.status(201).json({
      message: 'Event created successfully',
      event: newEvent
    });

  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update event
router.put('/:id', authenticateToken, requireRole(['organizer']), validateEvent, (req, res) => {
  try {
    const eventId = parseInt(req.params.id);
    const eventIndex = events.findIndex(event => event.id === eventId);

    if (eventIndex === -1) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user owns this event
    if (events[eventIndex].organizerId !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to update this event' });
    }

    const {
      title,
      description,
      date,
      location,
      address,
      maxAttendees,
      price,
      category,
      featuredArtists,
      tags,
      requirements
    } = req.body;

    // Update event data
    events[eventIndex] = {
      ...events[eventIndex],
      title,
      description,
      date,
      location,
      address: address || events[eventIndex].address,
      maxAttendees: maxAttendees || events[eventIndex].maxAttendees,
      price: price !== undefined ? price : events[eventIndex].price,
      category: category || events[eventIndex].category,
      featuredArtists: featuredArtists || events[eventIndex].featuredArtists,
      tags: tags || events[eventIndex].tags,
      requirements: requirements || events[eventIndex].requirements,
      updatedAt: new Date().toISOString()
    };

    res.json({
      message: 'Event updated successfully',
      event: events[eventIndex]
    });

  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete event
router.delete('/:id', authenticateToken, requireRole(['organizer']), (req, res) => {
  try {
    const eventId = parseInt(req.params.id);
    const eventIndex = events.findIndex(event => event.id === eventId);

    if (eventIndex === -1) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user owns this event
    if (events[eventIndex].organizerId !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this event' });
    }

    events.splice(eventIndex, 1);

    res.json({ message: 'Event deleted successfully' });

  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Register for event
router.post('/:id/register', authenticateToken, (req, res) => {
  try {
    const eventId = parseInt(req.params.id);
    const eventIndex = events.findIndex(event => event.id === eventId);

    if (eventIndex === -1) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const event = events[eventIndex];

    // Check if event is still open for registration
    if (event.status !== 'upcoming') {
      return res.status(400).json({ message: 'Event is not open for registration' });
    }

    // Check if event is full
    if (event.currentAttendees >= event.maxAttendees) {
      return res.status(400).json({ message: 'Event is full' });
    }

    // Check if event date has passed
    if (new Date(event.date) < new Date()) {
      return res.status(400).json({ message: 'Event date has passed' });
    }

    // In a real application, you would store the registration in a separate table
    // For demo purposes, we'll just increment the attendee count
    events[eventIndex].currentAttendees += 1;

    res.json({
      message: 'Successfully registered for event',
      event: events[eventIndex]
    });

  } catch (error) {
    console.error('Event registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get upcoming events
router.get('/upcoming/list', (req, res) => {
  try {
    const upcomingEvents = events
      .filter(event => 
        event.status === 'upcoming' && 
        new Date(event.date) > new Date() &&
        event.isVerified
      )
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 6);

    res.json({ events: upcomingEvents });

  } catch (error) {
    console.error('Get upcoming events error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get events by category
router.get('/category/:category', (req, res) => {
  try {
    const { category } = req.params;
    const { limit = 12 } = req.query;

    const categoryEvents = events
      .filter(event => 
        event.category === category && 
        event.status === 'upcoming' &&
        new Date(event.date) > new Date()
      )
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, parseInt(limit));

    res.json({ events: categoryEvents });

  } catch (error) {
    console.error('Get events by category error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Report an event
router.post('/:id/report', (req, res) => {
  try {
    const eventId = parseInt(req.params.id);
    const { reason, description, reporterEmail } = req.body;

    const event = events.find(e => e.id === eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (!reason || !description) {
      return res.status(400).json({ message: 'Reason and description are required' });
    }

    const report = {
      id: reports.length + 1,
      eventId,
      eventTitle: event.title,
      reason,
      description,
      reporterEmail: reporterEmail || null,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    reports.push(report);

    res.status(201).json({
      message: 'Event reported successfully. Our team will review it.',
      reportId: report.id
    });

  } catch (error) {
    console.error('Report event error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Auto-expire past events (should be called by a cron job)
router.post('/auto-expire', (req, res) => {
  try {
    const now = new Date();
    let expiredCount = 0;

    events.forEach(event => {
      if (event.status === 'upcoming' && new Date(event.date) < now) {
        event.status = 'completed';
        event.updatedAt = new Date().toISOString();
        expiredCount++;
      }
    });

    res.json({
      message: `Expired ${expiredCount} events`,
      expiredCount
    });
  } catch (error) {
    console.error('Auto-expire error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Export router (backward compatible)
module.exports = router;
module.exports.router = router;
module.exports.reports = reports;



















