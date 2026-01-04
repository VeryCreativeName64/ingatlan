<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ingatlan extends Model
{
    use HasFactory;

    protected $table = 'ingatlanok'; 

    protected $fillable = ['kategoria_id', 'leiras', 'datum', 'tehermentes', 'ar', 'kepUrl'];

    public function kategoria()
    {
        return $this->belongsTo(Ingatlan::class, 'kategoria_id');
    }
}
