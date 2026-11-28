import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "./api.js";

export default function Auth({ mode }) {
  const isReg = mode === "register";
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const nav = useNavigate();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async () => {
    setErr("");
    try {
      const data = await api(`/auth/${mode}`, { method: "POST", body: f });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "/";
    } catch (e) { setErr(e.message); }
  };

  return (
    <div className="panel narrow">
      <h1>{isReg ? "Create your account" : "Welcome back"}</h1>
      {isReg && <input placeholder="Full name" value={f.name} onChange={set("name")} />}
      <input placeholder="Email" type="email" value={f.email} onChange={set("email")} />
      <input placeholder="Password (min 6 characters)" type="password" value={f.password} onChange={set("password")} />
      {err && <p className="error">{err}</p>}
      <button onClick={submit}>{isReg ? "Register" : "Log in"}</button>
      <p className="muted">
        {isReg ? <>Have an account? <Link to="/login">Log in</Link></> : <>New here? <Link to="/register">Register</Link></>}
      </p>
    </div>
  );
}
