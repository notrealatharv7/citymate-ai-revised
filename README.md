# 🌆 CityMate AI Buddy - Complete Website

A modern, AI-powered city services assistant with a beautiful React frontend and robust Node.js backend.

## 🚀 Quick Start

### Option 1: One-Click Startup (Recommended)
```bash
# Run the startup script
start-website.bat
```

### Option 2: Manual Startup
```bash
# Terminal 1 - Start Backend
cd backend
npm install
npm run dev

# Terminal 2 - Start Frontend  
npm install
npm run dev
```

## 🌐 Access Your Website

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health

## 📁 Project Structure

```
citymate-ai-buddy/
├── src/                    # Frontend React App
│   ├── components/         # React components
│   ├── lib/               # Utilities and API client
│   └── pages/             # Page components
├── backend/               # Backend Node.js API
│   ├── src/
│   │   ├── controllers/   # API controllers
│   │   ├── models/       # Database models
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   └── middleware/   # Express middleware
│   ├── package.json
│   └── README.md
├── package.json           # Frontend dependencies
└── README.md             # This file
```

## ✨ Features

### 🎨 Frontend (React + TypeScript)
- **Modern UI** with Shadcn components
- **Responsive Design** for all devices
- **Real-time Chat Interface** with AI
- **Beautiful Animations** and transitions
- **Dark/Light Mode** support
- **Voice Input** capability

### ⚡ Backend (Node.js + Express)
- **AI Chat System** with OpenAI integration
- **User Authentication** with JWT
- **City Services Database** with 8 sample services
- **Weather & Air Quality** data
- **Real-time Communication** with Socket.IO
- **Security Features** (rate limiting, CORS, validation)

### 🗄️ Database (MongoDB)
- **User Management** with secure authentication
- **Chat History** and session management
- **City Services** with detailed information
- **Sample Data** for immediate testing

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **Shadcn/ui** for beautiful components
- **Tailwind CSS** for styling
- **React Query** for data fetching
- **React Router** for navigation

### Backend
- **Node.js** with TypeScript
- **Express.js** framework
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Socket.IO** for real-time features
- **OpenAI API** for AI responses

## 🎯 What You Can Do

### 🤖 AI Chat Assistant
- Ask about city services
- Get information about permits and licenses
- Report issues like potholes
- Get weather and air quality updates
- Receive step-by-step guidance

### 🏢 City Services
- Business License Application
- Pothole Report
- Building Permit
- Water Service Connection
- Park Reservation
- Recycling Pickup
- Street Light Repair
- Food Truck Permit

### 👤 User Features
- User registration and login
- Chat history and sessions
- Profile management
- Personalized responses

## 🔧 Configuration

### Environment Variables

Create `.env` file in `backend/`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/citymate
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGIN=http://localhost:3000
```

### Database Setup

**Option 1: MongoDB Atlas (Recommended)**
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `backend/.env`

**Option 2: Local MongoDB**
```bash
# Install MongoDB locally or use Docker
docker run -d --name citymate-mongodb -p 27017:27017 mongo:6.0
```

## 🧪 Testing the Website

1. **Open** http://localhost:3000 in your browser
2. **Scroll down** to the chat interface
3. **Try these example questions**:
   - "How do I report a pothole?"
   - "What's the air quality today?"
   - "How to apply for a business license?"
   - "When will water supply resume in my area?"

## 📊 Sample Data

The backend includes sample data for testing:

### Sample Users
- Email: `john.doe@example.com`
- Password: `password123`

### Sample City Services
- 8 comprehensive city services with contact info, requirements, and fees

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the dist folder
```

### Backend (Heroku/Railway)
```bash
cd backend
npm run build
# Deploy with environment variables
```

## 🔍 API Endpoints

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

## 🛠️ Development

### Adding New Features

1. **Frontend Components**: Add to `src/components/`
2. **API Endpoints**: Add to `backend/src/routes/`
3. **Database Models**: Add to `backend/src/models/`

### Code Structure
- **TypeScript** for type safety
- **ESLint** for code quality
- **Prettier** for formatting
- **Modular architecture** for scalability

## 🆘 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Change ports in `.env` files
   - Kill processes using the ports

2. **MongoDB Connection Failed**
   - Check MongoDB is running
   - Verify connection string
   - Try MongoDB Atlas

3. **CORS Errors**
   - Check `CORS_ORIGIN` in backend `.env`
   - Ensure frontend runs on correct port

4. **TypeScript Errors**
   - Run `npm install` in both directories
   - Check TypeScript versions

### Getting Help

1. Check the backend logs for errors
2. Verify all environment variables are set
3. Ensure MongoDB is running and accessible
4. Check browser console for frontend errors

## 📈 Next Steps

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

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**🎉 Enjoy your CityMate AI Buddy website!**

For support, check the documentation in the backend directory or create an issue in the repository.
