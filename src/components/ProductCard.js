import React from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="h-48 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-contain p-4"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 h-14">
          {product.title}
        </h3>
        <p className="text-gray-600 mb-2 capitalize">{product.category}</p>
        <div className="flex justify-between items-center mb-4">
          <p className="text-xl font-bold text-indigo-600">${product.price}</p>
          <div className="flex items-center">
            <span className="text-yellow-500">★</span>
            <span className="text-gray-600 ml-1">{product.rating?.rate || '4.5'}</span>
          </div>
        </div>
        <button
          onClick={handleAddToCart}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 transition-colors duration-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;