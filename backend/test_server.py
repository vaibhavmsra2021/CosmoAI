#!/usr/bin/env python3
"""
Test script to start and test the FastAPI server
"""
import asyncio
import httpx
import subprocess
import time
import sys
from dotenv import load_dotenv

# Load test environment
load_dotenv('test.env')

async def test_server():
    """Test if the server is running and responding"""
    try:
        async with httpx.AsyncClient() as client:
            # Test health endpoint
            response = await client.get("http://localhost:8000/health")
            if response.status_code == 200:
                print("+ Health endpoint working!")
                print(f"Response: {response.json()}")
                return True
            else:
                print(f"- Health endpoint failed: {response.status_code}")
                return False
    except Exception as e:
        print(f"- Server test failed: {e}")
        return False

def start_server():
    """Start the FastAPI server"""
    try:
        print("Starting FastAPI server...")
        process = subprocess.Popen([
            sys.executable, "-c", 
            "from app import app; import uvicorn; uvicorn.run(app, host='0.0.0.0', port=8000)"
        ], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        
        # Wait a bit for server to start
        time.sleep(3)
        
        if process.poll() is None:
            print("+ Server started successfully!")
            return process
        else:
            stdout, stderr = process.communicate()
            print(f"- Server failed to start: {stderr.decode()}")
            return None
            
    except Exception as e:
        print(f"- Failed to start server: {e}")
        return None

async def main():
    """Main test function"""
    print("CosmoAI Backend Server Test")
    print("=" * 40)
    
    # Start server
    process = start_server()
    if not process:
        print("Cannot proceed without server")
        return
    
    try:
        # Test server
        success = await test_server()
        
        if success:
            print("\n+ Server is running and responding correctly!")
            print("You can access:")
            print("- API: http://localhost:8000")
            print("- Docs: http://localhost:8000/docs")
            print("- Health: http://localhost:8000/health")
        else:
            print("\n- Server test failed")
            
    finally:
        # Clean up
        if process:
            process.terminate()
            process.wait()
            print("\nServer stopped")

if __name__ == "__main__":
    asyncio.run(main())
