import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ordersAPI } from '../../api/orders';
import QRReceipt from '../../components/orders/QRReceipt';
import Button from '../../components/common/Button';
import { CheckCircle, Home } from 'lucide-react';

const OrderSuccess = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('OrderSuccess - Order ID from URL:', id); // DEBUG
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      console.log('Fetching order:', id); // DEBUG
      const response = await ordersAPI.getById(id);
      console.log('Order response:', response.data); // DEBUG
      setOrder(response.data.data);
    } catch (error) {
      console.error('Failed to fetch order:', error);
      console.error('Error details:', error.response?.data); // DEBUG
    } finally {
      setLoading(false);
    }
  };

  console.log('Current state - loading:', loading, 'order:', order); // DEBUG

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">Order not found</p>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 rounded-full p-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
          <p className="text-gray-600">
            Your order <span className="font-semibold">{order.order_number}</span> has been confirmed
          </p>
        </div>

        {/* QR Receipt */}
        <QRReceipt order={order} />

        {/* Actions */}
        <div className="flex justify-center space-x-4 mt-8">
          <Button variant="outline" onClick={() => navigate('/')}>
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          <Button onClick={() => navigate('/orders')}>
            View My Orders
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;