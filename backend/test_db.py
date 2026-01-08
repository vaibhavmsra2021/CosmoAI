#!/usr/bin/env python3
"""
Test script to check database connection and create tables
"""
import os
import sys
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv

# Load environment variables
load_dotenv('test.env')

def test_database_connection():
    """Test database connection and create tables"""
    try:
        # Get database URL from environment
        database_url = os.getenv("DATABASE_URL")
        if not database_url:
            print("❌ DATABASE_URL not found in environment variables")
            print("Please create a .env file with your Supabase database URL")
            return False
        
        print(f"🔗 Connecting to database...")
        print(f"Database URL: {database_url[:50]}...")
        
        # Create engine
        engine = create_engine(database_url)
        
        # Test connection
        with engine.connect() as connection:
            result = connection.execute(text("SELECT 1"))
            print("✅ Database connection successful!")
            
            # Check if tables exist
            result = connection.execute(text("""
                SELECT table_name 
                FROM information_schema.tables 
                WHERE table_schema = 'public'
            """))
            tables = [row[0] for row in result]
            
            if tables:
                print(f"📋 Existing tables: {', '.join(tables)}")
            else:
                print("📋 No tables found in database")
                
            return True
            
    except Exception as e:
        print(f"❌ Database connection failed: {str(e)}")
        return False

def create_tables():
    """Create tables using the schema"""
    try:
        database_url = os.getenv("DATABASE_URL")
        if not database_url:
            print("❌ DATABASE_URL not found")
            return False
            
        engine = create_engine(database_url)
        
        # Read schema file
        with open('schema.sql', 'r') as f:
            schema_sql = f.read()
        
        print("🏗️ Creating tables...")
        
        with engine.connect() as connection:
            # Execute schema
            connection.execute(text(schema_sql))
            connection.commit()
            
        print("✅ Tables created successfully!")
        return True
        
    except Exception as e:
        print(f"❌ Failed to create tables: {str(e)}")
        return False

def main():
    """Main test function"""
    print("🚀 CosmoAI Backend Database Test")
    print("=" * 40)
    
    # Test connection
    if test_database_connection():
        print("\n🔧 Creating tables...")
        create_tables()
    else:
        print("\n❌ Cannot proceed without database connection")
        print("\n📝 Setup instructions:")
        print("1. Create a .env file in the backend directory")
        print("2. Add your Supabase DATABASE_URL to the .env file")
        print("3. Run this script again")

if __name__ == "__main__":
    main()

