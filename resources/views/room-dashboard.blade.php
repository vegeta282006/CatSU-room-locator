<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CatSU Room Locator | Home</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial, sans-serif;
        }

        body {
            background: #f4f6fa;
            color: #17233b;
        }

        .layout {
            display: flex;
            min-height: 100vh;
        }

        .sidebar {
            width: 250px;
            background: #101f43;
            color: white;
            padding: 30px 20px;
            flex-shrink: 0;
        }

        .brand {
            font-size: 21px;
            font-weight: bold;
            line-height: 1.4;
            margin-bottom: 45px;
        }

        .brand span {
            color: #f5c542;
        }

        .nav-label {
            color: #aab6d0;
            font-size: 12px;
            margin-bottom: 15px;
            text-transform: uppercase;
        }

        .nav a {
            display: block;
            text-decoration: none;
            color: #dce4f5;
            padding: 14px 16px;
            border-radius: 9px;
            margin-bottom: 10px;
            transition: .2s;
        }

        .nav a:hover,
        .nav a.active {
            background: #263b68;
            color: #f5c542;
        }

        .main {
            flex: 1;
            min-width: 0;
            padding: 30px;
        }

        .topbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            margin-bottom: 25px;
        }

        .topbar h2 {
            font-size: 23px;
        }

        .profile {
            background: white;
            padding: 11px 17px;
            border-radius: 25px;
            font-size: 14px;
        }

        .hero {
            min-height: 270px;
            border-radius: 18px;
            padding: 40px;
            display: flex;
            align-items: center;
            color: white;
            position: relative;
            overflow: hidden;
            background:
                linear-gradient(90deg, rgba(10,25,55,.92), rgba(10,25,55,.42)),
                url('{{ asset('images/csu-campus.jpg') }}') center/cover;
        }

        .hero::after {
            content: "";
            position: absolute;
            width: 300px;
            height: 300px;
            right: -70px;
            bottom: -190px;
            background: #f5c542;
            border-radius: 50%;
            opacity: .85;
        }

        .hero-content {
            max-width: 600px;
            position: relative;
            z-index: 1;
        }

        .hero h1 {
            font-size: 34px;
            margin-bottom: 12px;
        }

        .hero p {
            line-height: 1.6;
            margin-bottom: 22px;
        }

        .search-box {
            display: flex;
            max-width: 480px;
            background: white;
            border-radius: 9px;
            padding: 6px;
        }

        .search-box input {
            flex: 1;
            min-width: 0;
            border: none;
            outline: none;
            padding: 12px;
            font-size: 14px;
        }

        .search-box button {
            border: none;
            background: #f5c542;
            color: #142347;
            font-weight: bold;
            padding: 12px 18px;
            border-radius: 7px;
            cursor: pointer;
        }

        .section-title {
            margin: 30px 0 17px;
            font-size: 21px;
        }

        .cards {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 18px;
        }

        .action-card {
            background: white;
            padding: 24px;
            border-radius: 13px;
            box-shadow: 0 3px 14px rgba(0,0,0,.04);
            border-bottom: 4px solid #f5c542;
            transition: .2s;
        }

        .action-card:hover {
            transform: translateY(-4px);
        }

        .action-icon {
            width: 48px;
            height: 48px;
            background: #fff4ce;
            color: #15264c;
            border-radius: 12px;
            display: grid;
            place-items: center;
            font-size: 23px;
            margin-bottom: 16px;
        }

        .action-card h3 {
            margin-bottom: 9px;
        }

        .action-card p {
            color: #6c778d;
            line-height: 1.5;
            font-size: 14px;
        }

        .stats {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 18px;
            margin-top: 18px;
        }

        .stat-card {
            background: white;
            padding: 22px;
            border-radius: 12px;
        }

        .stat-card p {
            color: #778197;
            font-size: 14px;
            margin-bottom: 10px;
        }

        .stat-card h2 {
            font-size: 27px;
            color: #172c57;
        }

        .help {
            margin-top: 25px;
            background: #172c57;
            color: white;
            border-radius: 13px;
            padding: 23px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
        }

        .help p {
            color: #d5deef;
            margin-top: 7px;
            font-size: 14px;
        }

        .help a {
            background: #f5c542;
            color: #17233b;
            text-decoration: none;
            padding: 12px 18px;
            border-radius: 7px;
            font-weight: bold;
            white-space: nowrap;
        }

        @media (max-width: 1000px) {
            .sidebar {
                width: 210px;
            }

            .main {
                padding: 22px;
            }

            .cards {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }

        @media (max-width: 700px) {
            .layout {
                flex-direction: column;
            }

            .sidebar {
                width: 100%;
                padding: 18px;
            }

            .brand {
                margin-bottom: 17px;
            }

            .nav {
                display: flex;
                flex-wrap: wrap;
                gap: 7px;
            }

            .nav-label {
                display: none;
            }

            .nav a {
                margin: 0;
                padding: 10px 13px;
            }

            .main {
                padding: 18px;
            }

            .hero {
                padding: 27px 22px;
                min-height: 250px;
            }

            .hero h1 {
                font-size: 27px;
            }

            .stats {
                grid-template-columns: 1fr;
            }
        }

        @media (max-width: 480px) {
            .topbar h2 {
                font-size: 19px;
            }

            .profile {
                font-size: 12px;
                padding: 9px 12px;
            }

            .cards {
                grid-template-columns: 1fr;
            }

            .search-box {
                flex-direction: column;
                gap: 5px;
            }

            .search-box button {
                width: 100%;
            }

            .help {
                align-items: flex-start;
                flex-direction: column;
            }

            .hero h1 {
                font-size: 24px;
            }
        }
    </style>
</head>

<body>
<div class="layout">

    <aside class="sidebar">
        <div class="brand">CSU <span>Room Locator</span></div>

        <div class="nav-label">Main Menu</div>

        <nav class="nav">
            <a href="{{ url('/home') }}" class="active">⌂ &nbsp; Home</a>
            <a href="#find-room">⌕ &nbsp; Find a Room</a>
            <a href="#buildings">▦ &nbsp; Buildings</a>
            <a href="#campus-map">⌖ &nbsp; Campus Map</a>
            <a href="#profile">♙ &nbsp; Profile</a>
        </nav>
    </aside>

    <main class="main">

        <header class="topbar">
            <h2>Home Dashboard</h2>
            <div class="profile">Welcome, CSU User</div>
        </header>

        <section class="hero">
            <div class="hero-content">
                <h1>Welcome to CatSU Room Locator!</h1>
                <p>
                    Find classrooms, buildings, and campus locations
                    quickly and easily.
                </p>

                <form class="search-box" action="#find-room" method="GET">
                    <input type="search" name="search"
                           placeholder="Search room or building...">
                    <button type="submit">Search</button>
                </form>
            </div>
        </section>

        <h2 class="section-title">Explore Campus</h2>

        <section class="cards">
            <article class="action-card" id="find-room">
                <div class="action-icon">⌕</div>
                <h3>Find a Room</h3>
                <p>Locate classrooms and find the room you need.</p>
            </article>

            <article class="action-card" id="buildings">
                <div class="action-icon">▦</div>
                <h3>Buildings</h3>
                <p>Explore campus buildings and their locations.</p>
            </article>

            <article class="action-card" id="campus-map">
                <div class="action-icon">⌖</div>
                <h3>Campus Map</h3>
                <p>View the campus layout and navigate around CSU.</p>
            </article>
        </section>

        <h2 class="section-title">Campus Overview</h2>

        <section class="stats">
            <div class="stat-card">
                <p>Campus Buildings</p>
                <h2>--</h2>
            </div>

            <div class="stat-card">
                <p>Available Rooms</p>
                <h2>--</h2>
            </div>

            <div class="stat-card">
                <p>Campus Locations</p>
                <h2>--</h2>
            </div>
        </section>

        <section class="help">
            <div>
                <h3>Need Help?</h3>
                <p>Having trouble finding a room? Get assistance with CatSU Room Locator.</p>
            </div>
            <a href="mailto:">Contact Us</a>
        </section>

    </main>
</div>
</body>
</html>
