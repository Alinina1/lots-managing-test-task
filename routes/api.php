<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\LotController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/lots', [LotController::class, 'index']);
Route::get('/lots/{id}', [LotController::class, 'show']);
Route::post('/lots', [LotController::class, 'store']);
Route::put('/lots/{id}', [LotController::class, 'update']);
Route::delete('/lots/{id}', [LotController::class, 'destroy']);
