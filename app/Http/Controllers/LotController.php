<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Lot;

class LotController extends Controller
{
    public function index(): \Illuminate\Http\JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => Lot::query()->orderByDesc('id')->get()
        ]);
    }

    public function store(Request $request): \Illuminate\Http\JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'status' => 'required|in:active,finished',
        ]);

        $lot = Lot::query()->create($validated);

        return response()->json([
            'success' => true,
            'data' => $lot
        ]);
    }

    public function update(Request $request, $id): \Illuminate\Http\JsonResponse
    {
        $lot = Lot::query()->findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'status' => 'required|in:active,finished',
        ]);

        $lot->update($validated);

        return response()->json([
            'success' => true,
            'data' => $lot
        ]);
    }

    public function destroy($id): \Illuminate\Http\JsonResponse
    {
        $lot = Lot::query()->findOrFail($id);
        $lot->delete();

        return response()->json(['success' => true]);
    }
}
