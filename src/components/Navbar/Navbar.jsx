import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">AMRUTAM</h1>
      <ul className="nav-links">
        <li>Home</li>
        <li>Find Doctors</li>
        <li>About Us</li>
      </ul>
      <div className="nav-buttons">
        <button className="btn">Login</button>
        <button className="btn primary">Sign-up</button>
      </div>
    </nav>
  );
}
