<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class KategoriaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
{
    $kategoriak = [
        ['kategoria_nev' => 'ház'],
        ['kategoria_nev' => 'lakás'],
        ['kategoria_nev' => 'építési telek'],
        ['kategoria_nev' => 'garázs'],
        ['kategoria_nev' => 'mezőgazdasági épület'],
        ['kategoria_nev' => 'ipari ingatlan'],
    ];

    foreach ($kategoriak as $kategoria) {
        \App\Models\Kategoria::create($kategoria);
    }
}
}
