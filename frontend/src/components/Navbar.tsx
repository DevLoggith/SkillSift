import { useState } from "react";

interface NavItem {
  name: string;
  path: string;
}

const NAV_ITEMS: NavItem[] = [
  { name: "Home", path: "/" },
  { name: "Skills List", path: "/list" },
  { name: "Skills Charts", path: "/charts" },
  { name: "About", path: "/about" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  return (
    <nav className="px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <a href="/" className="text-xl font-bold">
          SkillSift
        </a>

        {/* desktop links */}
        <ul className="hidden md:flex gap-6">
          {NAV_ITEMS.map((item) => (
            <li key={item.name}>
              <a href={item.path} className="hover:text-sky-400">
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* mobile toggle button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          className="md:hidden p-2 rounded hover:bg-slate-800"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* mobile dropdown */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-3 pt-4 pb-2">
          {NAV_ITEMS.map((item) => (
            <li key={item.name}>
              <a
                href={item.path}
                onClick={() => setMenuOpen(false)}
                className="block py-1 hover:text-sky-400"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
