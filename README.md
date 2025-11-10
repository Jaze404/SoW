# Konkani Platform

An elegant, culturally modern web platform for Konkani artists and event organizers, designed with inspiration from Apple, Spotify, and Airbnb. This platform connects talented Konkani artists with event organizers to celebrate and preserve our rich cultural heritage.

## 🌟 Features

### For Artists
- **Profile Management**: Create detailed artist profiles with portfolio showcase
- **Booking System**: Manage bookings and availability
- **Portfolio Gallery**: Upload and showcase audio, video, and image portfolios
- **Rating & Reviews**: Build reputation through community feedback
- **Earnings Tracking**: Monitor bookings and earnings

### For Event Organizers
- **Event Creation**: Create and manage cultural events
- **Artist Discovery**: Find and book talented Konkani artists
- **Event Management**: Handle attendee registration and event details
- **Community Building**: Connect with the Konkani cultural community

### For Community Members
- **Event Discovery**: Browse and attend cultural events
- **Artist Exploration**: Discover talented artists in your area
- **Cultural Calendar**: Stay updated with upcoming events
- **Community Reviews**: Share experiences and help others

## 🎨 Design Philosophy

### Visual Design
- **Modern Minimalism**: Clean whites, subtle gradients, and glass effects
- **Cultural Warmth**: Coral reds, gold tones, and traditional patterns
- **Typography**: Poppins for headings, Noto Serif for cultural depth
- **Responsive Design**: Seamless experience across all devices

### User Experience
- **Smooth Animations**: Gentle motion effects and transitions
- **Intuitive Navigation**: Easy-to-use interface with clear information hierarchy
- **Cultural Authenticity**: Respectful representation of Konkani heritage
- **Community Focus**: Building connections and celebrating culture

## 🚀 Technology Stack

### Frontend
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling with custom design system
- **Framer Motion**: Smooth animations and transitions
- **Lucide React**: Beautiful, customizable icons

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **JWT**: Secure authentication
- **Nodemailer**: Email verification and notifications
- **Express Validator**: Input validation and sanitization

### Development Tools
- **ESLint**: Code linting and formatting
- **TypeScript**: Type checking
- **Hot Reload**: Fast development experience

## 📁 Project Structure

```
konkani-platform/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── artists/           # Artist-related pages
│   │   ├── events/            # Event-related pages
│   │   ├── globals.css        # Global styles and design system
│   │   ├── layout.tsx         # Root layout component
│   │   └── page.tsx           # Homepage
│   ├── components/            # Reusable UI components
│   │   ├── Header.tsx         # Navigation header
│   │   └── Footer.tsx         # Site footer
│   └── lib/                   # Utility functions
│       └── utils.ts           # Helper functions
├── backend/                   # Express.js backend
│   ├── routes/                # API route handlers
│   │   ├── auth.js            # Authentication routes
│   │   ├── artists.js         # Artist management
│   │   ├── events.js          # Event management
│   │   └── users.js           # User profile management
│   ├── middleware/            # Custom middleware
│   │   ├── auth.js            # Authentication middleware
│   │   └── validation.js      # Input validation
│   ├── server.js              # Express server setup
│   └── package.json           # Backend dependencies
├── public/                    # Static assets
├── tailwind.config.ts         # Tailwind configuration
└── package.json               # Frontend dependencies
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Frontend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd konkani-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   JWT_SECRET=your_super_secret_jwt_key_here
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

4. **Start backend server**
   ```bash
   npm run dev
   ```

## 🎨 Design System

### Color Palette
- **Konkani Coral**: `#f07c3f` - Primary brand color
- **Konkani Gold**: `#ffd700` - Accent and highlight color
- **Warm Tones**: `#e8c896` - Cultural warmth
- **Earth Tones**: `#8f7a63` - Grounding elements

### Typography
- **Headings**: Poppins (300-800 weights)
- **Body Text**: Noto Serif (400-700 weights)
- **Display**: Poppins for large headings

### Components
- **Glass Morphism**: Subtle transparency with backdrop blur
- **Gradient Backgrounds**: Coral to gold transitions
- **Rounded Corners**: 2xl border radius for modern feel
- **Shadow System**: Custom shadows with cultural color tints

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/verify-otp` - Email verification
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Artists
- `GET /api/artists` - Get all artists (with filtering)
- `GET /api/artists/:id` - Get single artist
- `POST /api/artists` - Create artist profile
- `PUT /api/artists/:id` - Update artist profile
- `DELETE /api/artists/:id` - Delete artist profile

### Events
- `GET /api/events` - Get all events (with filtering)
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `POST /api/events/:id/register` - Register for event

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/dashboard` - Get dashboard data

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `.next`
3. Deploy automatically on push to main branch

### Backend (Railway/Heroku)
1. Connect your repository
2. Set environment variables
3. Configure build command: `npm install`
4. Set start command: `npm start`

## 🤝 Contributing

We welcome contributions from the Konkani community! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Use meaningful commit messages
- Test your changes thoroughly
- Respect cultural sensitivity in content
- Maintain the design system consistency

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Konkani Community**: For preserving and sharing our rich cultural heritage
- **Open Source Contributors**: For the amazing tools and libraries
- **Design Inspiration**: Apple, Spotify, and Airbnb for modern UI/UX patterns
- **Cultural Advisors**: Community members who guided cultural authenticity

## 📞 Support

For support, questions, or feedback:
- **Email**: hello@konkaniplatform.com
- **Community**: Join our Discord server
- **Issues**: Use GitHub Issues for bug reports

---

**Made with ❤️ for the Konkani Community**

*Celebrating our heritage, connecting our community, and preserving our culture for future generations.*