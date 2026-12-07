<?php
namespace Tests\Feature;

use App\Models\LeaveApplication;
use App\Models\LeaveType;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StudentProjectSetupTest extends TestCase
{
    use RefreshDatabase;

    public function test_fresh_database_has_no_sample_data(): void
    {
        $this->seed();
        $this->assertSame(0, User::count());
        $this->assertSame(0, LeaveType::count());
        $this->assertSame(0, LeaveApplication::count());
    }

    public function test_admin_can_create_and_edit_employee_account(): void
    {
        $admin = User::create(['name' => 'Test Admin', 'email' => 'admin@test.local', 'password' => 'StrongPass123!', 'role' => 'admin']);
        $this->actingAs($admin)->post(route('admin.users.store'), [
            'name' => 'Student Employee', 'email' => 'employee@test.local', 'role' => 'employee',
            'password' => 'StrongPass123!', 'password_confirmation' => 'StrongPass123!',
        ])->assertRedirect(route('admin.users.index'));
        $employee = User::where('email', 'employee@test.local')->firstOrFail();
        $this->actingAs($admin)->put(route('admin.users.update', $employee), [
            'name' => 'Updated Employee', 'email' => 'employee@test.local', 'role' => 'employee',
            'password' => '', 'password_confirmation' => '',
        ])->assertRedirect(route('admin.users.index'));
        $this->assertDatabaseHas('users', ['id' => $employee->id, 'name' => 'Updated Employee']);
    }

    public function test_employee_cannot_manage_users(): void
    {
        $employee = User::create(['name' => 'Staff', 'email' => 'staff@test.local', 'password' => 'StrongPass123!', 'role' => 'employee']);
        $this->actingAs($employee)->get(route('admin.users.index'))->assertForbidden();
    }

    public function test_last_admin_cannot_be_deleted_or_demoted(): void
    {
        $admin = User::create(['name' => 'Admin', 'email' => 'admin@test.local', 'password' => 'StrongPass123!', 'role' => 'admin']);
        $this->actingAs($admin)->delete(route('admin.users.destroy', $admin))->assertSessionHas('error');
        $this->actingAs($admin)->put(route('admin.users.update', $admin), [
            'name' => 'Admin', 'email' => 'admin@test.local', 'role' => 'employee',
        ])->assertSessionHas('error');
        $this->assertDatabaseHas('users', ['id' => $admin->id, 'role' => 'admin']);
    }
}
