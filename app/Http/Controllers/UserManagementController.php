<?php
namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Illuminate\View\View;

class UserManagementController extends Controller
{
    public function index(): View
    {
        return view('admin.users.index', ['users' => User::orderBy('name')->paginate(10)]);
    }

    public function create(): View
    {
        return view('admin.users.form', ['account' => new User(), 'editing' => false]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'role' => ['required', Rule::in(['admin', 'employee'])],
            'password' => ['required', 'confirmed', Password::min(8)],
        ]);
        User::create($data);
        return redirect()->route('admin.users.index')->with('success', 'User account created.');
    }

    public function edit(User $user): View
    {
        return view('admin.users.form', ['account' => $user, 'editing' => true]);
    }

    public function update(Request $request, User $user): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'role' => ['required', Rule::in(['admin', 'employee'])],
            'password' => ['nullable', 'confirmed', Password::min(8)],
        ]);
        if ($user->role === 'admin' && $data['role'] !== 'admin' && User::where('role', 'admin')->count() <= 1) {
            return back()->with('error', 'You cannot remove the last administrator.');
        }
        if ($user->id === $request->user()->id && $data['role'] !== 'admin') {
            return back()->with('error', 'You cannot change your own administrator role.');
        }
        if (empty($data['password'])) unset($data['password']);
        $user->update($data);
        return redirect()->route('admin.users.index')->with('success', 'User account updated.');
    }

    public function destroy(Request $request, User $user): RedirectResponse
    {
        if ($user->id === $request->user()->id) return back()->with('error', 'You cannot delete your own account.');
        if ($user->role === 'admin' && User::where('role', 'admin')->count() <= 1) {
            return back()->with('error', 'You cannot delete the last administrator.');
        }
        if ($user->leaveApplications()->exists()) {
            return back()->with('error', 'This employee has leave applications. Preserve the account for history.');
        }
        // Previously reviewed applications retain their status; reviewer becomes NULL via foreign key.
        $user->delete();
        return redirect()->route('admin.users.index')->with('success', 'User account deleted.');
    }
}
