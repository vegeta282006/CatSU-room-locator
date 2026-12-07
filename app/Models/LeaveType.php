<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
class LeaveType extends Model
{
    protected $fillable = ['name','description'];
    public function applications(): HasMany { return $this->hasMany(LeaveApplication::class); }
}
