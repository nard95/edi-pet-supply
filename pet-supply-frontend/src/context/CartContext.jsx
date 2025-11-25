import { createContext, useState, useEffect, useContext } from 'react';
import { cartAPI } from '../api/cart';
import { AuthContext } from './AuthContext';

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.get();
      setCart(response.data.data);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (productId, quantity = 1) => {
    const response = await cartAPI.addItem(productId, quantity);
    setCart(response.data.data);
  };

  const updateItem = async (itemId, quantity) => {
    const response = await cartAPI.updateItem(itemId, quantity);
    setCart(response.data.data);
  };

  const removeItem = async (itemId) => {
    const response = await cartAPI.removeItem(itemId);
    setCart(response.data.data);
  };

  const clearCart = async () => {
    await cartAPI.clear();
    setCart({ items: [] });
  };

  const getCartCount = () => {
    return cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  };

  const getCartTotal = () => {
    return cart?.items?.reduce(
      (sum, item) => sum + (item.product.price * item.quantity), 
      0
    ) || 0;
  };

  return (
    <CartContext.Provider value={{
      cart,
      loading,
      fetchCart,
      addItem,
      updateItem,
      removeItem,
      clearCart,
      getCartCount,
      getCartTotal,
    }}>
      {children}
    </CartContext.Provider>
  );
};