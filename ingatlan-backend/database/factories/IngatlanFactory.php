<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Ingatlan>
 */
class IngatlanFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
{
    return [
        
        'kategoria_id' => \App\Models\Kategoria::all()->random()->id, 
        
        
        'leiras' => fake()->paragraph(), 
        
        
        'datum' => now(), 
        
       
        'tehermentes' => fake()->boolean(), 
        
        
        'ar' => fake()->numberBetween(5000000, 80000000), 
        
        
        'kepUrl' => fake()->randomElement(['haz1.jpg', 'lakas1.jpg', 'garazs1.jpg']), 
    ];
}
}
