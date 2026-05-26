<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SumberDana extends Model
{
    protected $table = 'sumber_dana';
    protected $fillable = ['nominal', 'kategori', 'catatan', 'user_id'];
}