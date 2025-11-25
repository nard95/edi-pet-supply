import { useState, useEffect } from 'react';
import { analyticsAPI } from '../../api/analytics';
import StatsCard from '../../components/dashboard/StatsCard';
import SalesChart from '../../components/dashboard/SalesChart';
import { DollarSign, ShoppingBag, Users, Package, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ ADD THIS HELPER FUNCTION
  const formatCurrency = (value) => {
    return parseFloat(value || 0).toFixed(2);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [dashboardRes, salesRes] = await Promise.all([
        analyticsAPI.getDashboard(),
        analyticsAPI.getSalesChart({ period: 'daily' }),
      ]);

      setStats(dashboardRes.data.data.summary);
      setSalesData(salesRes.data.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Analytics Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Revenue"
            value={`₱${formatCurrency(stats?.total_revenue)}`}
            icon={DollarSign}
            color="primary"
          />
          <StatsCard
            title="Total Orders"
            value={stats?.total_orders || 0}
            icon={ShoppingBag}
            color="secondary"
          />
          <StatsCard
            title="Total Customers"
            value={stats?.total_customers || 0}
            icon={Users}
            color="accent"
          />
          <StatsCard
            title="Low Stock Items"
            value={stats?.low_stock_products || 0}
            icon={AlertTriangle}
            color="danger"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <SalesChart data={salesData} />
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Average Order Value</span>
                <span className="text-xl font-bold text-primary">
                  ₱{formatCurrency(stats?.average_order_value)}
                </span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Total Products</span>
                <span className="text-xl font-bold text-secondary">
                  {stats?.total_products || 0}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;