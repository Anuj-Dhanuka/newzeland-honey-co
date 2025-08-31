import { useState } from "react";
import "./Header.css";

const Header = ({ cartItems }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <header className="sticky-header">
        <div className="header-container">
          <nav className="nav-left">
            <div className="quiz-link">
              <span>WHICH MANUKA IS FOR ME?</span>
            </div>
            <ul className="nav-list">
              <li>
                <a href="#" className="nav-link">
                  Shop
                </a>
              </li>
              <li>
                <a href="#" className="nav-link">
                  Explore
                </a>
              </li>
            </ul>
          </nav>

          <div className="logo-container">
            <a href="#" className="logo-link">
              <img
                src="/images/nz-honey-logo.svg"
                alt="New Zealand Honey Co.™"
                className="logo"
              />
            </a>
          </div>

          <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
            {mobileMenuOpen ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M12 4L4 12M4 4l8 8" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M1 2h14M1 8h14M1 14h14" />
              </svg>
            )}
          </button>

          {/* Right Navigation */}
          <nav className="nav-right">
            <ul className="nav-list">
              <li>
                <a href="#" className="nav-link">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="nav-link">
                  Rewards
                </a>
              </li>
              <li>
                <a href="#" className="nav-link">
                  Contact
                </a>
              </li>
            </ul>
            <div className="header-icons">
              <button className="icon-btn search-btn">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>
              <button className="icon-btn account-btn">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </button>
              <button className="icon-btn cart-btn">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="8" cy="21" r="1"></circle>
                  <circle cx="19" cy="21" r="1"></circle>
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
                </svg>
                <span className="cart-count">{cartItems}</span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <nav className={`mobile-nav ${mobileMenuOpen ? "active" : ""}`}>
        <ul className="nav-list">
          <li>
            <a
              href="#"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop
            </a>
          </li>
          <li>
            <a
              href="#"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Explore
            </a>
          </li>
          <li>
            <a
              href="#"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Rewards
            </a>
          </li>
          <li>
            <a
              href="#"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Header;
