# 🔗 URL Shortener with Google OAuth 2.0

A full-stack URL shortener application built with **Node.js**, **Express**, **React**, **Firebase Realtime Database**, and **Google OAuth 2.0**.

## ✨ Features

- 🔐 **Google OAuth 2.0 Authentication** - Secure login using Google Sign-In
- 👤 **User Profile** - Display user's name, email, and profile photo from Google
- ✂️ **URL Shortening** - Create short, shareable URLs
- 📊 **URL Management** - View and manage all your shortened URLs
- 🔥 **Firebase Realtime Database** - Real-time data synchronization
- 🎨 **Modern UI** - Clean interface built with React Bootstrap
- ✅ **Client-side Validation** - URL validation before submission
- 🔔 **Toast Notifications** - Success/error feedback using Bootstrap Alerts

## 🏗️ Tech Stack

### Backend
- **Node.js** with **Express.js** (ES6 Modules)
- **Firebase Admin SDK** (Realtime Database)
- **Google OAuth 2.0** + **Google People API**
- **Axios** for HTTP requests
- **Nanoid** for short code generation

### Frontend
- **React.js** (Hooks & Functional Components)
- **React Router** for navigation
- **React Bootstrap** for UI components
- **Axios** for API calls

## 📁 Project Structure

```
oauth-2/
├── server/                    # Backend API
│   ├── config/
│   │   └── firebase.js       # Firebase Admin initialization
│   ├── controllers/
│   │   ├── authController.js # Google OAuth handler
│   │   └── urlController.js  # URL shortening logic
│   ├── routes/
│   │   ├── authRoutes.js     # Auth endpoints
│   │   └── urlRoutes.js      # URL endpoints
│   ├── utils/
│   │   ├── shortCodeGenerator.js
│   │   └── validators.js
│   ├── server.js             # Express server
│   ├── package.json
│   └── .env                  # Environment variables
│
├── client/                   # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js      # Axios instance
│   │   │   ├── authApi.js    # Auth API calls
│   │   │   └── urlApi.js     # URL API calls
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── UserProfile.js
│   │   │   ├── UrlShortenerForm.js
│   │   │   └── UrlList.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── AuthCallback.js
│   │   │   └── Dashboard.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .env                  # Environment variables
│
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Google Cloud Account** (for OAuth 2.0)
- **Firebase Account** (for Realtime Database)

---

### 1️⃣ Google Cloud OAuth 2.0 Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable **Google People API**:
   - Navigate to **APIs & Services** → **Library**
   - Search for "Google People API"
   - Click **Enable**

4. Create OAuth 2.0 Credentials:
   - Go to **APIs & Services** → **Credentials**
   - Click **Create Credentials** → **OAuth client ID**
   - Application type: **Web application**
   - Name: `URL Shortener`
   - **Authorized JavaScript origins**:
     ```
     http://localhost:3000
     ```
   - **Authorized redirect URIs**:
     ```
     http://localhost:3000/auth/callback
     ```
   - Click **Create**

5. Copy your **Client ID** and **Client Secret**

---

### 2️⃣ Firebase Realtime Database Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Navigate to **Build** → **Realtime Database**
4. Click **Create Database**
5. Choose location and start in **Test mode** (for development)

6. Set up Security Rules (for production, restrict access):
   ```json
   {
     "rules": {
       "users": {
         "$uid": {
           ".read": "$uid === auth.uid",
           ".write": "$uid === auth.uid"
         }
       }
     }
   }
   ```

7. Get Firebase Admin SDK credentials:
   - Go to **Project Settings** → **Service Accounts**
   - Click **Generate New Private Key**
   - Download the JSON file

8. Extract the following from the JSON file:
   - `project_id`
   - `client_email`
   - `private_key`

---

### 3️⃣ Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```bash
   cp .env.example .env
   ```

4. Configure `.env` file:
   ```env
   # Google OAuth 2.0 Configuration
   GOOGLE_CLIENT_ID=your_google_client_id_here
   GOOGLE_CLIENT_SECRET=your_google_client_secret_here
   GOOGLE_REDIRECT_URI=http://localhost:3000/auth/callback

   # Firebase Configuration
   FIREBASE_PROJECT_ID=your_firebase_project_id
   FIREBASE_CLIENT_EMAIL=your_firebase_client_email
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour_private_key_here\n-----END PRIVATE KEY-----\n"

   # Server Configuration
   PORT=5000
   BASE_URL=http://localhost:5000
   CLIENT_URL=http://localhost:3000
   ```

   **Important:** For `FIREBASE_PRIVATE_KEY`, keep the quotes and preserve the `\n` characters.

5. Start the backend server:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   Server will run on `http://localhost:5000`

---

### 4️⃣ Frontend Setup

1. Open a new terminal and navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```bash
   cp .env.example .env
   ```

4. Configure `.env` file:
   ```env
   REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id_here
   REACT_APP_API_URL=http://localhost:5000
   ```

5. Start the React development server:
   ```bash
   npm start
   ```

   Frontend will run on `http://localhost:3000`

---

## 🎮 Usage

1. **Login**: Click "Sign in with Google" on the login page
2. **Authorize**: Grant permissions to access your Google profile
3. **Dashboard**: After successful login, you'll see:
   - Your profile information (name, email, photo)
   - URL shortener form
   - List of your shortened URLs

4. **Create Short URL**:
   - Enter a long URL (must start with `http://` or `https://`)
   - Click "Shorten"
   - Copy the generated short URL

5. **Access Short URL**:
   - Visit `http://localhost:5000/{shortCode}`
   - You'll be redirected to the original URL

---

## 📡 API Endpoints

### Authentication

#### `POST /api/auth/google`
Exchange Google authorization code for user info.

**Request Body:**
```json
{
  "code": "google_authorization_code"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "googleId": "123456789",
    "name": "John Doe",
    "email": "john.doe@gmail.com",
    "photo": "https://..."
  }
}
```

---

### URL Shortening

#### `POST /api/shorten`
Create a shortened URL.

**Request Body:**
```json
{
  "longUrl": "https://example.com/very-long-url",
  "userId": "googleUserId123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "shortCode": "AbC123",
    "sourceUrl": "https://example.com/very-long-url",
    "shortUrl": "http://localhost:5000/AbC123"
  }
}
```

#### `GET /api/urls/:userId`
Get all URLs for a user.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "shortCode": "AbC123",
      "sourceUrl": "https://example.com",
      "shortUrl": "http://localhost:5000/AbC123",
      "createdAt": "2025-10-06T12:00:00.000Z"
    }
  ]
}
```

#### `GET /:shortCode`
Redirect to the original URL.

**Response:** HTTP 302 redirect to the original URL

---

## 🗄️ Firebase Database Structure

```json
{
  "users": {
    "googleUserId123": {
      "name": "John Doe",
      "email": "john.doe@gmail.com",
      "photo": "https://...",
      "lastLogin": "2025-10-06T12:00:00.000Z",
      "shortUrls": {
        "AbC123": {
          "sourceUrl": "https://example.com",
          "shortUrl": "http://localhost:5000/AbC123",
          "createdAt": "2025-10-06T12:00:00.000Z"
        }
      }
    }
  }
}
```

---

## 🔒 Security Features

- ✅ OAuth 2.0 Authorization Code Flow (not implicit flow)
- ✅ User data isolation (each user can only access their own URLs)
- ✅ Client-side URL validation
- ✅ Server-side URL validation
- ✅ Environment variables for sensitive data
- ✅ CORS configuration

---

## 🎨 UI Components

### Login Page
- Clean, centered card design
- Google Sign-In button with icon
- Responsive layout

### Dashboard
- Navigation bar with user info and logout
- User profile card with photo
- URL shortener form with validation
- Responsive table of shortened URLs
- Copy-to-clipboard functionality
- Toast notifications for feedback

---

## 🛠️ Development

### Backend Development
```bash
cd server
npm run dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
cd client
npm start  # React hot-reload enabled
```

---

## 📦 Production Deployment

### Backend
1. Set environment variables on your hosting platform
2. Update `BASE_URL` to your production domain
3. Build and deploy:
   ```bash
   npm start
   ```

### Frontend
1. Update `.env` with production API URL
2. Build the React app:
   ```bash
   npm run build
   ```
3. Deploy the `build/` folder to your hosting service

### Firebase Security Rules
Update Firebase rules to restrict access:
```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

---

## 🐛 Troubleshooting

### "Firebase initialization error"
- Check that all Firebase credentials are correct in `.env`
- Ensure `FIREBASE_PRIVATE_KEY` preserves `\n` characters
- Verify Firebase Realtime Database is created

### "Authentication failed"
- Verify Google OAuth credentials are correct
- Check that redirect URI matches exactly in Google Cloud Console
- Ensure Google People API is enabled

### "Invalid URL format"
- URLs must start with `http://` or `https://`
- Check client-side validation in `UrlShortenerForm.js`

### CORS errors
- Verify `CLIENT_URL` in backend `.env` matches frontend URL
- Check CORS configuration in `server.js`

---

## 📝 License

MIT License - feel free to use this project for learning or production!

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

---

## 👨‍💻 Author

Built with ❤️ using Node.js, React, Firebase, and Google OAuth 2.0

---

## 🔗 Useful Links

- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Firebase Realtime Database Docs](https://firebase.google.com/docs/database)
- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [React Bootstrap](https://react-bootstrap.github.io/)
