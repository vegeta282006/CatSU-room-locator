<?php
namespace Tests\Feature;
use App\Models\LeaveApplication;
use App\Models\LeaveType;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
class LeaveWorkflowTest extends TestCase
{
    use RefreshDatabase;
    private function createUser(string $role,string $email): User
    {
        return User::create(['name'=>ucfirst($role),'email'=>$email,'password'=>'TestPassword123!','role'=>$role]);
    }
    private function createLeave(User $user): LeaveApplication
    {
        $type = LeaveType::firstOrCreate(['name'=>'Vacation Leave']);
        return LeaveApplication::create(['user_id'=>$user->id,'leave_type_id'=>$type->id,'start_date'=>now()->addDays(4)->toDateString(),'end_date'=>now()->addDays(5)->toDateString(),'reason'=>'A planned family commitment.','status'=>'pending']);
    }
    public function test_employee_can_create_and_edit_pending_request(): void
    {
        $employee=$this->createUser('employee','staff@example.com');
        $type=LeaveType::create(['name'=>'Vacation']);
        $response=$this->actingAs($employee)->post(route('applications.store'),['leave_type_id'=>$type->id,'start_date'=>now()->addDays(4)->toDateString(),'end_date'=>now()->addDays(5)->toDateString(),'reason'=>'Family travel this week.']);
        $response->assertRedirect(route('applications.index'));
        $leave=LeaveApplication::firstOrFail();
        $this->actingAs($employee)->put(route('applications.update',$leave),['leave_type_id'=>$type->id,'start_date'=>now()->addDays(6)->toDateString(),'end_date'=>now()->addDays(7)->toDateString(),'reason'=>'Adjusted family travel dates.'])->assertRedirect();
        $this->assertDatabaseHas('leave_applications',['id'=>$leave->id,'reason'=>'Adjusted family travel dates.']);
    }
    public function test_employee_cannot_view_another_employees_request(): void
    {
        $owner=$this->createUser('employee','owner@example.com');
        $other=$this->createUser('employee','other@example.com');
        $leave=$this->createLeave($owner);
        $this->actingAs($other)->get(route('applications.show',$leave))->assertForbidden();
    }
    public function test_admin_can_review_but_employee_cannot(): void
    {
        $owner=$this->createUser('employee','owner@example.com');
        $admin=$this->createUser('admin','admin@example.com');
        $leave=$this->createLeave($owner);
        $this->actingAs($owner)->patch(route('admin.reviews.update',$leave),['status'=>'approved'])->assertForbidden();
        $this->actingAs($admin)->patch(route('admin.reviews.update',$leave),['status'=>'approved','remarks'=>'Approved.'])->assertRedirect();
        $this->assertDatabaseHas('leave_applications',['id'=>$leave->id,'status'=>'approved','reviewed_by'=>$admin->id]);
        $this->actingAs($owner)->get(route('applications.edit',$leave))->assertForbidden();
        $this->actingAs($owner)->delete(route('applications.destroy',$leave))->assertForbidden();
    }
    public function test_rejection_requires_remarks_and_cannot_be_reviewed_twice(): void
    {
        $owner=$this->createUser('employee','owner@example.com');
        $admin=$this->createUser('admin','admin@example.com');
        $leave=$this->createLeave($owner);
        $this->actingAs($admin)->patch(route('admin.reviews.update',$leave),['status'=>'rejected','remarks'=>''])->assertSessionHasErrors('remarks');
        $this->actingAs($admin)->patch(route('admin.reviews.update',$leave),['status'=>'rejected','remarks'=>'Insufficient scheduling coverage.'])->assertRedirect();
        $this->actingAs($admin)->patch(route('admin.reviews.update',$leave),['status'=>'approved'])->assertSessionHasErrors('status');
    }
}
