# Main FastAPI Application for CosmoAI Backend
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Import database and models
from database import init_db, check_db_connection
from models import Base

# Import routes
from routes.auth import router as auth_router
from routes.profiles import router as profiles_router
from routes.analysis import router as analysis_router
from routes.products import router as products_router

# Application lifespan
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("Starting CosmoAI Backend API...")
    
    # Initialize database
    try:
        init_db()
        print("Database initialized successfully")
    except Exception as e:
        print(f"Database initialization failed: {e}")
        raise
    
    # Check database connection
    if not check_db_connection():
        print("Database connection check failed")
        raise Exception("Database connection failed")
    
    print("CosmoAI Backend API started successfully")
    
    yield
    
    # Shutdown
    print("Shutting down CosmoAI Backend API...")

# Create FastAPI application
app = FastAPI(
    title="CosmoAI Backend API",
    description="""
    Backend API for CosmoAI skin analysis application.
    
    ## Features
    
    * **Authentication**: User registration, login, and JWT token management
    * **User Profiles**: Manage user skin profiles and preferences
    * **Analysis Sessions**: Store and retrieve skin analysis results
    * **Products**: Product catalog with reviews and recommendations
    * **User Routines**: Personalized skincare routines
    
    ## Authentication
    
    Most endpoints require authentication. Use the `/auth/login` endpoint to get an access token,
    then include it in the Authorization header as `Bearer <token>`.
    """,
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("BACKEND_CORS_ORIGINS", "http://localhost:3000,http://localhost:8081").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routes
app.include_router(auth_router)
app.include_router(profiles_router)
app.include_router(analysis_router)
app.include_router(products_router)

# Root endpoint
@app.get("/")
async def root():
    """
    Root endpoint with API information.
    """
    return {
        "message": "CosmoAI Backend API",
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc"
    }

# Health check endpoint
@app.get("/health")
async def health_check():
    """
    Health check endpoint.
    """
    db_status = check_db_connection()
    
    return {
        "status": "healthy" if db_status else "unhealthy",
        "database": "connected" if db_status else "disconnected",
        "timestamp": "2024-01-01T00:00:00Z"  # You can use datetime.utcnow().isoformat()
    }

# Global exception handler
@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    """
    Global exception handler for unhandled errors.
    """
    return JSONResponse(
        status_code=500,
        content={
            "detail": "Internal server error",
            "message": "An unexpected error occurred"
        }
    )

# 404 handler
@app.exception_handler(404)
async def not_found_handler(request, exc):
    """
    Custom 404 handler.
    """
    return JSONResponse(
        status_code=404,
        content={
            "detail": "Not found",
            "message": "The requested resource was not found"
        }
    )

if __name__ == "__main__":
    import uvicorn
    
    # Get configuration from environment
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "8000"))
    debug = os.getenv("DEBUG", "False").lower() == "true"
    
    # Run the application
    uvicorn.run(
        "main:app",
        host=host,
        port=port,
        reload=debug,
        log_level="info"
    )
