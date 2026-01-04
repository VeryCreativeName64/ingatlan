<?php

namespace App\Http\Controllers;

use App\Models\Kategoria;
use Illuminate\Http\Request;

class KategoriaController extends Controller
{
     
    public function index() {
        return response()->json(Kategoria::all());
    }

 
    public function kategoriakIngatlanokkal() {
        return response()->json(Kategoria::with('ingatlanok')->get());
    }
}
