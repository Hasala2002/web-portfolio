import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { TbAlignRight } from "react-icons/tb";

const links = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/skills", label: "Skills" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navigation = ({ setRespNavState, navState }) => {
  // A hairline appears under the nav once the page has scrolled.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`nav-bar ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav">
        <Link to="/" className="nav-title">
          Hasala<span>.</span>
        </Link>
        <div className="nav-links">
          <button
            type="button"
            aria-label="Open menu"
            className={`res-nav-toggle ${navState ? "open" : ""}`}
            onClick={() => {
              setRespNavState(true);
            }}
          >
            <TbAlignRight />
          </button>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? "nav-link selected" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Navigation;
