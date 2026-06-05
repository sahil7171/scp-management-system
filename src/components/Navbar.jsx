import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>SCP Management</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/records">Records</Link>
        <Link to="/classifications">Classifications</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

export default Navbar;