<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SumberDana;
use Illuminate\Http\Request;

class SumberDanaController extends Controller
{
    public function index(Request $request)
    {
        $data = SumberDana::orderBy('created_at', 'desc')->get();
        return response()->json($data);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama'     => 'required|string',
            'nominal'  => 'required|numeric',
            'kategori' => 'required|string',
            'catatan'  => 'nullable|string',
        ]);

        $data = SumberDana::create([
            'nama'     => $request->nama,
            'nominal'  => $request->nominal,
            'kategori' => $request->kategori,
            'catatan'  => $request->catatan,
            'user_id'  => $request->user()->id,
        ]);

        return response()->json($data, 201);
    }
}