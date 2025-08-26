"""
Configuration file for CartConquer E-commerce Application
"""

import os
from datetime import timedelta

class Config:
    """Base configuration class"""
    
    # Flask Configuration
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'cartconquer-secret-key-2024'
    DEBUG = False
    TESTING = False
    
    # Session Configuration
    SESSION_TYPE = 'filesystem'
    PERMANENT_SESSION_LIFETIME = timedelta(days=7)
    
    # CORS Configuration
    CORS_HEADERS = 'Content-Type'
    
    # Application Configuration
    APP_NAME = 'CartConquer'
    APP_VERSION = '1.0.0'
    CURRENCY = 'INR'
    CURRENCY_SYMBOL = '₹'
    
    # Product Configuration
    PRODUCTS_PER_PAGE = 10
    MAX_CART_ITEMS = 50
    
    # Contact Information
    CONTACT_EMAIL = 'support@cartconquer.com'
    CONTACT_PHONE = '+91 (555) 123-4567'
    CONTACT_ADDRESS = '123 Commerce St, Mumbai, Maharashtra 400001'

class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True
    DEVELOPMENT = True
    
class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False
    DEVELOPMENT = False
    
    # Override with environment variables in production
    SECRET_KEY = os.environ.get('SECRET_KEY')
    
class TestingConfig(Config):
    """Testing configuration"""
    TESTING = True
    DEBUG = True
    WTF_CSRF_ENABLED = False

# Configuration dictionary
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig,
    'default': DevelopmentConfig
}

def get_config(config_name=None):
    """Get configuration based on environment"""
    if config_name is None:
        config_name = os.environ.get('FLASK_ENV', 'default')
    
    return config.get(config_name, config['default'])
