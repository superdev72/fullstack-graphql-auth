import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Posts from "./pages/Posts";
import CreatePost from "./pages/CreatePost";

function App() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const token = localStorage.getItem("token");

  return (
    <div style={{ padding: 20 }}>
      <nav>
        <Link to="/">Posts</Link> |{" "}
        {token ? (
          <>
            <Link to="/create">Create</Link> |{" "}
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/register">Register</Link> |{" "}
            <Link to="/login">Login</Link>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create" element={<CreatePost />} />
      </Routes>
    </div>
  );
}

export default App;
