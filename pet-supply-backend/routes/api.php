<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\ProductController;
use App\Http\Controllers\API\OrderController;
use App\Http\Controllers\API\CartController;
use App\Http\Controllers\API\CategoryController;
use App\Http\Controllers\API\AnalyticsController;
use App\Http\Controllers\API\UserController;

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Products (public read)
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);

// Categories (public read)
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/categories/{id}', [CategoryController::class, 'show']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // ✅ PROFILE ROUTES (All authenticated users)
    Route::get('/profile', [UserController::class, 'profile']);
    Route::put('/profile', [UserController::class, 'updateProfile']);
    Route::put('/profile/password', [UserController::class, 'changePassword']);

    // Cart
    Route::prefix('cart')->group(function () {
        Route::get('/', [CartController::class, 'index']);
        Route::post('/items', [CartController::class, 'addItem']);
        Route::put('/items/{id}', [CartController::class, 'updateItem']);
        Route::delete('/items/{id}', [CartController::class, 'removeItem']);
        Route::delete('/clear', [CartController::class, 'clear']);
    });

    // Orders
    Route::prefix('orders')->group(function () {
        Route::get('/', [OrderController::class, 'index']);
        Route::get('/{id}', [OrderController::class, 'show']);
        Route::post('/', [OrderController::class, 'store']);
        
        // Cancel Order (Customer can cancel their own pending orders)
        Route::post('/{id}/cancel', [OrderController::class, 'cancel']);
    });

    // Admin & Staff routes
    Route::middleware(['check.role:admin,staff'])->group(function () {
        // Products Management
        Route::post('/products', [ProductController::class, 'store']);
        Route::put('/products/{id}', [ProductController::class, 'update']);
        Route::post('/products/{id}', [ProductController::class, 'update']); // For FormData
        Route::delete('/products/{id}', [ProductController::class, 'destroy']);
        Route::get('/products/low-stock', [ProductController::class, 'lowStock']);

        // Order Management
        Route::put('/orders/{id}/status', [OrderController::class, 'updateStatus']);

        // Categories Management
        Route::post('/categories', [CategoryController::class, 'store']);
        Route::put('/categories/{id}', [CategoryController::class, 'update']);
        Route::post('/categories/{id}', [CategoryController::class, 'update']); // For FormData
        Route::delete('/categories/{id}', [CategoryController::class, 'destroy']);
    });

    // Admin only routes
    Route::middleware(['check.role:admin'])->group(function () {
        // Analytics
        Route::prefix('analytics')->group(function () {
            Route::get('/dashboard', [AnalyticsController::class, 'dashboard']);
            Route::get('/sales-chart', [AnalyticsController::class, 'salesChart']);
            Route::get('/top-products', [AnalyticsController::class, 'topProducts']);
            Route::get('/revenue-by-category', [AnalyticsController::class, 'revenueByCategory']);
            Route::get('/order-status', [AnalyticsController::class, 'orderStatusDistribution']);
        });

        // USER MANAGEMENT ROUTES
        Route::prefix('users')->group(function () {
            Route::get('/', [UserController::class, 'index']);
            Route::get('/statistics', [UserController::class, 'statistics']);
            Route::post('/', [UserController::class, 'store']);
            Route::get('/{id}', [UserController::class, 'show']);
            Route::put('/{id}/role', [UserController::class, 'updateRole']);
            Route::put('/{id}/toggle-status', [UserController::class, 'toggleStatus']);
        });
    });
});