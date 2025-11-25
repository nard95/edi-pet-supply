import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productsAPI } from '../../api/products';
import ProductGrid from '../../components/products/ProductGrid';
import Button from '../../components/common/Button';
import { ArrowRight, Package, Shield, Truck } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

 // In src/pages/customer/Home.jsx
const fetchFeaturedProducts = async () => {
  try {
    const response = await productsAPI.getAll({ is_featured: 1, per_page: 8 });
    // Make sure this line is correct:
    setFeaturedProducts(response.data.data.data);
  } catch (error) {
    console.error('Failed to fetch products:', error);
  } finally {
    setLoading(false);
  }
};

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Everything Your Pet Needs
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Quality supplies for dogs, cats, birds, and more
            </p>
            <div className="flex justify-center space-x-4">
              <Button size="lg" variant="secondary" onClick={() => navigate('/products')}>
                Shop Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
              <p className="text-gray-600">
                Thousands of products for all types of pets
              </p>
            </div>
            <div className="text-center">
              <div className="bg-secondary-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600">
                Only the best products for your beloved pets
              </p>
            </div>
            <div className="text-center">
              <div className="bg-accent-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Quick and reliable shipping to your doorstep
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-gray-600">Check out our most popular items</p>
          </div>
          <ProductGrid products={featuredProducts} loading={loading} />
          <div className="text-center mt-8">
            <Button variant="outline" onClick={() => navigate('/products')}>
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Shop by Pet Type
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Dog', 'Cat', 'Bird', 'Fish'].map((pet) => (
              <button
                key={pet}
                onClick={() => navigate(`/products?pet_type=${pet.toLowerCase()}`)}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition text-center"
              >
                <div className="text-4xl mb-3">
                  {pet === 'Dog' && '🐕'}
                  {pet === 'Cat' && '🐈'}
                  {pet === 'Bird' && '🦜'}
                  {pet === 'Fish' && '🐠'}
                </div>
                <h3 className="font-semibold text-lg">{pet} Supplies</h3>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;