<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = [
        'user_id',
        'order_number',
        'status',
        'payment_method',
        'payment_status',
        'subtotal',
        'tax',
        'discount',
        'shipping_fee',
        'total',
        'notes',
        'qr_code',
        'shipping_address',
        'billing_address',
        'processed_by',
        'completed_at',
        'cancelled_at',
    ];

    protected $casts = [
        'subtotal' => 'decimal:2',
        'tax' => 'decimal:2',
        'discount' => 'decimal:2',
        'shipping_fee' => 'decimal:2',
        'total' => 'decimal:2',
        'completed_at' => 'datetime',
        'cancelled_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function processor()
    {
        return $this->belongsTo(User::class, 'processed_by');
    }

    public function getQrCodeUrlAttribute()
    {
        return $this->qr_code ? asset('storage/qrcodes/' . $this->qr_code) : null;
    }

    public static function generateOrderNumber()
    {
        $prefix = 'PS-' . date('Ymd');
        $lastOrder = self::where('order_number', 'like', $prefix . '%')
            ->latest()
            ->first();
        
        if (!$lastOrder) {
            return $prefix . '-0001';
        }

        $lastNumber = (int) substr($lastOrder->order_number, -4);
        return $prefix . '-' . str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);
    }
}
