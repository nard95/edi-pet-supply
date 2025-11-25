<?php

namespace App\Services;

use App\Models\Order;
use SimpleSoftwareIO\QrCode\Facades\QrCode;
use Illuminate\Support\Facades\Storage;

class QRCodeService
{
    public function generateOrderQR(Order $order)
    {
        $qrData = json_encode([
            'order_number' => $order->order_number,
            'total' => $order->total,
            'date' => $order->created_at->format('Y-m-d H:i:s'),
            'customer' => $order->user->name,
        ]);

        $filename = 'qr-' . $order->order_number . '.png';
        $path = 'qrcodes/' . $filename;

        // Generate QR code
        $qrCode = QrCode::format('png')
            ->size(300)
            ->errorCorrection('H')
            ->generate($qrData);

        Storage::disk('public')->put($path, $qrCode);

        return $filename;
    }

    public function deleteOrderQR($filename)
    {
        if ($filename && Storage::disk('public')->exists('qrcodes/' . $filename)) {
            Storage::disk('public')->delete('qrcodes/' . $filename);
        }
    }
}