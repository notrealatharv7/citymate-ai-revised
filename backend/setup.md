# CityMate Backend Setup Guide

## Quick Start (If you have Node.js and npm installed)

1. **Install Dependencies**
   ```bash
   cd citymate-backend
   npm install
   ```

2. **Set up Environment Variables**
   ```bash
   cp env.example .env
   ```
   Edit `.env` file with your configuration (see below)

3. **Build the Project**
   ```bash
   npm run build
   ```

4. **Start the Server**
   ```bash
   npm run dev
   ```

## Environment Configuration

Create a `.env` file in the `citymate-backend` directory with the following content:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration (MongoDB)
MONGODB_URI=mongodb://localhost:27017/citymate

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# OpenAI Configuration (Optional - for AI features)
OPENAI_API_KEY=your-openai-api-key
OPENAI_MODEL=gpt-3.5-turbo

# External APIs (Optional)
WEATHER_API_KEY=your-weather-api-key
AIR_QUALITY_API_KEY=your-air-quality-api-key

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## Database Setup

### Option 1: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. The backend will automatically connect to `mongodb://localhost:27017/citymate`

### Option 2: MongoDB Atlas (Cloud)
1. Create a free MongoDB Atlas account
2. Create a cluster
3. Get your connection string
4. Update `MONGODB_URI` in your `.env` file

### Option 3: Docker (Recommended)
```bash
# Start MongoDB with Docker
docker run -d --name citymate-mongodb -p 27017:27017 mongo:6.0

# Or use the full docker-compose setup
docker-compose up -d
```

## Seed the Database (Optional)

After starting the server, you can populate it with sample data:

```bash
npm run seed
```

This will create:
- 8 sample city services
- 2 sample users (john.doe@example.com / password123)

## Testing the API

Once the server is running, you can test the endpoints:

### Health Check
```bash
curl http://localhost:5000/health
```

### Get Example Questions
```bash
curl http://localhost:5000/api/chat/examples
```

### Send a Chat Message
```bash
curl -X POST http://localhost:5000/api/chat/send \
  -H "Content-Type: application/json" \
  -d '{"content": "How do I report a pothole?"}'
```

## Frontend Integration

To connect your frontend to this backend:

1. **Update API Base URL** in your frontend to point to `http://localhost:5000/api`

2. **Add the API Client** to your frontend:
   ```typescript
   // Copy the apiClient.ts file to your frontend
   // Update the baseURL if needed
   ```

3. **Update CORS** if your frontend runs on a different port

## Troubleshooting

### Common Issues:

1. **Port already in use**
   - Change the PORT in `.env` file
   - Or kill the process using the port

2. **MongoDB connection failed**
   - Make sure MongoDB is running
   - Check the connection string in `.env`
   - Try using MongoDB Atlas for cloud hosting

3. **Module not found errors**
   - Run `npm install` again
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`

4. **TypeScript compilation errors**
   - Make sure TypeScript is installed: `npm install -g typescript`
   - Check your TypeScript version: `tsc --version`

## Development Workflow

1. **Start the backend**: `npm run dev`
2. **Start your frontend**: `npm run dev` (in the frontend directory)
3. **Make API calls** from your frontend to `http://localhost:5000/api`
4. **Check logs** in the backend terminal for debugging

## Production Deployment

For production deployment:

1. **Set environment variables** for production
2. **Build the project**: `npm run build`
3. **Start production server**: `npm start`
4. **Use a process manager** like PM2
5. **Set up a reverse proxy** (nginx, Apache)
6. **Use a production MongoDB** instance

## API Documentation

The backend provides the following endpoints:

- **Authentication**: `/api/auth/*`
- **Chat**: `/api/chat/*`
- **City Services**: `/api/city-services/*`
- **Weather**: `/api/weather/*`
- **User**: `/api/user/*`

See the README.md for detailed API documentation.
