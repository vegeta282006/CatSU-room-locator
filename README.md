# LeaveFlow — Student Project Template (Laravel 13)

This is a **functional application template with an empty database**, intended for classroom projects. The process and user interfaces are supplied, but **no real records, demo users, leave categories, or pre-approved requests are supplied**. Each student creates their own database and enters their own information.

## What is already built?

- Login and logout with session authentication
- Two roles: `admin` and `employee`
- AdminLTE-inspired Bootstrap 5 layout, menu, statistics, forms and tables
- Administrator: user account CRUD, leave type CRUD, review pending requests and approve/reject
- Employee: submit, view, edit and delete **own pending** requests
- Validation, role restrictions, CSRF protection and Eloquent relationships
- Dashboard statistics and status filters
- A one-time interactive command to create the first administrator
- PHPUnit feature tests

## System workflow

1. Student creates an empty MySQL database.
2. Student runs the migrations to create the tables.
3. Student runs `php artisan leaveflow:setup` to create **their own administrator**.
4. Admin signs in and creates **their own leave types**.
5. Admin creates **their own employee accounts**, with original names and passwords.
6. Employee signs in and submits **their own leave applications**.
7. Admin reviews requests, approves or rejects them with remarks.
8. Employee signs in to view the results.

## Requirements

- PHP 8.3+ and Composer compatible with Laravel 13 (PHP 8.4 through Herd is fine)
- MySQL 8+ / MariaDB compatible with Laravel's database requirements, e.g. XAMPP MySQL/MariaDB
- PHP extensions required by Laravel and MySQL PDO driver
- Internet connection to load Bootstrap 5, AdminLTE and icons from CDNs (or replace with local assets)

This package supplies application source **not** the `vendor/` dependencies. `composer install` downloads Laravel dependencies. There is no frontend build step and Node.js is not required for the CDN version.

## Windows / Laravel Herd + XAMPP setup

1. Extract the ZIP into a student project directory, e.g. `C:\Users\Student\Herd\leaveflow-student` (use a path of your choice).
2. Open that directory in VS Code, launch PowerShell terminal.
3. Run:

   ```powershell
   composer install
   Copy-Item .env.example .env
   php artisan key:generate
   ```

4. In XAMPP, start MySQL/MariaDB. In phpMyAdmin, create a new **empty** database, e.g. `leaveflow_juan`. Do not import SQL files.
5. Edit `.env`:

   ```ini
   APP_NAME=LeaveFlow
   APP_ENV=local
   APP_DEBUG=true
   APP_URL=http://127.0.0.1:8000

   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=leaveflow_juan
   DB_USERNAME=root
   DB_PASSWORD=
   ```

   Use **your own** actual MySQL credentials. Database names must be unique to each student's installation. If `.env` is already present, edit it instead of overwriting it.
6. Run:

   ```powershell
   php artisan config:clear
   php artisan migrate
   php artisan leaveflow:setup
   php artisan serve
   ```

7. Open `http://127.0.0.1:8000/login`, using the email and password **you created** in step 6.
8. Set up leave types and employees using the Administrator navigation. Log out and log in as an employee to submit requests.

When using Laravel Herd's automatically assigned `*.test` site instead of `artisan serve`, open your Herd URL and adjust `APP_URL` to match. Do not run two local web servers unnecessarily.

**Important:** `php artisan db:seed` intentionally inserts *nothing*. Do not run `migrate:fresh` after entering data because it deletes tables and all records.

## Student tasks / evidence of work

- Create a personally named database; screenshot phpMyAdmin tables following migration.
- Use the setup command and record the administrator's name and login email (do **not** submit passwords).
- Add at least 3 meaningful leave types via the app; screenshot leave type listing.
- Add at least 2 employee accounts via the app; screenshot user management.
- Each employee submits at least 2 requests with distinct dates/reasons.
- Demonstrate employee update and delete on a pending application.
- Demonstrate approval and rejection by the administrator; include rejection remarks.
- Demonstrate that reviewed applications cannot be updated or deleted by employees.
- Submit screenshots plus a short explanation of routes, validation, models, and role middleware.

### Suggested submission contents

`README-STUDENT.md` (student information, project title, setup instructions, screenshots and key learnings), SQL database export of the **student-created test data** (optional if required by your instructor), and their customized Laravel source. **Never submit `.env`, passwords, `vendor/`, or real personnel information.** Use synthetic records rather than actual student or employee personal data.

## Main database entities

`users` (name, email, hashed password, role); `leave_types` (name, description); `leave_applications` (employee, type, date range, reason, status, reviewer, remarks, reviewed date). Database tables are created by migrations, not manually built column by column. Students independently populate the tables via the application.

## URLs and role behavior

| URL | Role | Purpose |
|---|---|---|
| `/login` | Guest | Sign in |
| `/dashboard` | Both | Role-specific dashboard |
| `/applications` | Employee | Own leave requests; CRUD |
| `/admin/reviews` | Admin | Review and decide applications |
| `/admin/types` | Admin | Leave type CRUD |
| `/admin/users` | Admin | User account CRUD |

Pending applications can be edited/deleted by their own employee. After approval/rejection, requests become read-only for that employee. An administrator cannot approve/reject a request twice. Accounts with historical leave applications cannot be deleted. The last admin account cannot be removed or demoted.

## Testing

After running `composer install`, create a separate SQLite or MySQL test environment and run:

```powershell
php artisan test
```

The included `phpunit.xml` uses SQLite in-memory for automated tests; ensure PHP `pdo_sqlite` is enabled if using it. Automated tests create their own sample objects in their isolated test database; **they do not seed the student's main database**.

## Notes for instructors

This is a complete *practice* workflow, not a payroll/HRIS product. It does not calculate annual leave credits, include multi-level approvers, send emails, enforce company-specific leave policies, or prevent employee requests from overlapping. Optional projects: add a leave credit balance, search by leave type, export reports, add departments, or require supporting documents.

## Troubleshooting

- `could not find driver`: enable `pdo_mysql` for MySQL or `pdo_sqlite` for tests, then restart PHP.
- `Access denied for user`: check `.env` database username/password.
- `Unknown database`: create the database in phpMyAdmin before running migrations.
- `No application encryption key`: run `php artisan key:generate`.
- `Class ... not found`: run `composer dump-autoload`.
- 403: this route is restricted to the other role or to the application's owner.
- Blank screens or missing styles: verify network access to the CDN URLs; `APP_DEBUG=true` should only be used locally.
