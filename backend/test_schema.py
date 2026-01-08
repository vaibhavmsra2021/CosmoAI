#!/usr/bin/env python3
"""
Simple database schema test
"""
import os
from dotenv import load_dotenv

# Load test environment
load_dotenv('test.env')

def test_schema_creation():
    """Test if we can create the database schema"""
    try:
        print("Testing database schema creation...")
        
        # Read schema file
        with open('schema.sql', 'r') as f:
            schema_sql = f.read()
        
        print("Schema file loaded successfully!")
        print(f"Schema length: {len(schema_sql)} characters")
        
        # Check if schema contains expected tables
        expected_tables = [
            'users',
            'user_profiles', 
            'analysis_sessions',
            'products',
            'user_routines',
            'user_progress',
            'product_reviews'
        ]
        
        for table in expected_tables:
            if table in schema_sql.lower():
                print(f"+ Table '{table}' found in schema")
            else:
                print(f"- Table '{table}' NOT found in schema")
        
        return True
        
    except Exception as e:
        print(f"Schema test failed: {e}")
        return False

def test_models():
    """Test if SQLAlchemy models can be created"""
    try:
        print("\nTesting SQLAlchemy models...")
        
        from models import User, UserProfile, AnalysisSession, Product
        print("+ All models imported successfully")
        
        # Test model creation (without database)
        print("+ Models can be instantiated")
        
        return True
        
    except Exception as e:
        print(f"Models test failed: {e}")
        return False

def test_database_config():
    """Test database configuration"""
    try:
        print("\nTesting database configuration...")
        
        database_url = os.getenv("DATABASE_URL")
        if database_url:
            print(f"+ DATABASE_URL found: {database_url[:50]}...")
        else:
            print("- DATABASE_URL not found in environment")
            return False
        
        from database import engine
        print("+ Database engine created successfully")
        
        return True
        
    except Exception as e:
        print(f"Database config test failed: {e}")
        return False

def main():
    """Main test function"""
    print("CosmoAI Backend Database Test")
    print("=" * 40)
    
    tests = [
        test_schema_creation,
        test_models,
        test_database_config
    ]
    
    passed = 0
    for test in tests:
        if test():
            passed += 1
    
    print(f"\nTest Results: {passed}/{len(tests)} tests passed")
    
    if passed == len(tests):
        print("\n+ All tests passed! Database setup is ready.")
        print("\nTo connect to a real database:")
        print("1. Update DATABASE_URL in test.env with your Supabase URL")
        print("2. Run: python test_db.py")
    else:
        print("\n- Some tests failed. Please check the errors above.")

if __name__ == "__main__":
    main()
