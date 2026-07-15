import "../../styles/Navbar.css";

function Navbar() {
  return (
    <nav>

      <div className="logo">
        <h2>The Invited Chef</h2>
      </div>

      <ul className="nav-links">

        <li><a href="#home">Home</a></li>

        <li><a href="#about">About</a></li>

        <li><a href="#packages">Packages</a></li>

        <li><a href="#platters">Platters</a></li>

        <li><a href="#contact">Contact</a></li>

      </ul>

      <button className="book-btn">
        Book Now
      </button>

    </nav>
  );
}

export default Navbar;