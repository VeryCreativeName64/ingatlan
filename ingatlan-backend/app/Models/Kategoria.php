<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Kategoria extends Model
{
    protected $table = 'kategoriak'; 

    protected $fillable = ['kategoria_nev'];

    public function ingatlanok()
    {
        return $this->hasMany(Kategoria::class, 'kategoria_id');
    }
}
