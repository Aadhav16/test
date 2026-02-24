import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import logoImg from "figma:asset/b9c891023c94a90c9ddf57dd118e6210e9b22afe.png";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Blogs", path: "/blogs" },
  { label: "FAQ", path: "/faq" },
  {
    label: "Commute",
    path: "/commute",
    dropdown: [
      { label: "Discover", path: "/commute#discover" },
      { label: "Book", path: "/commute#book" },
      { label: "Track", path: "/commute#track" },
    ],
  },
];

function NavLink({
  item,
  isActive,
  onClose,
}: {
  item: (typeof navItems)[0];
  isActive: boolean;
  onClose?: () => void;
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (item.dropdown) {
    return (
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className={`group flex items-center gap-1 relative py-2 px-1 tracking-wide transition-all duration-300 ${
            isActive ? "text-[#8b5cf6]" : "text-[#c4b5d8] hover:text-[#8b5cf6]"
          }`}
        >
          {item.label}
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
          />
          <span
            className={`absolute bottom-0 left-0 h-[2px] bg-[#8b5cf6] transition-all duration-300 shadow-[0_0_8px_#8b5cf6] ${
              isActive ? "w-full" : "w-0 group-hover:w-full"
            }`}
          />
        </button>
        <AnimatePresence>
          {dropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full right-0 mt-2 w-44 rounded-xl border border-[#6d29d9]/30 bg-[#120824]/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(109,41,217,0.3)] overflow-hidden z-50"
            >
              {item.dropdown.map((sub) => (
                <Link
                  key={sub.label}
                  to={sub.path}
                  onClick={() => {
                    setDropdownOpen(false);
                    onClose?.();
                  }}
                  className="block px-4 py-3 text-[#c4b5d8] hover:text-white hover:bg-[#6d29d9]/20 transition-all duration-200 tracking-wide"
                >
                  {sub.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <Link
      to={item.path}
      onClick={onClose}
      className={`group relative py-2 px-1 tracking-wide transition-all duration-300 ${
        isActive ? "text-[#8b5cf6]" : "text-[#c4b5d8] hover:text-[#8b5cf6]"
      }`}
    >
      {item.label}
      <span
        className={`absolute bottom-0 left-0 h-[2px] bg-[#8b5cf6] transition-all duration-300 shadow-[0_0_8px_#8b5cf6] ${
          isActive ? "w-full" : "w-0 group-hover:w-full"
        }`}
      />
    </Link>
  );
}

export function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#6d29d9]/15 bg-[#0f0a1f]/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <img
            src={logoImg}
            alt="MotorVaazhi Logo"
            className="w-9 h-9 object-contain group-hover:drop-shadow-[0_0_12px_rgba(109,41,217,0.7)] transition-all duration-300"
          />
          <span className="text-white tracking-wider" style={{ fontSize: "18px", fontWeight: 600 }}>
            Motor<span className="text-[#8b5cf6]">Vaazhi</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8" style={{ fontSize: "14px" }}>
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              item={item}
              isActive={
                item.path === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.path)
              }
            />
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#c4b5d8] hover:text-[#8b5cf6] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-[#6d29d9]/15 bg-[#0f0a1f]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4" style={{ fontSize: "14px" }}>
              {navItems.map((item) => (
                <NavLink
                  key={item.label}
                  item={item}
                  isActive={
                    item.path === "/"
                      ? location.pathname === "/"
                      : location.pathname.startsWith(item.path)
                  }
                  onClose={() => setMobileOpen(false)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}