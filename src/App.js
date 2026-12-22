import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { FiArrowUp } from "react-icons/fi";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Research from "./components/Research";
import Publications from "./components/Publications";
import Teaching from "./components/Teaching";
import Gallery from "./components/Gallery";
import { Events } from "./components/Events";
import VisitorCounts from "./components/VisitorCounts";
import pages from "./pages.json";

const views = { Home, About, Contact, Research, Publications, Teaching, Gallery, "News & Events": Events };

function Page() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const label = pages[pathname.replace(/\/$/, "") || "/"];
    document.title = (label && label !== "Home" ? label + " | " : "") +
      "Sam Sundar Singh E | Agricultural & Resource Economics";
    const anchor = hash && document.getElementById(hash.slice(1));
    if (anchor) {
      anchor.scrollIntoView();
      anchor.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
      document.querySelector("main").focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Navbar />
    <main id="main" tabIndex="-1">
      <Routes>
        {Object.entries(pages).map(([path, name]) => {
          const Component = views[name];
          return <Route key={path} path={path} element={<Component />} />;
        })}
        <Route path="*" element={<div className="wrap section"><h1>Page not found</h1><Link to="/">Return home</Link></div>} />
      </Routes>
    </main>
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} Sam Sundar Singh E</span>
        <VisitorCounts />
        <Link to="/contact">Contact</Link>
        <a href="#top" onClick={event => {
          event.preventDefault();
          window.scrollTo(0, 0);
          document.querySelector("header a").focus();
        }}>Back to top <FiArrowUp /></a>
      </div>
    </footer>
  </>;
}

export default function App() {
  return <BrowserRouter future={{v7_startTransition: true, v7_relativeSplatPath: true}}><Page /></BrowserRouter>;
}
