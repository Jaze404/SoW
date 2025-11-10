# Dummy Accounts for Testing

## Test Accounts

### 1. Artist Account
- **Email**: `artist@example.com`
- **Password**: `demo123`
- **Name**: Priya Naik
- **Role**: Artist
- **Location**: Mumbai, Maharashtra
- **Profile Page**: `/profile/artist` or `/profile?role=artist`
- **Features**: Portfolio, bookings, specialties, pricing

### 2. Organizer Account
- **Email**: `organizer@example.com`
- **Password**: `demo123`
- **Name**: Rajesh Kumar
- **Role**: Event Organizer
- **Location**: Goa, India
- **Profile Page**: `/profile/organizer` or `/profile?role=organizer`
- **Features**: Event management, organizing stats, approval queue access

### 3. Viewer Account
- **Email**: `viewer@example.com`
- **Password**: `demo123`
- **Name**: Sunita Pai
- **Role**: Community Viewer
- **Location**: Bangalore, Karnataka
- **Profile Page**: `/profile/viewer` or `/profile?role=viewer`
- **Features**: Saved events, attended events, artist following

## How to Test

1. **Login**: Use any of the emails above with password `demo123`
2. **View Profiles**: 
   - Go to `/profile?role=artist` for artist profile
   - Go to `/profile?role=organizer` for organizer profile
   - Go to `/profile?role=viewer` for viewer profile
3. **Profile Pages**: Each role has a dedicated profile page with role-specific content

## Profile Page Routes

- **General Profile**: `/profile` (detects role from user data)
- **Artist Profile**: `/profile/artist`
- **Organizer Profile**: `/profile/organizer`
- **Viewer Profile**: `/profile/viewer`







