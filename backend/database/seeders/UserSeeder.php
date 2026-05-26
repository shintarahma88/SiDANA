<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run()
{
    // Admin
    User::create([
        'name'     => 'AldiTaher',
        'email'    => 'aldi@gmail.com',
        'password' => Hash::make('password123'),
        'role'     => 'admin',
    ]);

    // Guru
    User::create([
        'name'     => 'Budi Santoso',
        'email'    => 'budi@gmail.com',
        'password' => Hash::make('password123'),
        'role'     => 'guru',
    ]);
}
}