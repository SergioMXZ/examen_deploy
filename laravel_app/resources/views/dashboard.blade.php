<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Laravel</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            font-family: system-ui, -apple-system, sans-serif;
            background: #f1f5f9;
            min-height: 100vh;
        }
        .navbar {
            background: white;
            padding: 16px 32px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid #e2e8f0;
            box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        .navbar h2 {
            font-size: 1.2rem;
            color: #0f172a;
        }
        .navbar .user-info {
            display: flex;
            align-items: center;
            gap: 16px;
        }
        .navbar .user-name {
            color: #475569;
            font-size: 0.9rem;
        }
        .btn-logout {
            padding: 8px 16px;
            background: #fee2e2;
            color: #dc2626;
            border: none;
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.2s;
        }
        .btn-logout:hover { background: #fecaca; }
        .container {
            max-width: 800px;
            margin: 40px auto;
            padding: 0 20px;
        }
        .welcome-card {
            background: white;
            border-radius: 12px;
            padding: 40px;
            text-align: center;
            box-shadow: 0 1px 3px rgba(0,0,0,0.07);
            border: 1px solid #e2e8f0;
        }
        .welcome-card h1 {
            font-size: 2rem;
            color: #0f172a;
            margin-bottom: 12px;
        }
        .welcome-card p {
            color: #64748b;
            font-size: 1.1rem;
            margin-bottom: 24px;
        }
        .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
            margin-top: 24px;
        }
        .info-item {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 20px;
        }
        .info-item .label {
            font-size: 0.8rem;
            color: #94a3b8;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 4px;
        }
        .info-item .value {
            font-size: 1.1rem;
            color: #0f172a;
            font-weight: 600;
        }
    </style>
</head>
<body>
    <nav class="navbar">
        <h2>🚀 Laravel Dashboard</h2>
        <div class="user-info">
            <span class="user-name">👤 {{ Auth::user()->name }}</span>
            <form method="POST" action="{{ route('logout') }}" style="display:inline">
                @csrf
                <button type="submit" class="btn-logout">Cerrar Sesión</button>
            </form>
        </div>
    </nav>

    <div class="container">
        <div class="welcome-card">
            <h1>👋 Bienvenido, {{ Auth::user()->name }}</h1>
            <p>Has iniciado sesión correctamente en la aplicación Laravel.</p>

            <div class="info-grid">
                <div class="info-item">
                    <div class="label">Email</div>
                    <div class="value">{{ Auth::user()->email }}</div>
                </div>
                <div class="info-item">
                    <div class="label">Miembro desde</div>
                    <div class="value">{{ Auth::user()->created_at->format('d/m/Y') }}</div>
                </div>
                <div class="info-item">
                    <div class="label">Framework</div>
                    <div class="value">Laravel {{ app()->version() }}</div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
