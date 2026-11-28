import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import Auth from "./Auth.jsx";
import Dashboard from "./Dashboard.jsx";

function Guard({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const nav = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const logout = () => { localStorage.clear(); nav("/login"); };
  return (
    <>
      <header className="bar">
        <Link to="/" className="brand">Library System</Link>
        {user && <span>{user.name} <button className="link" onClick={logout}>Log out</button></span>}
      </header>
      <main>
        <Routes>
          <Route path="/login" element={<Auth mode="login" />} />
          <Route path="/register" element={<Auth mode="register" />} />
          <Route path="/" element={<Guard><Dashboard /></Guard>} />
        </Routes>
      </main>
    </>
  );
}
