import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes, FaFileDownload } from "react-icons/fa";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/research", label: "Research" },
  { to: "/teaching", label: "Teaching" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    `block px-3 py-2 rounded-md font-semibold transition-colors ${
      isActive
        ? "text-blue-700 bg-blue-50"
        : "text-blue-600 hover:text-blue-800 hover:bg-blue-50"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="font-bold text-blue-900 text-lg tracking-tight">
            Sam Sundar Singh
          </NavLink>

          {/* Desktop links */}
          <div className="hidden md:flex items-center space-x-2">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClasses}>
                {link.label}
              </NavLink>
            ))}
            <a
              href={process.env.PUBLIC_URL + "/Sam_Sundar_Singh_CV.pdf"}
              download
              className="ml-2 inline-flex items-center gap-2 px-3 py-2 rounded-md bg-blue-700 text-white font-semibold hover:bg-blue-800 transition-colors"
            >
              <FaFileDownload /> CV
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-blue-700 text-2xl p-2"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-blue-100 bg-white px-4 pb-3 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={linkClasses}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={process.env.PUBLIC_URL + "/Sam_Sundar_Singh_CV.pdf"}
            download
            className="flex items-center gap-2 px-3 py-2 rounded-md bg-blue-700 text-white font-semibold"
            onClick={() => setOpen(false)}
          >
            <FaFileDownload /> Download CV
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
