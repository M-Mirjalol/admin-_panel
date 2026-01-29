import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "12345") {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Login yoki parol noto‘g‘ri!");
    }
  };

  // Logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername("");
    setPassword("");
  };

  /* ================= LOGIN ================= */
  if (!isAuthenticated) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h2>Kirish</h2>

          {error && <p style={{ color: "red" }}>{error}</p>}

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Login"
              className="login-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Parol"
              className="login-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="login-btn">Kirish</button>
          </form>
        </div>
      </div>
    );
  }
  return (
    <div className="dashboard-wrapper">
      <aside className="sidebar">
        <div className="logo">ADMIN</div>

        <div className="nav-item active">Dashboard</div>
        <div className="nav-item">Mijozlar</div>
        <div className="nav-item">Buyurtmalar</div>
        <div className="nav-item">Sozlamalar</div>

        <div
          className="nav-item"
          style={{ marginTop: "auto", color: "red" }}
          onClick={handleLogout}
        >
          Chiqish
        </div>
      </aside>
      <main className="main-content">
        <h2>Dashboard</h2>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Foydalanuvchilar</h3>
            <p>1240</p>
          </div>

          <div className="stat-card">
            <h3>Buyurtmalar</h3>
            <p>320</p>
          </div>

          <div className="stat-card">
            <h3>Daromad</h3>
            <p>$45,200</p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Mijoz</th>
                <th>Holat</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#1024</td>
                <td>Alisher</td>
                <td>Bajarildi</td>
              </tr>
              <tr>
                <td>#1025</td>
                <td>Ziyoda</td>
                <td>Kutilmoqda</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default App;
