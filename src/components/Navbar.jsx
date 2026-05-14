import { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Close mobile menu on window resize (if user switches to desktop while menu is open)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close menu when a link is clicked
  const handleLinkClick = () => setIsOpen(false);

  const navLinks = ["About", "Skills", "Projects", "Photography", "Contact"];

  return (
    <nav className="fixed top-0 w-full bg-[#0b0e14]/80 backdrop-blur-lg border-b border-white/10 z-50 px-6 md:px-8 py-4 flex justify-between items-center">
      {/* Logo */}
      <a href="#" className="text-xl font-bold text-white font-heading">
        Harshal Borse
      </a>

      {/* Desktop links (hidden on mobile) */}
      <ul className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
        {navLinks.map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="hover:text-[#4f8cff] transition-colors"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      {/* Hamburger button (visible only on mobile) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center group"
        aria-label="Toggle menu"
      >
        <span
          className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 ${
            isOpen ? "rotate-45 translate-y-1.5" : "-translate-y-1"
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-white rounded my-1.5 transition-opacity duration-300 ${
            isOpen ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 ${
            isOpen ? "-rotate-45 -translate-y-1.5" : "translate-y-1"
          }`}
        />
      </button>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 top-0 left-0 w-full h-full bg-[#0b0e14]/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${
          isOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-4"
        }`}
      >
        {navLinks.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={handleLinkClick}
            className="text-2xl font-heading font-semibold text-slate-300 hover:text-[#4f8cff] transition-colors"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;