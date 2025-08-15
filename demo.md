# Goal Tracker Demo Guide

## 🚀 Application Status
✅ **Backend Server**: Running on http://localhost:5000  
✅ **Frontend Server**: Running on http://localhost:3000  
✅ **Database**: SQLite database created and working  
✅ **Authentication**: Registration and login working  

## 🎯 How to Use the Application

### 1. Access the Application
Open your browser and go to: **http://localhost:3000**

### 2. First Time Setup
- Click "Need an account? Register"
- Enter any username (can contain any symbols)
- Enter password (minimum 4 characters)
- Click "Register"
- You'll be automatically logged in and redirected to the main dashboard

### 3. Main Dashboard Features

#### **Header Section**
- **"Цели 2025"** - Main title
- **Three "Текст" blocks** - Click any to edit the text
- **Logout button** - Click to log out

#### **Goals Section (Left Side)**
- **12 Activity Categories**: Руки, Грудь, Спина, Ноги, Велик, Кор, Растяжка, Борьба, Турник, Зарядка, Коньки, Другое
- **Progress Grids**: 15 clickable checkboxes per activity
- **Target Values**: Shows when checkboxes are marked (30, 30, 30, 30, 60, 17, 17, 17, 7, 18, 7, 18)

#### **Summary Section (Right Side)**
- **Кол-во тренировок**: Shows X/Y (completed/total target)
- **В среднем тренировок в день**: Calculated as X/365
- **Топ активность**: Shows activity with most checkmarks

#### **Hobbies Section**
- **6 Hobby slots** with checkboxes
- **Click to upload images** for each hobby
- **Double-click existing images** to change them
- **Click "Название"** to edit hobby names

#### **Travels Section**
- **6 Travel destination slots** with checkboxes
- **Click to upload images** for each destination
- **Double-click existing images** to change them
- **Click "Название"** to edit destination names
- **Click "Бюджет"** to edit budget amounts

### 4. Interactive Features

#### **Progress Tracking**
- Click any checkbox to mark progress
- Checkboxes automatically save your progress
- Progress is calculated in real-time

#### **Text Editing**
- Click any "Текст" or "Название" field
- Enter new text in the prompt
- Press Enter to save

#### **Image Management**
- Click image areas to upload new images
- Double-click existing images to replace them
- Images are automatically resized to fit blocks
- All images are saved per user account

#### **Statistics**
- **Total Workouts**: Automatically calculated from checkbox counts
- **Daily Average**: Total workouts ÷ 365 days
- **Top Activity**: Activity with highest checkbox count

### 5. Data Persistence
- **User Accounts**: Stored securely with hashed passwords
- **Progress Data**: All checkbox states saved per user
- **Custom Text**: All edited text fields saved per user
- **Images**: All uploaded images saved per user
- **Session Management**: Users stay logged in until logout

### 6. Security Features
- **Password Hashing**: All passwords encrypted with bcrypt
- **JWT Authentication**: Secure token-based authentication
- **User Isolation**: Each user only sees their own data
- **Input Validation**: All inputs validated and sanitized

## 🔧 Technical Details

### Backend API Endpoints
- `POST /api/register` - User registration
- `POST /api/login` - User authentication  
- `GET /api/user-data` - Retrieve user data
- `POST /api/user-data` - Save user data
- `POST /api/upload-image` - Upload images
- `GET /api/user-images` - Retrieve user images

### Database Schema
- **users**: User accounts and authentication
- **user_data**: Goal progress and custom text
- **user_images**: Image file references

### Frontend Components
- **AuthForm**: Login/registration forms
- **Dashboard**: Main application interface
- **GoalsSection**: Activity progress tracking
- **SummarySection**: Statistics display
- **HobbiesSection**: Hobby management
- **TravelsSection**: Travel planning

## 🎨 Design Features
- **Responsive Layout**: Works on desktop and mobile
- **Modern UI**: Clean, rounded design with shadows
- **Color Scheme**: Light blue background with white cards
- **Interactive Elements**: Hover effects and visual feedback
- **Progress Visualization**: Green checkmarks for completed items

## 🚀 Getting Started
1. **Open**: http://localhost:3000
2. **Register**: Create your account
3. **Explore**: Click around to see all features
4. **Track Progress**: Mark checkboxes for your activities
5. **Customize**: Edit text and upload images
6. **Monitor**: Watch your statistics update in real-time

## 💡 Tips
- **Double-click images** to replace them
- **Click text fields** to edit them
- **Checkboxes save automatically**
- **Images are optimized for display**
- **All data persists between sessions**

---

**🎉 Your Goal Tracker is ready to use! Start tracking your 2025 goals today!**
