<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            // Dog Food
            [
                'category_id' => 1,
                'name' => 'Premium Dog Kibble 5kg',
                'description' => 'High-quality dry dog food with real meat',
                'price' => 850.00,
                'cost_price' => 600.00,
                'sku' => 'DOG-FOOD-001',
                'stock_quantity' => 50,
                'pet_type' => 'dog',
                'is_featured' => true,
            ],
            [
                'category_id' => 1,
                'name' => 'Puppy Food 3kg',
                'description' => 'Specially formulated for puppies',
                'price' => 650.00,
                'cost_price' => 450.00,
                'sku' => 'DOG-FOOD-002',
                'stock_quantity' => 30,
                'pet_type' => 'dog',
                'is_featured' => false,
            ],
            // Cat Food
            [
                'category_id' => 2,
                'name' => 'Premium Cat Food 2kg',
                'description' => 'Complete nutrition for adult cats',
                'price' => 450.00,
                'cost_price' => 300.00,
                'sku' => 'CAT-FOOD-001',
                'stock_quantity' => 45,
                'pet_type' => 'cat',
                'is_featured' => true,
            ],
            [
                'category_id' => 2,
                'name' => 'Kitten Food 1.5kg',
                'description' => 'Perfect for growing kittens',
                'price' => 380.00,
                'cost_price' => 250.00,
                'sku' => 'CAT-FOOD-002',
                'stock_quantity' => 35,
                'pet_type' => 'cat',
                'is_featured' => false,
            ],
            // Pet Toys
            [
                'category_id' => 3,
                'name' => 'Rubber Chew Toy',
                'description' => 'Durable rubber toy for dogs',
                'price' => 150.00,
                'cost_price' => 80.00,
                'sku' => 'TOY-001',
                'stock_quantity' => 100,
                'pet_type' => 'dog',
                'is_featured' => true,
            ],
            [
                'category_id' => 3,
                'name' => 'Cat Feather Wand',
                'description' => 'Interactive toy for cats',
                'price' => 120.00,
                'cost_price' => 60.00,
                'sku' => 'TOY-002',
                'stock_quantity' => 80,
                'pet_type' => 'cat',
                'is_featured' => false,
            ],
            // Pet Accessories
            [
                'category_id' => 4,
                'name' => 'Adjustable Dog Collar',
                'description' => 'Comfortable nylon collar',
                'price' => 200.00,
                'cost_price' => 120.00,
                'sku' => 'ACC-001',
                'stock_quantity' => 60,
                'pet_type' => 'dog',
                'is_featured' => false,
            ],
            [
                'category_id' => 4,
                'name' => 'Retractable Dog Leash',
                'description' => '5-meter retractable leash',
                'price' => 350.00,
                'cost_price' => 200.00,
                'sku' => 'ACC-002',
                'stock_quantity' => 40,
                'pet_type' => 'dog',
                'is_featured' => true,
            ],
            // Grooming
            [
                'category_id' => 5,
                'name' => 'Pet Shampoo 500ml',
                'description' => 'Gentle formula for all pets',
                'price' => 280.00,
                'cost_price' => 180.00,
                'sku' => 'GROOM-001',
                'stock_quantity' => 70,
                'pet_type' => 'all',
                'is_featured' => false,
            ],
            [
                'category_id' => 5,
                'name' => 'Nail Clipper',
                'description' => 'Professional pet nail clipper',
                'price' => 180.00,
                'cost_price' => 100.00,
                'sku' => 'GROOM-002',
                'stock_quantity' => 50,
                'pet_type' => 'all',
                'is_featured' => false,
            ],
        ];

        foreach ($products as $product) {
            Product::create([
                ...$product,
                'slug' => Str::slug($product['name']),
                'is_active' => true,
            ]);
        }
    }
}