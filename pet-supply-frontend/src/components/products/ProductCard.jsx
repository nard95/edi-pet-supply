import { ShoppingCart, Eye } from 'lucide-react';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import Button from '../common/Button';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addItem } = useContext(CartContext);

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    try {
      await addItem(product.id, 1);
      alert('Added to cart!');
    } catch (error) {
      alert('Failed to add to cart');
    }
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
      onClick={() => navigate(`/products/${product.id}`)}
    >
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        {product.image ? (
          <img 
            src={product.image_url} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        {product.is_featured && (
          <span className="absolute top-2 right-2 bg-accent text-white px-2 py-1 rounded-full text-xs font-semibold">
            Featured
          </span>
        )}
        {product.stock_quantity <= 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            Out of Stock
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900 mb-1 truncate">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mb-2">{product.category?.name}</p>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary">
              ₱{parseFloat(product.price).toFixed(2)}
            </span>
            <p className="text-xs text-gray-500">
              Stock: {product.stock_quantity}
            </p>
          </div>

          <div className="flex space-x-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/products/${product.id}`);
              }}
            >
              <Eye className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              onClick={handleAddToCart}
              disabled={product.stock_quantity <= 0}
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;