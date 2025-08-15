# Goal Tracker - Трекер целей

A personal goal tracking web application built with React and Node.js, featuring authentication, progress tracking, and personalization.

## Features

- **User Authentication**: Register and login with username/password
- **Goal Tracking**: Track progress on various physical activities with checkboxes
- **Personalization**: Edit custom text fields and upload personal images
- **Progress Statistics**: Automatic calculation of workout totals and averages
- **Image Management**: Upload and manage images for hobbies and travel goals
- **Persistent Storage**: All data is saved per user in SQLite database

## Tech Stack

- **Frontend**: React, Vite
- **Backend**: Node.js, Express
- **Database**: SQLite
- **Authentication**: JWT, bcrypt
- **File Uploads**: Multer

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the backend server**
   ```bash
   npm run server
   ```
   The server will run on http://localhost:5000

3. **Start the frontend development server**
   ```bash
   npm run dev
   ```
   The frontend will run on http://localhost:3000

### Usage

1. **Registration**: Create a new account with any username and password (min 4 characters)
2. **Login**: Use your credentials to access your personal dashboard
3. **Goal Tracking**: Click checkboxes to mark progress on activities
4. **Customization**: Click on "Текст" or "Название" fields to edit them
5. **Image Uploads**: Click on image areas to upload personal images
6. **Statistics**: View automatic calculations of your progress

### Data Persistence

- User accounts and authentication tokens
- Goal progress checkboxes
- Custom text fields
- Uploaded images
- Hobby and travel data

### API Endpoints

- `POST /api/register` - User registration
- `POST /api/login` - User authentication
- `GET /api/user-data` - Retrieve user data
- `POST /api/user-data` - Save user data
- `POST /api/upload-image` - Upload images
- `GET /api/user-images` - Retrieve user images

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── AuthForm.jsx
│   │   ├── Dashboard.jsx
│   │   ├── GoalsSection.jsx
│   │   ├── SummarySection.jsx
│   │   ├── HobbiesSection.jsx
│   │   └── TravelsSection.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── server.js
├── package.json
└── README.md
```

## Features in Detail

### Authentication
- Username can contain any symbols
- Password minimum 4 characters
- JWT-based authentication
- Persistent login sessions

### Goal Tracking
- 12 different activity categories
- 15 progress checkboxes per activity
- Automatic target value calculations
- Real-time progress updates

### Personalization
- Editable text fields for custom content
- Image uploads for hobbies and travels
- Double-click to change existing images
- All changes saved per user

### Statistics
- Total workouts completed vs. target
- Average workouts per day calculation
- Top activity identification
- Real-time updates based on checkbox changes

## Development

- **Frontend**: React components with hooks and state management
- **Backend**: Express server with SQLite database
- **Styling**: CSS with responsive design
- **State Management**: React useState and useEffect hooks

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Secure file upload handling

## Browser Support

- Modern browsers with ES6+ support
- Responsive design for mobile devices
- Progressive Web App features

## License

This project is open source and available under the MIT License.
