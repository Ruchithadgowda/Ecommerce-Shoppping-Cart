#!/usr/bin/env python3
"""
Simple test script for CartConquer E-commerce Backend
"""

import requests
import json

def test_backend():
    """Test the backend API endpoints"""
    
    base_url = "http://localhost:5000"
    
    print("🧪 Testing CartConquer Backend API...")
    print("=" * 50)
    
    try:
        # Test 1: Get all products
        print("\n1. Testing GET /api/products...")
        response = requests.get(f"{base_url}/api/products")
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Success! Found {len(data['data']['products'])} products")
            print(f"   First product: {data['data']['products'][0]['name']}")
            print(f"   Price: {data['data']['products'][0]['currency_symbol']}{data['data']['products'][0]['price']:,.2f}")
        else:
            print(f"❌ Failed with status code: {response.status_code}")
        
        # Test 2: Get product by ID
        print("\n2. Testing GET /api/products/1...")
        response = requests.get(f"{base_url}/api/products/1")
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Success! Product: {data['data']['name']}")
            print(f"   Price: {data['data']['currency_symbol']}{data['data']['price']:,.2f}")
            print(f"   Stock: {data['data']['stock_status']}")
        else:
            print(f"❌ Failed with status code: {response.status_code}")
        
        # Test 3: Get categories
        print("\n3. Testing GET /api/categories...")
        response = requests.get(f"{base_url}/api/categories")
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Success! Categories: {', '.join(data['data'])}")
        else:
            print(f"❌ Failed with status code: {response.status_code}")
        
        # Test 4: Get statistics
        print("\n4. Testing GET /api/stats...")
        response = requests.get(f"{base_url}/api/stats")
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Success! Total products: {data['data']['total_products']}")
            print(f"   Total orders: {data['data']['total_orders']}")
            print(f"   Revenue: {data['data']['formatted_revenue']}")
        else:
            print(f"❌ Failed with status code: {response.status_code}")
        
        # Test 5: Test cart operations
        print("\n5. Testing cart operations...")
        
        # Add item to cart
        cart_data = {"product_id": "1", "quantity": 1}
        response = requests.post(f"{base_url}/api/cart", json=cart_data)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Success! Added item to cart")
            print(f"   Cart total: {data['data']['formatted_total']}")
        else:
            print(f"❌ Failed to add item to cart: {response.status_code}")
        
        # Get cart contents
        response = requests.get(f"{base_url}/api/cart")
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Success! Cart has {len(data['data']['items'])} items")
        else:
            print(f"❌ Failed to get cart: {response.status_code}")
        
        print("\n" + "=" * 50)
        print("🎉 Backend testing completed!")
        print("💰 All prices are in Indian Rupees (₹)")
        print("🛍️  Ready for shopping!")
        
    except requests.exceptions.ConnectionError:
        print("❌ Error: Could not connect to the backend server")
        print("   Make sure the Flask server is running on http://localhost:5000")
        print("   Run: python app.py")
    except Exception as e:
        print(f"❌ Error during testing: {str(e)}")

if __name__ == "__main__":
    test_backend()
