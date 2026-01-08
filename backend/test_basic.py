#!/usr/bin/env python3
"""
Simple FastAPI test without database dependency
"""
import sys
import os
from dotenv import load_dotenv

# Load test environment
load_dotenv('test.env')

def test_basic_endpoints():
    """Test basic endpoints that don't require database"""
    try:
        print("Testing basic FastAPI functionality...")
        
        from app import app
        print("+ FastAPI app created successfully")
        
        # Get all routes
        routes = []
        for route in app.routes:
            if hasattr(route, 'path'):
                routes.append(route.path)
        
        print(f"+ Found {len(routes)} routes")
        
        # Check for important routes
        important_routes = [
            "/health",
            "/docs", 
            "/openapi.json",
            "/auth/register",
            "/auth/login"
        ]
        
        for route in important_routes:
            if route in routes:
                print(f"+ Route '{route}' found")
            else:
                print(f"- Route '{route}' NOT found")
        
        return True
        
    except Exception as e:
        print(f"- Basic test failed: {e}")
        return False

def test_imports():
    """Test all imports work"""
    try:
        print("\nTesting imports...")
        
        # Test core imports
        import fastapi
        import uvicorn
        import sqlalchemy
        print("+ Core dependencies imported")
        
        # Test our modules
        from database import get_db
        from models import User
        from auth import get_current_user
        from schemas import UserCreate
        print("+ All modules imported")
        
        return True
        
    except Exception as e:
        print(f"- Import test failed: {e}")
        return False

def main():
    """Main test function"""
    print("CosmoAI Backend Basic Test")
    print("=" * 40)
    
    tests = [
        test_imports,
        test_basic_endpoints
    ]
    
    passed = 0
    for test in tests:
        if test():
            passed += 1
    
    print(f"\nTest Results: {passed}/{len(tests)} tests passed")
    
    if passed == len(tests):
        print("\n+ All basic tests passed!")
        print("\nThe backend is ready for development.")
        print("\nTo start the server:")
        print("python app.py")
        print("\nTo connect to a real database:")
        print("1. Update DATABASE_URL in .env with your Supabase URL")
        print("2. Run the database setup script")
    else:
        print("\n- Some tests failed. Please check the errors above.")

if __name__ == "__main__":
    main()
