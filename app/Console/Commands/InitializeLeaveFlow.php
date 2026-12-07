<?php
namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\Password;

class InitializeLeaveFlow extends Command
{
    protected $signature = 'leaveflow:setup';
    protected $description = 'Interactively create the first administrator in a fresh database';

    public function handle(): int
    {
        if (User::where('role', 'admin')->exists()) {
            $this->error('An administrator already exists. Manage additional users from the admin dashboard.');
            return self::FAILURE;
        }

        $name = trim((string) $this->ask('Administrator full name'));
        $email = trim((string) $this->ask('Administrator email'));
        $password = (string) $this->secret('Administrator password (at least 8 characters)');
        $confirmation = (string) $this->secret('Confirm password');
        $validator = Validator::make(compact('name', 'email', 'password'), [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', Password::min(8)],
        ]);
        if ($confirmation !== $password) {
            $this->error('Passwords do not match. Run the command again.');
            return self::FAILURE;
        }
        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $error) $this->error($error);
            return self::FAILURE;
        }
        $admin = new User([
            'name' => $name,
            'email' => $email,
            'password' => $password,
        ]);

        $admin->role = 'admin';
        $admin->save();
        $this->info('Administrator account created. Login and add employee accounts and leave types.');
        return self::SUCCESS;
    }
}
