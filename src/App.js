import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CreatorDetails from "./pages/CreatorDetails";

function App() {
  return (
    <div className="app">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="logo">Creator<span>Discovery</span></Link>
          <nav>
            <Link to="/" className="nav-link">Home</Link>
          </nav>
        </div>
      </header>

      <main className="container main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/creator/:id" element={<CreatorDetails />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} CreatorDiscovery · By Rohit Jha</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
