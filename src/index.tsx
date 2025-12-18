import { Hono } from 'hono'

const app = new Hono()

// Main route - serve the library system HTML directly
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Library Work Automate</title>
    <style>
        body {
            font-family: 'Montserrat', sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }
        .container {
            text-align: center;
            max-width: 600px;
            background: rgba(255, 255, 255, 0.1);
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
        h1 {
            font-size: 2.5rem;
            margin-bottom: 20px;
        }
        p {
            font-size: 1.2rem;
            line-height: 1.6;
        }
        .btn {
            display: inline-block;
            margin-top: 30px;
            padding: 15px 40px;
            background: #00bcd4;
            color: white;
            text-decoration: none;
            border-radius: 50px;
            font-weight: bold;
            transition: all 0.3s;
        }
        .btn:hover {
            background: #0097a7;
            transform: scale(1.05);
        }
        .features {
            text-align: left;
            margin-top: 30px;
        }
        .feature {
            margin: 15px 0;
            padding: 10px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>📚 Library Work Automate</h1>
        <p>Complete Library Management System with GPS-based Attendance & QR Code Scanning</p>
        
        <div class="features">
            <div class="feature">✅ Real GPS Location Tracking</div>
            <div class="feature">📸 Camera QR Code Scanner</div>
            <div class="feature">👥 Student Management</div>
            <div class="feature">💺 Seat Allocation System</div>
            <div class="feature">💰 Payment Tracking</div>
            <div class="feature">📊 Attendance Reports</div>
        </div>
        
        <a href="/library.html" class="btn">Launch Application →</a>
        
        <p style="margin-top: 30px; font-size: 0.9rem; opacity: 0.8;">
            Owner Login: 6201530654 / Avinash
        </p>
    </div>
</body>
</html>`)
})

// API route for health check
app.get('/api/health', (c) => {
  return c.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    features: {
      gps: true,
      camera: true,
      qr_scanner: true
    }
  })
})

export default app
