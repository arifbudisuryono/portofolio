import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import Navbar from "../fragments/Navbar";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header className="relative z-20 py-6 md:py-8">
      <div className="container flex items-center justify-between">
        <Link to="/" className="text-4xl font-semibold" aria-label="Arif, home">
          Arif<span className="text-primary"> .</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Navbar className="flex gap-8" />
          <Link to="/contact" className="btn btn-outline">
            Hire me
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 p-2 text-primary md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX className="size-8" /> : <FiMenu className="size-8" />}
        </button>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full bg-panel shadow-xl md:hidden">
          <Navbar
            className="container flex flex-col items-start gap-5 py-8 text-xl"
            onNavigate={() => setIsOpen(false)}
          />
        </div>
      )}
    </header>
  );
};

export default Header;
