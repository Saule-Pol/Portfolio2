import { Link } from "react-router-dom";


function Navigation() {
  return (
    <nav className="nav">
      <div className="nav-logo">My Portfolio</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navigation;