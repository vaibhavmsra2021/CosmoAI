# CosmoAI Backend Setup and Run Script

#!/usr/bin/env python3
"""
Setup and run script for CosmoAI Backend API.
This script handles environment setup, dependency installation, and server startup.
"""

import os
import sys
import subprocess
import argparse
from pathlib import Path

def check_python_version():
    """Check if Python version is 3.8 or higher."""
    if sys.version_info < (3, 8):
        print("Error: Python 3.8 or higher is required")
        sys.exit(1)
    print(f"✓ Python {sys.version.split()[0]} detected")

def install_dependencies():
    """Install Python dependencies from requirements.txt."""
    print("Installing dependencies...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✓ Dependencies installed successfully")
    except subprocess.CalledProcessError:
        print("Error: Failed to install dependencies")
        sys.exit(1)

def setup_environment():
    """Setup environment file if it doesn't exist."""
    env_file = Path(".env")
    env_example = Path("env.example")
    
    if not env_file.exists():
        if env_example.exists():
            print("Creating .env file from template...")
            with open(env_example, 'r') as src, open(env_file, 'w') as dst:
                dst.write(src.read())
            print("✓ .env file created. Please update it with your configuration.")
        else:
            print("Warning: No .env file found and no template available")
    else:
        print("✓ .env file already exists")

def check_database_connection():
    """Check if database connection is configured."""
    from dotenv import load_dotenv
    load_dotenv()
    
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        print("Warning: DATABASE_URL not configured in .env file")
        return False
    
    print("✓ Database URL configured")
    return True

def run_migrations():
    """Run database migrations."""
    print("Running database migrations...")
    try:
        # Import and run migrations
        from database import init_db
        init_db()
        print("✓ Database migrations completed")
    except Exception as e:
        print(f"Error: Database migration failed - {e}")
        return False
    return True

def start_server(host="0.0.0.0", port=8000, reload=False):
    """Start the FastAPI server."""
    print(f"Starting server on {host}:{port}...")
    try:
        import uvicorn
        uvicorn.run(
            "app:app",
            host=host,
            port=port,
            reload=reload,
            log_level="info"
        )
    except KeyboardInterrupt:
        print("\nServer stopped by user")
    except Exception as e:
        print(f"Error starting server: {e}")
        sys.exit(1)

def main():
    """Main function."""
    parser = argparse.ArgumentParser(description="CosmoAI Backend Setup and Run")
    parser.add_argument("--setup", action="store_true", help="Setup the backend environment")
    parser.add_argument("--host", default="0.0.0.0", help="Host to bind to")
    parser.add_argument("--port", type=int, default=8000, help="Port to bind to")
    parser.add_argument("--reload", action="store_true", help="Enable auto-reload for development")
    parser.add_argument("--skip-deps", action="store_true", help="Skip dependency installation")
    
    args = parser.parse_args()
    
    print("CosmoAI Backend Setup and Run Script")
    print("=" * 40)
    
    # Check Python version
    check_python_version()
    
    # Setup environment
    setup_environment()
    
    # Install dependencies
    if not args.skip_deps:
        install_dependencies()
    else:
        print("Skipping dependency installation")
    
    # Check database connection
    check_database_connection()
    
    # Run migrations
    if not run_migrations():
        print("Warning: Database setup incomplete")
    
    # Start server
    start_server(args.host, args.port, args.reload)

if __name__ == "__main__":
    main()
