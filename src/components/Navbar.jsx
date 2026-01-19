import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.jpeg";

function Navbar() {
  return (
    <nav className="navbar">
      {/* LEFT: Logo + Links */}
      <div className="nav-left">
        <img src={logo} alt="logo" className="logo" />

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/movies">Movies</Link></li>
          <li><Link to="/new">New & Popular</Link></li>
          <li><Link to="/tv">TV Shows</Link></li>
          <li><Link to="/list">List</Link></li>
        </ul>
      </div>

      {/* RIGHT: Search input + button */}
      <div className="nav-right">
        <input
          type="text"
          placeholder="Search..."
          className="search-input"
        />
        <button className="search-btn">Search</button>
      </div>
    </nav>
  );
}

export default Navbar;
