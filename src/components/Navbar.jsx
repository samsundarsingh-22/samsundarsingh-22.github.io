import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { Download } from "./Shared";
import pages from "../pages.json";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  return <header id="top" onKeyDown={event => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current.focus();
    }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <div className="wrap nav">
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        <img src="/river.svg" width="42" height="40" alt="" />Sam Sundar Singh E
      </Link>
      <button ref={toggle} className="menu" aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <FiMenu />}
      </button>
      <nav id="links" aria-label="Main" className={open ? "open" : ""}>
        {Object.entries(pages).map(([path, name]) =>
          <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)}>{name}</NavLink>)}
        <Download onClick={() => setOpen(false)} />
      </nav>
    </div>
  </header>;
}
