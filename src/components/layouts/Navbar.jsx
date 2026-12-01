import { useState } from "react";
import { Link } from "react-router";
import { PencilLine, LogOut, Menu, X } from "lucide-react";
const navLinks = [
  { to: "/", label: "Feed" },
  { to: "/posts/new", label: "New Post" },
  { to: "/notifications", label: "Notifications", badge: 5 },
  { to: "/profile", label: "Profile" },
];
function Navbar() {
  // L1
  const [isOpen, setIsOpen] = useState(false);
  // L3 => Handler
  const toggleHandler = () => {
    setIsOpen(!isOpen);
  };
  // L4 => JSx
  return (
    <header className="border-b border-line bg-surface">
      <div className="max-w-page mx-auto flex items-center justify-between px-4 py-4 max-md: flex-wrap">
        <Link
          to="/"
          className="text-2xl font-bold text-ink flex items-center gap-2"
        >
          <PencilLine className="size-6 text-primary" />
          Blog
        </Link>
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={toggleHandler}
          className="hidden rounded-md border border-line p-2 max-md:block"
        >
          {isOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
        <nav
          aria-label="Main navigation"
          className={`max-md:w-full ${isOpen ? "" : "max-md:hidden"}`}
        >
          <ul className="flex items-center gap-6 text-sm text-ink max-md:gap-3 max-md:pt-4 max-md:flex-col">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="flex items-center gap-2 hover:text-primary"
                >
                  {link.label}
                  {link.badge && (
                    <span className="rounded-full bg-red-500 px-2 py-1 text-xs font-bold text-white">
                      {link.badge}
                    </span>
                  )}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/login"
                className="flex items-center gap-2 hover:text-primary"
              >
                Logout
                <LogOut className="size-6 text-primary" />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
