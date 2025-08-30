# CityMate Backend API

A comprehensive Node.js backend API for the CityMate AI Buddy application, providing city services, AI chat functionality, and user management.

## 🚀 Features

- **AI Chat Interface**: OpenAI-powered chatbot for city services
- **User Authentication**: JWT-based authentication with user management
- **City Services API**: Comprehensive city services database
- **Weather & Air Quality**: Real-time weather and air quality data
- **Real-time Communication**: Socket.IO for live chat updates
- **Database Integration**: MongoDB with Mongoose ODM
- **Security**: Rate limiting, CORS, helmet, and input validation
- **TypeScript**: Full TypeScript support with type safety

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- OpenAI API key (optional, for AI features)
- Weather API key (optional, for weather data)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd citymate-backend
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
   MONGODB_URI=mongodb://localhost:27017/citymate
   JWT_SECRET=your-super-secret-jwt-key
   OPENAI_API_KEY=your-openai-api-key
   WEATHER_API_KEY=your-weather-api-key
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Build the project**
   ```bash
   npm run build
   ```

5. **Seed the database** (optional)
   ```bash
   npm run seed
   ```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Chat
- `POST /api/chat/send` - Send message to AI
- `GET /api/chat/history` - Get chat history
- `GET /api/chat/history/:sessionId` - Get specific chat session
- `DELETE /api/chat/session/:sessionId` - Delete chat session
- `GET /api/chat/examples` - Get example questions

### City Services
- `GET /api/city-services` - Get all city services
- `GET /api/city-services/:id` - Get service by ID
- `GET /api/city-services/category/:category` - Get services by category
- `GET /api/city-services/search/:query` - Search services

### Weather
- `GET /api/weather/:city` - Get weather data
- `GET /api/weather/:city/air-quality` - Get air quality data
- `GET /api/weather/:city/complete` - Get both weather and air quality

### User
- `GET /api/user/dashboard` - Get user dashboard (protected)

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment mode | development |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/citymate |
| `JWT_SECRET` | JWT signing secret | fallback-secret |
| `JWT_EXPIRES_IN` | JWT expiration time | 7d |
| `OPENAI_API_KEY` | OpenAI API key | - |
| `OPENAI_MODEL` | OpenAI model to use | gpt-3.5-turbo |
| `WEATHER_API_KEY` | Weather API key | - |
| `AIR_QUALITY_API_KEY` | Air quality API key | - |
| `CORS_ORIGIN` | CORS allowed origin | http://localhost:3000 |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | 900000 (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 |

## 🗄️ Database Schema

### User Model
```typescript
{
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  preferences: {
    notifications: boolean;
    language: string;
    theme: 'light' | 'dark';
  };
}
```

### Chat Session Model
```typescript
{
  userId: string;
  messages: Array<{
    content: string;
    sender: 'user' | 'bot';
    timestamp: Date;
    metadata?: object;
  }>;
}
```

### City Service Model
```typescript
{
  name: string;
  description: string;
  category: string;
  department: string;
  contactInfo: {
    phone: string;
    email: string;
    website: string;
  };
  requirements: string[];
  fees: {
    amount: number;
    currency: string;
    description: string;
  };
  processingTime: string;
  status: 'active' | 'inactive';
}
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for password security
- **Rate Limiting**: Prevent API abuse
- **CORS Protection**: Configured for frontend access
- **Input Validation**: Joi schema validation
- **Helmet**: Security headers
- **Error Handling**: Comprehensive error management

## 🧪 Testing

```bash
npm test
```

## 📦 Scripts

- `npm run dev` - Start development server with nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run seed` - Seed database with sample data

## 🔌 Socket.IO Events

### Client to Server
- `join-chat` - Join a chat room
- `send-message` - Send a message

### Server to Client
- `new-message` - Receive new message

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@citymate.com or create an issue in the repository.

## 🔗 Frontend Integration

This backend is designed to work with the CityMate frontend. Make sure to:

1. Set the correct `CORS_ORIGIN` in your environment variables
2. Update the frontend API base URL to point to this backend
3. Handle authentication tokens in the frontend

## 🚀 Deployment

### Heroku
1. Create a new Heroku app
2. Add MongoDB addon
3. Set environment variables
4. Deploy using Git

### Docker
```bash
docker build -t citymate-backend .
docker run -p 5000:5000 citymate-backend
```

### Environment Variables for Production
Make sure to set all required environment variables in your production environment, especially:
- `NODE_ENV=production`
- `MONGODB_URI` (production MongoDB instance)
- `JWT_SECRET` (strong secret key)
- `OPENAI_API_KEY` (if using AI features)
