# CityMate Frontend-Backend Integration Guide

## Overview

This guide will help you connect your CityMate frontend with the newly created backend API.

## What's Been Added

### Backend Features
- ✅ **Complete Node.js/Express API** with TypeScript
- ✅ **MongoDB Database** with Mongoose ODM
- ✅ **AI Chat System** with OpenAI integration (with fallback responses)
- ✅ **User Authentication** with JWT
- ✅ **City Services API** with sample data
- ✅ **Weather & Air Quality** endpoints
- ✅ **Real-time Chat** with Socket.IO
- ✅ **Security Features** (rate limiting, CORS, validation)

### Frontend Updates
- ✅ **API Client** (`src/lib/api.ts`) for backend communication
- ✅ **Updated ChatInterface** to use real backend API
- ✅ **Loading States** and error handling
- ✅ **Session Management** for chat conversations

## Quick Start

### 1. Start the Backend

```bash
# Navigate to backend directory
cd citymate-backend

# Run the startup script (Windows)
start.bat

# Or manually:
npm install
npm run build
npm run dev
```

### 2. Start the Frontend

```bash
# In a new terminal, navigate to frontend directory
cd citymate-ai-buddy

# Start the development server
npm run dev
```

### 3. Test the Integration

1. Open your browser to `http://localhost:3000`
2. Go to the chat interface
3. Try asking: "How do I report a pothole?"
4. You should see a real AI response from the backend!

## API Endpoints Available

### Chat
- `POST /api/chat/send` - Send message to AI
- `GET /api/chat/examples` - Get example questions
- `GET /api/chat/history` - Get chat history

### City Services
- `GET /api/city-services` - Get all services
- `GET /api/city-services/:id` - Get specific service
- `GET /api/city-services/category/:category` - Filter by category

### Weather
- `GET /api/weather/:city` - Get weather data
- `GET /api/weather/:city/air-quality` - Get air quality

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

## Configuration

### Backend Environment Variables

Create a `.env` file in `citymate-backend/`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/citymate
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGIN=http://localhost:3000
```

### Frontend API Configuration

The API client is configured in `src/lib/api.ts`:

```typescript
const API_BASE_URL = 'http://localhost:5000/api';
```

## Database Setup

### Option 1: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Backend will auto-connect

### Option 2: MongoDB Atlas (Recommended)
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### Option 3: Docker
```bash
docker run -d --name citymate-mongodb -p 27017:27017 mongo:6.0
```

## Sample Data

The backend includes sample data for testing:

### Sample Users
- Email: `john.doe@example.com`
- Password: `password123`

### Sample City Services
- Business License Application
- Pothole Report
- Building Permit
- Water Service Connection
- Park Reservation
- Recycling Pickup
- Street Light Repair
- Food Truck Permit

## Using the API Client

### Basic Usage

```typescript
import { apiClient } from '@/lib/api';

// Send a chat message
const response = await apiClient.sendMessage("How do I report a pothole?");

// Get city services
const services = await apiClient.getCityServices();

// Get weather data
const weather = await apiClient.getWeather("New York");
```

### Authentication

```typescript
// Register a new user
const registerResponse = await apiClient.register({
  email: "user@example.com",
  password: "password123",
  firstName: "John",
  lastName: "Doe"
});

// Login
const loginResponse = await apiClient.login({
  email: "user@example.com",
  password: "password123"
});

// Check if user is authenticated
if (apiClient.isAuthenticated()) {
  // User is logged in
}
```

## Error Handling

The API client includes built-in error handling:

```typescript
try {
  const response = await apiClient.sendMessage("Hello");
  if (response.success) {
    // Handle success
  } else {
    // Handle API error
    console.error(response.message);
  }
} catch (error) {
  // Handle network/connection errors
  console.error('Network error:', error);
}
```

## Development Workflow

1. **Start Backend**: `npm run dev` (in backend directory)
2. **Start Frontend**: `npm run dev` (in frontend directory)
3. **Make Changes**: Edit frontend components
4. **Test API**: Use browser dev tools or Postman
5. **Check Logs**: Monitor backend terminal for errors

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Check `CORS_ORIGIN` in backend `.env`
   - Ensure frontend runs on correct port

2. **MongoDB Connection Failed**
   - Verify MongoDB is running
   - Check connection string in `.env`
   - Try MongoDB Atlas for cloud hosting

3. **API Calls Failing**
   - Check backend is running on port 5000
   - Verify API_BASE_URL in frontend
   - Check browser network tab for errors

4. **TypeScript Errors**
   - Run `npm install` in both directories
   - Check TypeScript versions are compatible

### Debug Mode

Enable debug logging in backend:

```env
NODE_ENV=development
DEBUG=citymate:*
```

## Next Steps

### Enhancements You Can Add

1. **User Authentication UI**
   - Login/Register forms
   - User profile management
   - Protected routes

2. **City Services Browser**
   - Service listing page
   - Service details modal
   - Search and filtering

3. **Weather Widget**
   - Current weather display
   - Air quality indicators
   - Location-based data

4. **Real-time Features**
   - Live chat updates
   - Notifications
   - Status indicators

### Production Deployment

1. **Backend**
   - Deploy to Heroku, Vercel, or AWS
   - Use production MongoDB
   - Set environment variables

2. **Frontend**
   - Build for production: `npm run build`
   - Deploy to Vercel, Netlify, or similar
   - Update API_BASE_URL for production

## Support

If you encounter issues:

1. Check the backend logs for errors
2. Verify all environment variables are set
3. Ensure MongoDB is running and accessible
4. Check browser console for frontend errors
5. Review the setup.md file in the backend directory

## API Documentation

For detailed API documentation, see the README.md file in the backend directory.
