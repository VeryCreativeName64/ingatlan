<?php

namespace App\Http\Controllers;

use App\Models\Ingatlan;
use Illuminate\Http\Request;

class IngatlanController extends Controller
{
    
    public function index() {
        return response()->json(Ingatlan::with('kategoria')->get());
    }

    
    public function store(Request $request) {
        $data = $request->all();
        
        
        if (!isset($data['datum'])) {
            $data['datum'] = now();
        }

        $ingatlan = Ingatlan::create($data);
        return response()->json($ingatlan, 201);
    }

 
    public function destroy($id) {
        $ingatlan = Ingatlan::find($id);
        if (!$ingatlan) {
            return response()->json(['message' => 'Ingatlan nem található'], 404);
        }
        $ingatlan->delete();
        return response()->json(null, 204);
    }

    public function update(Request $request, $id) {
    $ingatlan = Ingatlan::findOrFail($id);
    $ingatlan->update($request->all());
    return response()->json($ingatlan, 200);
}
}
