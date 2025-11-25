import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Package } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import Button from './Button';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  const { getCartCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Package className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-gray-900">Pet Supply Store</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/products" className="text-gray-700 hover:text-primary transition">
              Products
            </Link>
            
            {isAuthenticated ? (
              <>
                {(user?.role === 'admin' || user?.role === 'staff') && (
                  <>
                    <Link to="/admin/dashboard" className="text-gray-700 hover:text-primary transition">
                      Dashboard
                    </Link>
                    <Link to="/admin/products" className="text-gray-700 hover:text-primary transition">
                      Manage Products
                    </Link>
                    <Link to="/admin/categories" className="text-gray-700 hover:text-primary transition">
                      Categories
                    </Link>
                    <Link to="/admin/orders" className="text-gray-700 hover:text-primary transition">
                      Manage Orders
                    </Link>
                    
                    {user?.role === 'admin' && (
                      <Link to="/admin/users" className="text-gray-700 hover:text-primary transition">
                        Users
                      </Link>
                    )}
                  </>
                )}

                {user?.role === 'customer' && (
                  <>
                    <Link to="/orders" className="text-gray-700 hover:text-primary transition">
                      My Orders
                    </Link>
                    
                    {/* ✅ ADDED PROFILE LINK */}
                    <Link to="/profile" className="text-gray-700 hover:text-primary transition">
                      Profile
                    </Link>
                    
                    <Link to="/cart" className="relative">
                      <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-primary transition" />
                      {getCartCount() > 0 && (
                        <span className="absolute -top-2 -right-2 bg-accent text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                          {getCartCount()}
                        </span>
                      )}
                    </Link>
                  </>
                )}

                <div className="flex items-center space-x-2">
                  <User className="w-6 h-6" />
                  <span className="text-sm">{user?.name}</span>
                  <Button variant="ghost" size="sm" onClick={handleLogout}>
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Button variant="ghost" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button onClick={() => navigate('/register')}>
                  Sign Up
                </Button>
              </div>
            )}
          </div>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <Link to="/products" className="text-gray-700 hover:text-primary transition">
                Products
              </Link>
              {isAuthenticated ? (
                <>
                  {user?.role === 'customer' && (
                    <>
                      <Link to="/orders" className="text-gray-700 hover:text-primary transition">
                        My Orders
                      </Link>
                      
                      {/* ✅ ADDED PROFILE LINK FOR MOBILE */}
                      <Link to="/profile" className="text-gray-700 hover:text-primary transition">
                        Profile
                      </Link>
                      
                      <Link to="/cart" className="text-gray-700 hover:text-primary transition">
                        Cart ({getCartCount()})
                      </Link>
                    </>
                  )}
                  {(user?.role === 'admin' || user?.role === 'staff') && (
                    <>
                      <Link to="/admin/dashboard" className="text-gray-700 hover:text-primary transition">
                        Dashboard
                      </Link>
                      <Link to="/admin/products" className="text-gray-700 hover:text-primary transition">
                        Products
                      </Link>
                      <Link to="/admin/categories" className="text-gray-700 hover:text-primary transition">
                        Categories
                      </Link>
                      <Link to="/admin/orders" className="text-gray-700 hover:text-primary transition">
                        Orders
                      </Link>
                      
                      {user?.role === 'admin' && (
                        <Link to="/admin/users" className="text-gray-700 hover:text-primary transition">
                          Users
                        </Link>
                      )}
                    </>
                  )}
                  <button onClick={handleLogout} className="text-left text-gray-700 hover:text-primary transition">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-700 hover:text-primary transition">
                    Login
                  </Link>
                  <Link to="/register" className="text-gray-700 hover:text-primary transition">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;  