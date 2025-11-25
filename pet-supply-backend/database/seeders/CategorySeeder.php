<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Dog Food', 'description' => 'Premium dog food and treats'],
            ['name' => 'Cat Food', 'description' => 'Quality cat food and snacks'],
            ['name' => 'Pet Toys', 'description' => 'Fun toys for all pets'],
            ['name' => 'Pet Accessories', 'description' => 'Collars, leashes, and more'],
            ['name' => 'Pet Grooming', 'description' => 'Grooming supplies and tools'],
            ['name' => 'Pet Healthcare', 'description' => 'Vitamins and health products'],
            ['name' => 'Bird Supplies', 'description' => 'Cages, food, and accessories for birds'],
            ['name' => 'Fish & Aquarium', 'description' => 'Everything for your aquarium'],
        ];

        foreach ($categories as $category) {
            Category::create([
                'name' => $category['name'],
                'slug' => Str::slug($category['name']),
                'description' => $category['description'],
                'is_active' => true,
            ]);
        }
    }
}