
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">

        {/* Logo */}
        <div className="img-footer">
          <img
            src={require("../assets/footer-logo.png")}
            alt="Little Lemon logo"
          />
        </div>

        {/* Navigation */}
        <div className="footer-column">
          <h2 className="footer-header">Navigation</h2>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li>
              <a href={require("../assets/menu.webp")} target="_blank" rel="noreferrer">
                Menu
              </a>
            </li>
            <li><Link to="/reservations">Reservations</Link></li>
            <li><Link to="/order">Order</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h2 className="footer-header">Contact</h2>
          <ul className="footer-links">
            <li>Meldova Way,</li>
            <li>Chicago, IL 60601</li>
            <li className="footer-space"> (212) 555-0199</li>
            <li>
              <a href="mailto:info@littlelemon.com">
                info@littlelemon.com
              </a>
            </li>
          </ul>
        </div>

        {/* Connect */}
        <div className="footer-column">
          <h2 className="footer-header">Connect</h2>
          <ul className="footer-links">
            <li>
              <a href="https://www.facebook.com/thelittlelemonshop/"
                target="_blank" rel="noreferrer">
                Facebook
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/littlelemonmoon/"
                target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://twitter.com/LittleLemonMoon"
                target="_blank" rel="noreferrer">
                Twitter
              </a>
            </li>
          </ul>
        </div>

      </div>
    </footer>
  );
}
