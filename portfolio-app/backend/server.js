require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express(); // ✅ app defined FIRST

// Debug logs
console.log("PORT:", process.env.PORT);
console.log("MONGO_URI:", process.env.MONGO_URI);

// Fail fast
if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI is missing in .env");
  process.exit(1);
}

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

/* ✅ ADD YOUR DASHBOARD ROUTE HERE (after app is defined) */
app.get("/", (req, res) => {
  const uptime = process.uptime().toFixed(0);

  res.send(`
  <html>
    <head>
      <title>DevOps Backend</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <style>
        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #0f172a;
          color: #e2e8f0;
        }

        .container {
          max-width: 900px;
          margin: auto;
          padding: 40px 20px;
        }

        .header {
          text-align: center;
          margin-bottom: 30px;
        }

        .header h1 {
          margin: 0;
          font-size: 32px;
        }

        .header p {
          opacity: 0.7;
        }

        .status {
          background: #22c55e;
          color: #022c22;
          padding: 12px;
          border-radius: 8px;
          text-align: center;
          font-weight: bold;
          margin-bottom: 30px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 15px;
        }

        .card {
          background: #1e293b;
          padding: 20px;
          border-radius: 12px;
        }

        .label {
          font-size: 12px;
          opacity: 0.6;
        }

        .value {
          font-size: 18px;
          margin-top: 5px;
          font-weight: bold;
        }

        .section {
          margin-top: 30px;
        }

        .routes div {
          background: #1e293b;
          padding: 10px;
          border-radius: 6px;
          margin: 5px 0;
          display: flex;
          justify-content: space-between;
        }

        .footer {
          text-align: center;
          margin-top: 40px;
          font-size: 12px;
          opacity: 0.5;
        }

        .tag {
          background: #2563eb;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 12px;
        }

      </style>
    </head>

    <body>
      <div class="container">

        <div class="header">
          <h1>🚀 DevOps Backend</h1>
          <p>Manohar | Cloud & DevOps Engineer</p>
        </div>

        <div class="status">
          ✅ Server Running Successfully
        </div>

        <div class="grid">
          <div class="card">
            <div class="label">PORT</div>
            <div class="value">${process.env.PORT}</div>
          </div>

          <div class="card">
            <div class="label">ENVIRONMENT</div>
            <div class="value">Development</div>
          </div>

          <div class="card">
            <div class="label">UPTIME</div>
            <div class="value">${uptime}s</div>
          </div>

          <div class="card">
            <div class="label">NODE VERSION</div>
            <div class="value">${process.version}</div>
          </div>
        </div>

        <div class="section">
          <h3>📡 API Endpoints</h3>
          <div class="routes">
            <div><span>/api/auth</span><span class="tag">Auth</span></div>
            <div><span>/api/profile</span><span class="tag">Profile</span></div>
            <div><span>/api/files</span><span class="tag">Files</span></div>
          </div>
        </div>

        <div class="footer">
          Node.js • Express • MongoDB • DevOps Portfolio
        </div>

      </div>
    </body>
  </html>
  `);
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/profile", require("./routes/profileRoutes"));
app.use("/api/files", require("./routes/fileRoutes"));

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`🚀 Server running on ${PORT}`)
);