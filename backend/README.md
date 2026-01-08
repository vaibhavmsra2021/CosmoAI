# CosmoAI Backend API

A production-ready FastAPI backend for the CosmoAI skin analysis application, featuring Supabase PostgreSQL integration, JWT authentication, and comprehensive CRUD operations.

## 🚀 Features

- **FastAPI Framework**: Modern, fast web framework for building APIs
- **PostgreSQL Database**: Supabase PostgreSQL integration with SQLAlchemy ORM
- **JWT Authentication**: Secure user authentication and authorization
- **CRUD Operations**: Complete Create, Read, Update, Delete operations
- **User Management**: User registration, login, and profile management
- **Analysis Sessions**: Store and retrieve skin analysis results
- **Product Catalog**: Product management with reviews and recommendations
- **CORS Support**: Cross-origin resource sharing for mobile app integration
- **API Documentation**: Automatic OpenAPI/Swagger documentation
- **Production Ready**: Docker support, environment configuration, and error handling

## 📋 Prerequisites

- Python 3.8 or higher
- PostgreSQL database (Supabase recommended)
- pip (Python package installer)

## 🛠️ Installation

### 1. Clone and Navigate
```bash
cd backend
```

### 2. Create Virtual Environment (Recommended)
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Environment Configuration
```bash
cp env.example .env
# Edit .env with your configuration
```

### 5. Database Setup
Update your `.env` file with Supabase PostgreSQL connection:
```env
DATABASE_URL=postgresql://postgres:[YOUR_PASSWORD]@db.[YOUR_PROJECT_REF].supabase.co:5432/postgres
SECRET_KEY=your-super-secret-key-change-this-in-production
```

### 6. Run Database Migrations
```bash
python -c "from database import init_db; init_db()"
```

## 🚀 Quick Start

### Using the Setup Script
```bash
python run.py --setup
```

### Manual Start
```bash
python app.py
```

### Development Mode
```bash
python run.py --reload
```

The API will be available at:
- **API**: http://localhost:8000
- **Documentation**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 📚 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user info
- `POST /auth/refresh` - Refresh access token

### User Profiles
- `POST /profiles` - Create user profile
- `GET /profiles/me` - Get user profile
- `PUT /profiles/me` - Update user profile
- `DELETE /profiles/me` - Delete user profile

### Analysis Sessions
- `POST /analysis` - Create analysis session
- `GET /analysis/history` - Get analysis history
- `GET /analysis/{session_id}` - Get specific analysis
- `PUT /analysis/{session_id}` - Update analysis
- `DELETE /analysis/{session_id}` - Delete analysis
- `GET /analysis/stats/summary` - Get analysis statistics

### Products
- `GET /products` - Get products (with filtering)
- `GET /products/{product_id}` - Get specific product
- `POST /products` - Create product (admin)
- `PUT /products/{product_id}` - Update product (admin)
- `DELETE /products/{product_id}` - Delete product (admin)
- `POST /products/{product_id}/reviews` - Create product review
- `GET /products/{product_id}/reviews` - Get product reviews
- `GET /products/categories/list` - Get categories
- `GET /products/brands/list` - Get brands

## 🔐 Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```bash
Authorization: Bearer <your-jwt-token>
```

### Example Authentication Flow
```bash
# Register user
curl -X POST "http://localhost:8000/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepassword",
    "name": "John Doe",
    "age": 25,
    "gender": "Male",
    "skin_type": "Combination"
  }'

# Login
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepassword"
  }'

# Use token in subsequent requests
curl -X GET "http://localhost:8000/auth/me" \
  -H "Authorization: Bearer <your-token>"
```

## 🗄️ Database Schema

### Core Tables
- **users**: User accounts and basic information
- **user_profiles**: Extended user profiles with skin concerns and preferences
- **analysis_sessions**: Skin analysis results and recommendations
- **products**: Product catalog with ingredients and ratings
- **user_routines**: Personalized skincare routines
- **user_progress**: Daily progress tracking
- **product_reviews**: User reviews and ratings

### Key Features
- UUID primary keys for all tables
- JSONB fields for flexible data storage
- Automatic timestamps (created_at, updated_at)
- Foreign key relationships with cascade delete
- Indexes for performance optimization

## 🔧 Configuration

### Environment Variables
```env
# Database
DATABASE_URL=postgresql://user:password@host:port/database

# Security
SECRET_KEY=your-secret-key
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Supabase (Optional)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# CORS
BACKEND_CORS_ORIGINS=http://localhost:3000,http://localhost:8081

# File Upload
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp
```

## 🐳 Docker Support

### Dockerfile
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["python", "app.py"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build: .
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/cosmoai
    depends_on:
      - db
  
  db:
    image: postgres:13
    environment:
      - POSTGRES_DB=cosmoai
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## 🧪 Testing

### Run Tests
```bash
pytest
```

### Test Coverage
```bash
pytest --cov=.
```

## 📊 Monitoring and Logging

### Health Check
```bash
curl http://localhost:8000/health
```

### Logging Configuration
Set `LOG_LEVEL` in your `.env` file:
- `DEBUG`: Detailed debug information
- `INFO`: General information
- `WARNING`: Warning messages
- `ERROR`: Error messages

## 🚀 Production Deployment

### 1. Environment Setup
- Set `DEBUG=False` in production
- Use strong `SECRET_KEY`
- Configure proper `BACKEND_CORS_ORIGINS`
- Use production database URL

### 2. Database Migration
```bash
python -c "from database import init_db; init_db()"
```

### 3. Start with Gunicorn
```bash
gunicorn app:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

### 4. Reverse Proxy (Nginx)
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 🔒 Security Considerations

- **JWT Tokens**: Use short expiration times
- **Password Hashing**: bcrypt with salt
- **CORS**: Configure allowed origins properly
- **Input Validation**: Pydantic models for validation
- **SQL Injection**: SQLAlchemy ORM protection
- **Rate Limiting**: Consider implementing rate limiting
- **HTTPS**: Use HTTPS in production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation at `/docs`
- Review the logs for error details

## 🔄 API Versioning

The API uses URL versioning:
- Current version: `/api/v1/` (planned)
- Future versions: `/api/v2/`, etc.

## 📈 Performance

### Optimization Tips
- Use database indexes
- Implement caching (Redis)
- Use connection pooling
- Optimize queries
- Monitor performance metrics

### Database Indexes
The schema includes indexes on:
- User email
- Analysis session user_id and created_at
- Product category and brand
- User progress user_id and date
