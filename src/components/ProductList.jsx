import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../redux/CartSlice';

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  // Create a Set of added product IDs based on cart items
  const addedItems = new Set(cartItems.map(item => item.id));

  // Product data organized by categories
  const productCategories = {
    'Indoor Plants': [
      {
        id: 1,
        name: 'Monstera Deliciosa',
        price: 29.99,
        category: 'Indoor Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Ccircle cx="100" cy="100" r="60" fill="%234CAF50"/%3E%3Cpath d="M100,60 Q120,70 120,90 Q110,95 100,90 Q90,95 80,90 Q80,70 100,60" fill="%2366BB6A"/%3E%3C/svg%3E'
      },
      {
        id: 2,
        name: 'Pothos Golden',
        price: 19.99,
        category: 'Indoor Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Cpath d="M50,150 Q60,100 80,80 Q100,60 120,80 Q140,100 150,150" stroke="%23DAA520" stroke-width="8" fill="none"/%3E%3C/svg%3E'
      },
      {
        id: 3,
        name: 'Snake Plant',
        price: 24.99,
        category: 'Indoor Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Crect x="80" y="40" width="15" height="120" fill="%23558B2F"/%3E%3Crect x="55" y="60" width="15" height="100" fill="%2366BB6A"/%3E%3Crect x="130" y="50" width="15" height="110" fill="%2366BB6A"/%3E%3C/svg%3E'
      },
      {
        id: 4,
        name: 'Fiddle Leaf Fig',
        price: 34.99,
        category: 'Indoor Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Cellipse cx="100" cy="80" rx="25" ry="35" fill="%234CAF50"/%3E%3Cellipse cx="100" cy="130" rx="30" ry="40" fill="%2366BB6A"/%3E%3C/svg%3E'
      },
      {
        id: 5,
        name: 'Rubber Plant',
        price: 27.99,
        category: 'Indoor Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Cellipse cx="100" cy="100" rx="35" ry="50" fill="%23388E3C"/%3E%3Ccircle cx="85" cy="70" r="12" fill="%2366BB6A"/%3E%3Ccircle cx="115" cy="75" r="12" fill="%2366BB6A"/%3E%3C/svg%3E'
      },
      {
        id: 6,
        name: 'Philodendron',
        price: 22.99,
        category: 'Indoor Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Cpath d="M100,160 Q80,120 90,80 Q100,60 110,80 Q120,120 100,160" fill="%234CAF50"/%3E%3Ccircle cx="100" cy="70" r="15" fill="%2366BB6A"/%3E%3C/svg%3E'
      }
    ],
    'Succulents': [
      {
        id: 7,
        name: 'Aloe Vera',
        price: 14.99,
        category: 'Succulents',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Cpolygon points="100,50 130,140 100,160 70,140" fill="%23A5D6A7"/%3E%3Cpolygon points="100,70 120,130 100,145 80,130" fill="%238BC34A"/%3E%3C/svg%3E'
      },
      {
        id: 8,
        name: 'Jade Plant',
        price: 16.99,
        category: 'Succulents',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Ccircle cx="100" cy="100" r="50" fill="%2366BB6A"/%3E%3Ccircle cx="75" cy="75" r="20" fill="%234CAF50"/%3E%3Ccircle cx="125" cy="75" r="20" fill="%234CAF50"/%3E%3C/svg%3E'
      },
      {
        id: 9,
        name: 'Echeveria',
        price: 12.99,
        category: 'Succulents',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Ccircle cx="100" cy="100" r="45" fill="%23EC407A"/%3E%3Ccircle cx="100" cy="85" r="15" fill="%23F06292"/%3E%3Ccircle cx="85" cy="100" r="15" fill="%23F06292"/%3E%3Ccircle cx="115" cy="100" r="15" fill="%23F06292"/%3E%3C/svg%3E'
      },
      {
        id: 10,
        name: 'Sedum',
        price: 10.99,
        category: 'Succulents',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Ccircle cx="100" cy="90" r="12" fill="%239CCC65"/%3E%3Ccircle cx="85" cy="105" r="12" fill="%239CCC65"/%3E%3Ccircle cx="115" cy="105" r="12" fill="%239CCC65"/%3E%3Ccircle cx="100" cy="120" r="12" fill="%239CCC65"/%3E%3C/svg%3E'
      },
      {
        id: 11,
        name: 'Cactus Mix',
        price: 13.99,
        category: 'Succulents',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Ccircle cx="100" cy="100" r="40" fill="%238BC34A"/%3E%3Cpolygon points="100,65 105,80 100,95 95,80" fill="%23558B2F"/%3E%3Cpolygon points="75,100 90,105 75,115 70,110" fill="%23558B2F"/%3E%3C/svg%3E'
      },
      {
        id: 12,
        name: 'Kalanchoe',
        price: 11.99,
        category: 'Succulents',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Ccircle cx="100" cy="100" r="35" fill="%23FDD835"/%3E%3Ccircle cx="90" cy="90" r="8" fill="%23F57F17"/%3E%3Ccircle cx="110" cy="90" r="8" fill="%23F57F17"/%3E%3Ccircle cx="100" cy="110" r="8" fill="%23F57F17"/%3E%3C/svg%3E'
      }
    ],
    'Flowering Plants': [
      {
        id: 13,
        name: 'Orchid',
        price: 39.99,
        category: 'Flowering Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Ccircle cx="100" cy="80" r="20" fill="%23E91E63"/%3E%3Cpath d="M100,100 L85,140 L115,140 Z" fill="%236A1B9A"/%3E%3Ccircle cx="70" cy="100" r="10" fill="%23E91E63"/%3E%3Ccircle cx="130" cy="100" r="10" fill="%23E91E63"/%3E%3C/svg%3E'
      },
      {
        id: 14,
        name: 'African Violet',
        price: 17.99,
        category: 'Flowering Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Ccircle cx="100" cy="100" r="45" fill="%2366BB6A"/%3E%3Ccircle cx="100" cy="100" r="30" fill="%239C27B0"/%3E%3Ccircle cx="95" cy="95" r="8" fill="%23E91E63"/%3E%3Ccircle cx="105" cy="95" r="8" fill="%23E91E63"/%3E%3C/svg%3E'
      },
      {
        id: 15,
        name: 'Anthurium',
        price: 32.99,
        category: 'Flowering Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Cpath d="M100,60 L140,140 L60,140 Z" fill="%23FF6B6B"/%3E%3Cpath d="M100,80 L130,140 L70,140 Z" fill="%23FFB6C1"/%3E%3C/svg%3E'
      },
      {
        id: 16,
        name: 'Bougainvillea',
        price: 26.99,
        category: 'Flowering Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Cpolygon points="100,60 140,100 100,140 60,100" fill="%23FF6B9D"/%3E%3Ccircle cx="100" cy="100" r="20" fill="%23FDD835"/%3E%3C/svg%3E'
      },
      {
        id: 17,
        name: 'Geranium',
        price: 21.99,
        category: 'Flowering Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Ccircle cx="100" cy="80" r="35" fill="%23FF7043"/%3E%3Ccircle cx="80" cy="90" r="12" fill="%23FF5722"/%3E%3Ccircle cx="120" cy="90" r="12" fill="%23FF5722"/%3E%3Ccircle cx="100" cy="110" r="12" fill="%23FF5722"/%3E%3C/svg%3E'
      },
      {
        id: 18,
        name: 'Petunia',
        price: 15.99,
        category: 'Flowering Plants',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23E8F5E9" width="200" height="200"/%3E%3Ccircle cx="100" cy="100" r="40" fill="%23BA68C8"/%3E%3Ccircle cx="90" cy="90" r="10" fill="%23FF69B4"/%3E%3Ccircle cx="110" cy="90" r="10" fill="%23FF69B4"/%3E%3Ccircle cx="100" cy="110" r="10" fill="%23FF69B4"/%3E%3C/svg%3E'
      }
    ]
  };

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
  };

  return (
    <div className="products-page">
      <div className="container">
        <h1 className="page-title">🌿 Plant Shop - Product Listing</h1>

        <div className="products-container">
          {Object.entries(productCategories).map(([category, products]) => (
            <div key={category} className="category-section">
              <h2 className="category-title">{category}</h2>
              <div className="products-grid">
                {products.map(product => (
                  <div key={product.id} className="product-card">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-image"
                    />
                    <div className="product-info">
                      <h3 className="product-name">{product.name}</h3>
                      <p className="product-price">${product.price.toFixed(2)}</p>
                      <button
                        className="add-to-cart-btn"
                        onClick={() => handleAddToCart(product)}
                        disabled={addedItems.has(product.id)}
                      >
                        {addedItems.has(product.id) ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
