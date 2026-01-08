#!/usr/bin/env python3
"""
Simple FastAPI test to check if the app can start
"""
import os
import sys
from dotenv import load_dotenv

# Load test environment
load_dotenv('test.env')

def test_imports():
    """Test if all modules can be imported"""
    try:
        print("Testing imports...")
        
        # Test basic imports
        import fastapi
        print("FastAPI imported")
        
        import uvicorn
        print("Uvicorn imported")
        
        import sqlalchemy
        print("SQLAlchemy imported")
        
        import psycopg2
        print("psycopg2 imported")
        
        # Test our modules
        from database import get_db
        print("Database module imported")
        
        from models import User
        print("Models imported")
        
        from auth import get_current_user
        print("Auth module imported")
        
        from schemas import UserCreate
        print("Schemas imported")
        
        print("All imports successful!")
        return True
        
    except ImportError as e:
        print(f"Import error: {e}")
        return False
    except Exception as e:
        print(f"Unexpected error: {e}")
        return False

def test_fastapi_app():
    """Test if FastAPI app can be created"""
    try:
        print("\nTesting FastAPI app creation...")
        
        from app import app
        print("FastAPI app created successfully!")
        
        # Test if routes are registered
        routes = [route.path for route in app.routes]
        print(f"Registered routes: {len(routes)}")
        for route in routes[:5]:  # Show first 5 routes
            print(f"   - {route}")
        
        return True
        
    except Exception as e:
        print(f"FastAPI app creation failed: {e}")
        return False

def main():
    """Main test function"""
    print("CosmoAI Backend Import Test")
    print("=" * 40)
    
    if test_imports():
        test_fastapi_app()
    else:
        print("\nCannot proceed with import errors")
        print("\nPlease install dependencies:")
        print("pip install fastapi uvicorn sqlalchemy psycopg2-binary python-dotenv")

if __name__ == "__main__":
    main()
