import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value);
    updateQuantity(item.id, newQuantity);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="flex items-center border-b border-gray-200 py-4">
      <div className="flex-shrink-0">
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-20 h-20 object-contain"
        />
      </div>
      <div className="ml-4 flex-grow">
        <h3 className="text-lg font-medium text-gray-800 line-clamp-2">
          {item.title}
        </h3>
        <p className="text-gray-600">${item.price}</p>
      </div>
      <div className="flex items-center">
        <select 
          value={item.quantity} 
          onChange={handleQuantityChange}
          className="border rounded py-1 px-2 mr-2"
        >
          {[...Array(10)].map((_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
        <button 
          onClick={handleRemove}
          className="text-red-500 hover:text-red-700"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;