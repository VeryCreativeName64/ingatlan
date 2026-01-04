<?php

use App\Http\Controllers\IngatlanController;
use App\Http\Controllers\KategoriaController;
use Illuminate\Support\Facades\Route;


Route::get('/kategoriak', [KategoriaController::class, 'index']);
Route::get('/kategoriak_ingatlanokkal', [KategoriaController::class, 'kategoriakIngatlanokkal']);


Route::get('/ingatlanok', [IngatlanController::class, 'index']);
Route::post('/ingatlanok', [IngatlanController::class, 'store']);
Route::delete('/ingatlanok/{id}', [IngatlanController::class, 'destroy']);
