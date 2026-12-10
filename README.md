# CatSU Room Locator

## Project Description

A web-based campus navigation and room directory application for Catanduanes State University (CatSU) that helps students, visitors, and guests search for classrooms, offices, and facilities, filter rooms by building, floor, and type, view campus map routes, and lets administrators manage directory room entries.

## Developers

- [Danoel T. Tabirara — Full-Stack Developer]
- [Jezza Mae V. Tarrago — Frontend Developer]
- [Eugene Ivan Morales — UI/UX Designer & Map Data]
- [Mark Tellerva — Backend Developer]

Course: CC106 | Program/Year/Block: [BSIS/3/E]

## Features

- Guest access and admin authentication (including email/password login and a 1-click demo admin access option)
- Create, read, update, and delete campus room directory records (`+ Add Room`, edit room entries, and delete rooms in Admin Directory Management)
- Instant search bar with quick matches and multi-criteria filtering by building, floor, and room type (`Room`, `Laboratory`, `Office`, `Lecture Hall`, `Library`)
- Interactive campus map with building selection, route visualization, building statistics, and floor directories

## Requirements

- PHP 8.4.27 or newer, subject to `composer.json` requirements
- Composer 2
- MySQL or compatible database supported by the project
- Node.js and npm compatible with `package.json` (if frontend assets require them)
- Git
- Laravel Herd (optional) or another compatible PHP environment

## Local Installation

### 1. Clone the repository

```bash
git clone [https://github.com/USERNAME/REPOSITORY-NAME.git](https://github.com/USERNAME/REPOSITORY-NAME.git)
cd REPOSITORY-NAME

Replace the placeholders with the actual repository details.

### 2. Install PHP dependencies

```bash
composer install
```

### 3. Create the environment configuration

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Windows Command Prompt:

```cmd
copy .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

### 4. Generate the application key

```bash
php artisan key:generate
```

### 5. Configure the database

Start MySQL using your local database service (for example, XAMPP). Create an empty database named `project_db` using phpMyAdmin or another MySQL client. Edit `.env`:

```dotenv
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=leave_management
DB_USERNAME=root
DB_PASSWORD=
```

Use your actual local credentials and port. The blank password is only an example for a local development environment. Set APP_URL to your Herd site URL if using Herd.

### 6. Initialize the database

For projects using complete migrations:

```bash
php artisan migrate
```

If the project includes working seeders, run:

```bash
php artisan db:seed
```

For projects using an SQL dump instead, import the documented sanitized SQL file into the empty database using phpMyAdmin. Do not also run migrations that create the same tables. Developers must specify the actual supported method and remove the unused alternative.

### 7. Install frontend dependencies and build assets

If the project uses npm and Vite:

```bash
npm install
npm run build
```

If a committed package-lock.json is available, `npm ci` may be used instead of `npm install`. For live frontend development, run `npm run dev` in a separate terminal instead of building assets.

### 8. Create the storage link (if required)

```bash
php artisan storage:link
```

Required only if the application serves files from the public storage disk.

### 9. Run the application

```bash
php artisan serve
```

Open http://localhost:8000 in your browser. Keep the terminal running.

Alternatively, if using Laravel Herd, park or link the project in Herd and open the assigned `.test` URL. Running `php artisan serve` is not necessary when Herd is serving the application.

## Test Accounts

- **Guest:** Select **Continue** to browse rooms and the campus map without signing in.
- **Admin:** Open **Admin Login** and sign in with `admin@catsu.edu.ph` and the local password from your seeder (or use **1-Click Demo Admin Access**).

## Screenshots

[Replace these paths with actual screenshots committed to the repository.]

![Login page] ![alt text](image.png)
![Dashboard] ![alt text](image-3.png)
![Record listing] ![alt text](image-2.png)

## Troubleshooting

| Problem                           | Solution                                                                         |
| --------------------------------- | -------------------------------------------------------------------------------- |
| Missing vendor/autoload.php       | Run composer install.                                                            |
| No application encryption key     | Create .env and run php artisan key:generate.                                    |
| Database connection refused       | Start MySQL and verify host and port.                                            |
| Access denied for database user   | Check local database credentials.                                                |
| Unknown database                  | Create the database named in .env.                                               |
| Table not found                   | Complete the documented database initialization.                                 |
| Vite manifest not found           | Run npm install and npm run build, if using Vite.                                |
| Configuration changes not applied | Run php artisan config:clear.                                                    |
| Internal server error             | Inspect storage/logs/laravel.log locally; do not publish sensitive log contents. |

## Verification

After installation, verify login (if implemented), create a sample record, view it, update it, delete it, and confirm that validation and access restrictions work.

## Known Limitations

- The room count on the home screen's Overview card sometimes shows `0` even when rooms are already in the directory.
- A few sample or test entries (like `ITEM 1`) can still show up in search or the admin list.
- Some buildings on the campus map don't have complete room, floor, or distance info yet.
- The map routes are simple visual guides from the flagpole, not real-time GPS or indoor floor plans.
- You might see a quick blank flash when switching pages or leaving admin mode.

## Acknowledgments

- **Laravel** for the backend.
- **React**, **Vite**, and **Tailwind CSS** for the frontend.
- **Lucide Icons** and **Google Fonts** for icons and fonts.
- **Catanduanes State University (CatSU)** building and room references.
