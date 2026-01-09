# PrimeTrade Backend

Production-ready Node.js/Express backend with MongoDB, JWT authentication, and task management API.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Others**: CORS, Cookie Parser

## Project Structure

```
backend/
├── src/
│   ├── controllers/      # Request handlers (MVC pattern)
│   ├── routes/           # API endpoints
│   ├── models/           # Mongoose schemas
│   ├── services/         # Business logic layer
│   ├── middlewares/      # Auth, error handling
│   ├── utils/            # JWT, error utilities
│   └── app.js            # Express app setup
├── package.json
├── .env.example
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas connection string)

### Installation

```bash
cd backend
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/primetrade
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=7d
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Running the Server

**Development** (with auto-reload):
```bash
npm run dev
```

**Production**:
```bash
npm start
```

Server runs on `http://localhost:5000`

## API Endpoints

### Authentication Routes

**Register**
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Login**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Get Current User**
```
GET /api/auth/me
Authorization: Bearer {token}
```

**Update Profile**
```
PUT /api/auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Logout**
```
POST /api/auth/logout
Authorization: Bearer {token}
```

### Tasks Routes

**Create Task**
```
POST /api/tasks
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the assignment",
  "priority": "high",
  "dueDate": "2024-12-31"
}
```

**List Tasks**
```
GET /api/tasks?page=1&limit=10&status=todo&priority=high&search=keyword
Authorization: Bearer {token}
```

**Get Single Task**
```
GET /api/tasks/{taskId}
Authorization: Bearer {token}
```

**Update Task**
```
PUT /api/tasks/{taskId}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated title",
  "status": "in-progress",
  "priority": "medium"
}
```

**Delete Task**
```
DELETE /api/tasks/{taskId}
Authorization: Bearer {token}
```

## Authentication Flow

1. **Register** → User creates account with email & password
2. **Hash Password** → bcryptjs hashes password with salt (10)
3. **JWT Generated** → Server creates JWT token with user ID
4. **Token Stored** → Token sent as httpOnly cookie + response body
5. **Authenticated Requests** → Client sends token in Authorization header
6. **Middleware Verification** → `authenticate` middleware verifies JWT
7. **Request Processing** → Controller has access to `req.userId`

## Security Features

- ✅ Passwords hashed with bcryptjs (salt rounds: 10)
- ✅ JWT tokens with expiration (7 days default)
- ✅ httpOnly cookies prevent XSS attacks
- ✅ CORS configured for frontend origin only
- ✅ Request validation on all endpoints
- ✅ Input sanitization in models
- ✅ Error messages don't leak sensitive info

## Database Indexes

Indexes created for performance:

```javascript
// User collection
- email (unique)

// Task collection
- userId (for quick user lookups)
- userId + createdAt (for sorted user task queries)
```

## Scalability Architecture

### Current State
- Single Node.js process
- Direct MongoDB connection
- In-memory error handling

### Scale to Production

**1. Load Balancing**
- Deploy multiple Node.js instances
- Use PM2 cluster mode or Docker
- Place behind load balancer (Nginx/HAProxy)

**2. Database Optimization**
- Connection pooling (Mongoose defaults: 10)
- Read replicas for heavy read workloads
- Sharding on userId for large datasets

**3. Caching Layer**
- Redis for session/token caching
- Cache user profiles (5-min TTL)
- Cache task lists with intelligent invalidation

**4. Authentication Improvements**
- Implement refresh tokens (short-lived + long-lived)
- Rate limiting on login attempts
- Email verification on registration
- Password reset flow

**5. API Improvements**
- Request rate limiting (express-rate-limit)
- API versioning (/api/v1/)
- Request logging (morgan/winston)
- Structured error codes

**6. Monitoring & Observability**
- Application Performance Monitoring (APM)
- Error tracking (Sentry)
- Log aggregation (ELK Stack / CloudWatch)
- Metrics (Prometheus)

**7. Code Organization**
- Separate services from controllers
- Queue system for async tasks (Bull/RabbitMQ)
- Environment-specific configs
- Feature flags for gradual rollouts

## Error Handling

The `errorHandler` middleware catches:
- Mongoose validation errors → 400
- Duplicate key errors → 400
- Authentication errors → 401
- General errors → 500

All errors return consistent JSON:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Development Notes

- Services layer handles all business logic (easily testable)
- Controllers keep thin, delegate to services
- Models define schema validation
- Middlewares handle cross-cutting concerns
- Error utilities provide consistent error handling

## Testing

Currently no tests. For production, add:
- Unit tests (Jest)
- Integration tests (Supertest)
- E2E tests
- Load testing

## Future Enhancements

- [ ] Email notifications
- [ ] Task attachments
- [ ] Task comments/activity log
- [ ] Team collaboration
- [ ] Task templates
- [ ] Analytics dashboard
- [ ] Export functionality (CSV, PDF)

## License

MIT
