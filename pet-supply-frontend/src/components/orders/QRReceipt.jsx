import { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Printer } from 'lucide-react';
import Button from '../common/Button';

const QRReceipt = ({ order }) => {
  const receiptRef = useRef(null);

  const handleDownload = () => {
    const canvas = document.getElementById('qr-code-canvas');
    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `receipt-${order.order_number}.png`;
    link.href = pngUrl;
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  const qrData = JSON.stringify({
    order_number: order.order_number,
    total: parseFloat(order.total).toFixed(2),
    date: new Date(order.created_at).toLocaleString(),
    customer: order.user?.name,
  });

  return (
    <div className="max-w-2xl mx-auto">
      <div ref={receiptRef} className="bg-white p-8 rounded-lg shadow-lg print:shadow-none">
        {/* Header */}
        <div className="text-center mb-6 border-b pb-4">
          <h1 className="text-2xl font-bold text-gray-900">Pet Supply Store</h1>
          <p className="text-gray-600">Official Receipt</p>
        </div>

        {/* Order Details */}
        <div className="mb-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600">Order Number</p>
              <p className="font-semibold">{order.order_number}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Date</p>
              <p className="font-semibold">
                {new Date(order.created_at).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Customer</p>
              <p className="font-semibold">{order.user?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Payment Method</p>
              <p className="font-semibold capitalize">{order.payment_method}</p>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="mb-6">
          <table className="w-full">
            <thead className="border-b">
              <tr>
                <th className="text-left py-2">Item</th>
                <th className="text-center py-2">Qty</th>
                <th className="text-right py-2">Price</th>
                <th className="text-right py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items?.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="py-2">{item.product_name}</td>
                  <td className="text-center py-2">{item.quantity}</td>
                  <td className="text-right py-2">₱{parseFloat(item.unit_price).toFixed(2)}</td>
                  <td className="text-right py-2">₱{parseFloat(item.subtotal).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="mb-6 space-y-2">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>₱{parseFloat(order.subtotal).toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Tax (12%)</span>
            <span>₱{parseFloat(order.tax).toFixed(2)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>-₱{parseFloat(order.discount).toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-lg font-bold border-t pt-2">
            <span>Total</span>
            <span className="text-primary">₱{parseFloat(order.total).toFixed(2)}</span>
          </div>
        </div>

        {/* QR Code */}
        <div className="text-center mb-6">
          <QRCodeCanvas
            id="qr-code-canvas"
            value={qrData}
            size={200}
            level="H"
            className="mx-auto"
          />
          <p className="text-xs text-gray-500 mt-2">Scan for order verification</p>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-600 border-t pt-4">
          <p>Thank you for shopping with us!</p>
          <p>For inquiries, contact support@petsupply.com</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-center space-x-4 mt-6 print:hidden">
        <Button variant="outline" onClick={handleDownload}>
          <Download className="w-4 h-4 mr-2" />
          Download
        </Button>
        <Button variant="outline" onClick={handlePrint}>
          <Printer className="w-4 h-4 mr-2" />
          Print
        </Button>
      </div>
    </div>
  );
};

export default QRReceipt;