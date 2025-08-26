#!/usr/bin/env python3
"""
CartConquer E-commerce Backend Server
A Python Flask backend for the premium shopping experience
"""

from flask import Flask, request, jsonify, render_template, session, send_from_directory
from flask_cors import CORS
from datetime import datetime, timedelta
import json
import os
import uuid
from decimal import Decimal
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__, static_folder='.', static_url_path='')
app.secret_key = 'cartconquer-secret-key-2024'
app.config['SESSION_TYPE'] = 'filesystem'
CORS(app)

# In-memory data storage (in production, use a proper database)
class DataStore:
    def __init__(self):
        self.products = self.load_products()
        self.users = {}
        self.orders = {}
        self.carts = {}
    
    def load_products(self):
        """Load products with Indian currency pricing"""
        return [
            {
                "id": "1",
                "name": "Premium Wireless Headphones",
                "price": 24999.00,
                "original_price": 32999.00,
                "currency": "INR",
                "currency_symbol": "₹",
                "image": "/assets/product-headphones.jpg",
                "rating": 4.8,
                "reviews": 324,
                "is_on_sale": True,
                "stock_status": "in_stock",
                "stock_quantity": 50,
                "category": "Electronics",
                "description": "High-quality wireless headphones with noise cancellation and premium sound quality.",
                "features": ["Noise Cancellation", "Bluetooth 5.0", "40hr Battery Life", "Premium Audio"],
                "created_at": "2024-01-15T10:00:00Z",
                "updated_at": "2024-01-15T10:00:00Z"
            },
            {
                "id": "2",
                "name": "Luxury Minimalist Watch",
                "price": 74999.00,
                "original_price": None,
                "currency": "INR",
                "currency_symbol": "₹",
                "image": "/assets/product-watch.jpg",
                "rating": 4.9,
                "reviews": 156,
                "is_on_sale": False,
                "stock_status": "in_stock",
                "stock_quantity": 25,
                "category": "Accessories",
                "description": "Elegant minimalist watch with premium materials and precision engineering.",
                "features": ["Premium Materials", "Swiss Movement", "Water Resistant", "Leather Strap"],
                "created_at": "2024-01-10T14:30:00Z",
                "updated_at": "2024-01-10T14:30:00Z"
            },
            {
                "id": "3",
                "name": "Designer Aviator Sunglasses",
                "price": 16499.00,
                "original_price": 20999.00,
                "currency": "INR",
                "currency_symbol": "₹",
                "image": "/assets/product-sunglasses.jpg",
                "rating": 4.7,
                "reviews": 89,
                "is_on_sale": True,
                "stock_status": "low_stock",
                "stock_quantity": 8,
                "category": "Accessories",
                "description": "Stylish aviator sunglasses with UV protection and premium frame materials.",
                "features": ["UV Protection", "Premium Frames", "Polarized Lenses", "Lightweight Design"],
                "created_at": "2024-01-12T09:15:00Z",
                "updated_at": "2024-01-12T09:15:00Z"
            },
            {
                "id": "4",
                "name": "Premium Wireless Headphones Pro",
                "price": 32999.00,
                "original_price": None,
                "currency": "INR",
                "currency_symbol": "₹",
                "image": "/assets/product-headphones.jpg",
                "rating": 4.9,
                "reviews": 567,
                "is_on_sale": False,
                "stock_status": "in_stock",
                "stock_quantity": 35,
                "category": "Electronics",
                "description": "Professional-grade wireless headphones with advanced audio processing.",
                "features": ["Professional Audio", "Advanced DSP", "50hr Battery", "Premium Build"],
                "created_at": "2024-01-08T16:45:00Z",
                "updated_at": "2024-01-08T16:45:00Z"
            },
            {
                "id": "5",
                "name": "Smart Fitness Watch",
                "price": 41999.00,
                "original_price": 49999.00,
                "currency": "INR",
                "currency_symbol": "₹",
                "image": "/assets/product-watch.jpg",
                "rating": 4.6,
                "reviews": 234,
                "is_on_sale": True,
                "stock_status": "in_stock",
                "stock_quantity": 42,
                "category": "Electronics",
                "description": "Advanced fitness tracking watch with health monitoring and GPS capabilities.",
                "features": ["Health Monitoring", "GPS Tracking", "7-day Battery", "Water Resistant"],
                "created_at": "2024-01-05T11:20:00Z",
                "updated_at": "2024-01-05T11:20:00Z"
            },
            {
                "id": "6",
                "name": "Classic Round Sunglasses",
                "price": 12499.00,
                "original_price": None,
                "currency": "INR",
                "currency_symbol": "₹",
                "image": "/assets/product-sunglasses.jpg",
                "rating": 4.5,
                "reviews": 112,
                "is_on_sale": False,
                "stock_status": "out_of_stock",
                "stock_quantity": 0,
                "category": "Accessories",
                "description": "Timeless round sunglasses with classic design and premium lenses.",
                "features": ["Classic Design", "Premium Lenses", "UV Protection", "Lightweight"],
                "created_at": "2024-01-03T13:10:00Z",
                "updated_at": "2024-01-03T13:10:00Z"
            },
            {
                "id": "7",
                "name": "Wireless Earbuds",
                "price": 18999.00,
                "original_price": 22999.00,
                "currency": "INR",
                "currency_symbol": "₹",
                "image": "/assets/product-headphones.jpg",
                "rating": 4.7,
                "reviews": 445,
                "is_on_sale": True,
                "stock_status": "in_stock",
                "stock_quantity": 60,
                "category": "Electronics",
                "description": "True wireless earbuds with premium sound quality and long battery life.",
                "features": ["True Wireless", "Premium Sound", "Long Battery", "Noise Isolation"],
                "created_at": "2024-01-01T08:30:00Z",
                "updated_at": "2024-01-01T08:30:00Z"
            },
            {
                "id": "8",
                "name": "Smart Home Hub",
                "price": 54999.00,
                "original_price": None,
                "currency": "INR",
                "currency_symbol": "₹",
                "image": "/assets/product-watch.jpg",
                "rating": 4.8,
                "reviews": 178,
                "is_on_sale": False,
                "stock_status": "in_stock",
                "stock_quantity": 20,
                "category": "Electronics",
                "description": "Central hub for controlling all your smart home devices with voice commands.",
                "features": ["Voice Control", "Smart Home Integration", "WiFi 6", "Privacy Focused"],
                "created_at": "2024-01-20T15:00:00Z",
                "updated_at": "2024-01-20T15:00:00Z"
            }
        ]
    
    def get_product_by_id(self, product_id):
        """Get product by ID"""
        for product in self.products:
            if product["id"] == product_id:
                return product
        return None
    
    def search_products(self, query, category=None, min_price=None, max_price=None):
        """Search products with filters"""
        results = []
        query_lower = query.lower() if query else ""
        
        for product in self.products:
            # Text search
            if query and query_lower not in product["name"].lower() and query_lower not in product["description"].lower():
                continue
            
            # Category filter
            if category and product["category"].lower() != category.lower():
                continue
            
            # Price filters
            if min_price is not None and product["price"] < min_price:
                continue
            if max_price is not None and product["price"] > max_price:
                continue
            
            results.append(product)
        
        return results
    
    def update_stock(self, product_id, quantity):
        """Update product stock"""
        product = self.get_product_by_id(product_id)
        if product and product["stock_quantity"] >= quantity:
            product["stock_quantity"] -= quantity
            if product["stock_quantity"] == 0:
                product["stock_status"] = "out_of_stock"
            elif product["stock_quantity"] <= 5:
                product["stock_status"] = "low_stock"
            return True
        return False

# Initialize data store
data_store = DataStore()

# Utility functions
def format_currency(amount, currency="INR"):
    """Format currency amount"""
    if currency == "INR":
        return f"₹{amount:,.2f}"
    return f"${amount:,.2f}"

def validate_email(email):
    """Validate email format"""
    import re
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def generate_order_id():
    """Generate unique order ID"""
    return f"ORD-{datetime.now().strftime('%Y%m%d')}-{uuid.uuid4().hex[:8].upper()}"

# API Routes

@app.route('/')
def index():
    """Serve the main HTML page"""
    return send_from_directory('.', 'index.html')

@app.route('/api/products', methods=['GET'])
def get_products():
    """Get all products with optional filtering"""
    try:
        # Get query parameters
        page = int(request.args.get('page', 1))
        per_page = int(request.args.get('per_page', 10))
        category = request.args.get('category')
        min_price = float(request.args.get('min_price')) if request.args.get('min_price') else None
        max_price = float(request.args.get('max_price')) if request.args.get('max_price') else None
        search = request.args.get('search', '')
        
        # Filter products
        filtered_products = data_store.search_products(search, category, min_price, max_price)
        
        # Pagination
        total_products = len(filtered_products)
        total_pages = (total_products + per_page - 1) // per_page
        start_idx = (page - 1) * per_page
        end_idx = start_idx + per_page
        
        paginated_products = filtered_products[start_idx:end_idx]
        
        response = {
            "success": True,
            "data": {
                "products": paginated_products,
                "pagination": {
                    "current_page": page,
                    "per_page": per_page,
                    "total_products": total_products,
                    "total_pages": total_pages,
                    "has_next": page < total_pages,
                    "has_prev": page > 1
                }
            },
            "message": f"Found {total_products} products"
        }
        
        return jsonify(response), 200
        
    except Exception as e:
        logger.error(f"Error getting products: {str(e)}")
        return jsonify({
            "success": False,
            "error": "Failed to retrieve products",
            "message": str(e)
        }), 500

@app.route('/api/products/<product_id>', methods=['GET'])
def get_product(product_id):
    """Get product by ID"""
    try:
        product = data_store.get_product_by_id(product_id)
        
        if not product:
            return jsonify({
                "success": False,
                "error": "Product not found",
                "message": f"Product with ID {product_id} does not exist"
            }), 404
        
        return jsonify({
            "success": True,
            "data": product,
            "message": "Product retrieved successfully"
        }), 200
        
    except Exception as e:
        logger.error(f"Error getting product {product_id}: {str(e)}")
        return jsonify({
            "success": False,
            "error": "Failed to retrieve product",
            "message": str(e)
        }), 500

@app.route('/api/cart', methods=['GET', 'POST', 'PUT', 'DELETE'])
def cart_operations():
    """Handle cart operations"""
    try:
        if request.method == 'GET':
            # Get cart items
            cart_id = session.get('cart_id')
            if not cart_id or cart_id not in data_store.carts:
                return jsonify({
                    "success": True,
                    "data": {"items": [], "total": 0, "currency": "INR"},
                    "message": "Cart is empty"
                }), 200
            
            cart = data_store.carts[cart_id]
            total = sum(item['price'] * item['quantity'] for item in cart['items'])
            
            return jsonify({
                "success": True,
                "data": {
                    "items": cart['items'],
                    "total": total,
                    "currency": "INR",
                    "formatted_total": format_currency(total)
                },
                "message": "Cart retrieved successfully"
            }), 200
        
        elif request.method == 'POST':
            # Add item to cart
            data = request.get_json()
            product_id = data.get('product_id')
            quantity = int(data.get('quantity', 1))
            
            if not product_id:
                return jsonify({
                    "success": False,
                    "error": "Product ID is required",
                    "message": "Please provide a product ID"
                }), 400
            
            product = data_store.get_product_by_id(product_id)
            if not product:
                return jsonify({
                    "success": False,
                    "error": "Product not found",
                    "message": f"Product with ID {product_id} does not exist"
                }), 404
            
            if product['stock_status'] == 'out_of_stock':
                return jsonify({
                    "success": False,
                    "error": "Product out of stock",
                    "message": "This product is currently out of stock"
                }), 400
            
            if product['stock_quantity'] < quantity:
                return jsonify({
                    "success": False,
                    "error": "Insufficient stock",
                    "message": f"Only {product['stock_quantity']} items available in stock"
                }), 400
            
            # Initialize cart if needed
            cart_id = session.get('cart_id')
            if not cart_id or cart_id not in data_store.carts:
                cart_id = str(uuid.uuid4())
                session['cart_id'] = cart_id
                data_store.carts[cart_id] = {'items': [], 'created_at': datetime.now()}
            
            cart = data_store.carts[cart_id]
            
            # Check if item already exists in cart
            existing_item = None
            for item in cart['items']:
                if item['product_id'] == product_id:
                    existing_item = item
                    break
            
            if existing_item:
                existing_item['quantity'] += quantity
            else:
                cart['items'].append({
                    'product_id': product_id,
                    'name': product['name'],
                    'price': product['price'],
                    'image': product['image'],
                    'quantity': quantity,
                    'currency': product['currency'],
                    'currency_symbol': product['currency_symbol']
                })
            
            # Calculate total
            total = sum(item['price'] * item['quantity'] for item in cart['items'])
            
            return jsonify({
                "success": True,
                "data": {
                    "message": f"{product['name']} added to cart",
                    "cart_total": total,
                    "formatted_total": format_currency(total),
                    "items_count": len(cart['items'])
                },
                "message": "Item added to cart successfully"
            }), 200
        
        elif request.method == 'PUT':
            # Update cart item quantity
            data = request.get_json()
            product_id = data.get('product_id')
            quantity = int(data.get('quantity', 1))
            
            cart_id = session.get('cart_id')
            if not cart_id or cart_id not in data_store.carts:
                return jsonify({
                    "success": False,
                    "error": "Cart not found",
                    "message": "No active cart found"
                }), 404
            
            cart = data_store.carts[cart_id]
            
            # Find and update item
            for item in cart['items']:
                if item['product_id'] == product_id:
                    if quantity <= 0:
                        cart['items'].remove(item)
                    else:
                        item['quantity'] = quantity
                    break
            
            total = sum(item['price'] * item['quantity'] for item in cart['items'])
            
            return jsonify({
                "success": True,
                "data": {
                    "message": "Cart updated successfully",
                    "cart_total": total,
                    "formatted_total": format_currency(total),
                    "items_count": len(cart['items'])
                },
                "message": "Cart updated successfully"
            }), 200
        
        elif request.method == 'DELETE':
            # Remove item from cart
            data = request.get_json()
            product_id = data.get('product_id')
            
            cart_id = session.get('cart_id')
            if not cart_id or cart_id not in data_store.carts:
                return jsonify({
                    "success": False,
                    "error": "Cart not found",
                    "message": "No active cart found"
                }), 404
            
            cart = data_store.carts[cart_id]
            
            # Remove item
            cart['items'] = [item for item in cart['items'] if item['product_id'] != product_id]
            
            total = sum(item['price'] * item['quantity'] for item in cart['items'])
            
            return jsonify({
                "success": True,
                "data": {
                    "message": "Item removed from cart",
                    "cart_total": total,
                    "formatted_total": format_currency(total),
                    "items_count": len(cart['items'])
                },
                "message": "Item removed from cart successfully"
            }), 200
            
    except Exception as e:
        logger.error(f"Error in cart operations: {str(e)}")
        return jsonify({
            "success": False,
            "error": "Cart operation failed",
            "message": str(e)
        }), 500

@app.route('/api/checkout', methods=['POST'])
def checkout():
    """Process checkout and create order"""
    try:
        data = request.get_json()
        cart_id = session.get('cart_id')
        
        if not cart_id or cart_id not in data_store.carts:
            return jsonify({
                "success": False,
                "error": "Cart not found",
                "message": "No active cart found"
            }), 404
        
        cart = data_store.carts[cart_id]
        
        if not cart['items']:
            return jsonify({
                "success": False,
                "error": "Empty cart",
                "message": "Cannot checkout with an empty cart"
            }), 400
        
        # Validate stock availability
        for item in cart['items']:
            product = data_store.get_product_by_id(item['product_id'])
            if not product or product['stock_quantity'] < item['quantity']:
                return jsonify({
                    "success": False,
                    "error": "Insufficient stock",
                    "message": f"Insufficient stock for {item['name']}"
                }), 400
        
        # Create order
        order_id = generate_order_id()
        order = {
            'id': order_id,
            'user_id': session.get('user_id', 'guest'),
            'items': cart['items'].copy(),
            'total': sum(item['price'] * item['quantity'] for item in cart['items']),
            'currency': 'INR',
            'currency_symbol': '₹',
            'status': 'pending',
            'created_at': datetime.now().isoformat(),
            'updated_at': datetime.now().isoformat()
        }
        
        # Update stock
        for item in cart['items']:
            data_store.update_stock(item['product_id'], item['quantity'])
        
        # Store order
        data_store.orders[order_id] = order
        
        # Clear cart
        del data_store.carts[cart_id]
        session.pop('cart_id', None)
        
        return jsonify({
            "success": True,
            "data": {
                "order_id": order_id,
                "total": order['total'],
                "formatted_total": format_currency(order['total']),
                "message": "Order placed successfully"
            },
            "message": "Checkout completed successfully"
        }), 200
        
    except Exception as e:
        logger.error(f"Error in checkout: {str(e)}")
        return jsonify({
            "success": False,
            "error": "Checkout failed",
            "message": str(e)
        }), 500

@app.route('/api/newsletter', methods=['POST'])
def subscribe_newsletter():
    """Subscribe to newsletter"""
    try:
        data = request.get_json()
        email = data.get('email', '').strip()
        
        if not email:
            return jsonify({
                "success": False,
                "error": "Email required",
                "message": "Please provide an email address"
            }), 400
        
        if not validate_email(email):
            return jsonify({
                "success": False,
                "error": "Invalid email",
                "message": "Please provide a valid email address"
            }), 400
        
        # In a real application, you would save this to a database
        # and send a confirmation email
        
        return jsonify({
            "success": True,
            "data": {
                "email": email,
                "message": "Successfully subscribed to newsletter"
            },
            "message": "Newsletter subscription successful"
        }), 200
        
    except Exception as e:
        logger.error(f"Error in newsletter subscription: {str(e)}")
        return jsonify({
            "success": False,
            "error": "Subscription failed",
            "message": str(e)
        }), 500

@app.route('/api/categories', methods=['GET'])
def get_categories():
    """Get all product categories"""
    try:
        categories = list(set(product['category'] for product in data_store.products))
        
        return jsonify({
            "success": True,
            "data": categories,
            "message": f"Found {len(categories)} categories"
        }), 200
        
    except Exception as e:
        logger.error(f"Error getting categories: {str(e)}")
        return jsonify({
            "success": False,
            "error": "Failed to retrieve categories",
            "message": str(e)
        }), 500

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get application statistics"""
    try:
        total_products = len(data_store.products)
        total_orders = len(data_store.orders)
        total_revenue = sum(order['total'] for order in data_store.orders.values())
        
        # Category distribution
        category_counts = {}
        for product in data_store.products:
            category = product['category']
            category_counts[category] = category_counts.get(category, 0) + 1
        
        stats = {
            "total_products": total_products,
            "total_orders": total_orders,
            "total_revenue": total_revenue,
            "formatted_revenue": format_currency(total_revenue),
            "category_distribution": category_counts,
            "currency": "INR"
        }
        
        return jsonify({
            "success": True,
            "data": stats,
            "message": "Statistics retrieved successfully"
        }), 200
        
    except Exception as e:
        logger.error(f"Error getting stats: {str(e)}")
        return jsonify({
            "success": False,
            "error": "Failed to retrieve statistics",
            "message": str(e)
        }), 500

@app.route('/assets/<path:filename>')
def serve_assets(filename):
    return send_from_directory('src/assets', filename)

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({
        "success": False,
        "error": "Not Found",
        "message": "The requested resource was not found"
    }), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({
        "success": False,
        "error": "Internal Server Error",
        "message": "An internal server error occurred"
    }), 500

if __name__ == '__main__':
    print("🚀 Starting CartConquer E-commerce Backend Server...")
    print("📍 Server will be available at: http://localhost:5000")
    print("💰 Currency: Indian Rupees (₹)")
    print("🛍️  Products loaded:", len(data_store.products))
    print("=" * 50)
    
    app.run(debug=True, host='0.0.0.0', port=5000)
