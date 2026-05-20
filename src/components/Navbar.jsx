import { useEffect, useState } from "react";
import LOGO from "../assets/images/logo.png";
import { MENU_LINKS } from "../utils/data";
import { Link } from "react-scroll";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <nav className="container mx-auto sticky top-5 z-10" aria-label="Main navigation">
      <div className="flex items-center justify-between rounded-full bg-white/25 border-[#fee6cc] backdrop-blur-[10px] m-5 p-3 md:p-4">
        <img className="h-7 ml-6 -mb-1" src={LOGO} alt="Portfolio logo" />

        <button
          className="md:hidden"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        <ul
          className={`${isOpen ? "flex" : "hidden"} menu-wrapper`}
          role="menubar"
        >
          {MENU_LINKS.map((item) => (
            <li key={item.id} role="none">
              <Link
                activeClass="active"
                to={item.to}
                smooth
                spy
                offset={item.offset}
                className="menu-item"
                role="menuitem"
              >
                {item.label}
              </Link>
            </li>
          ))}
          {/* Mobile Hire Me button */}
          <li role="none" className="md:hidden mt-2">
            <a
              href="#contact"
              className="block text-center text-sm font-medium text-white rounded-full px-6 py-2.5 bg-[linear-gradient(to_right,#f4a44f,#ac573f)] hover:scale-105 transition-transform duration-300"
            >
              Hire Me
            </a>
          </li>
        </ul>

        <a
          href="#contact"
          className="hidden md:block h-12 text-[15px] font-medium text-white rounded-full px-9 transition-transform duration-300 ease-in-out hover:scale-105 bg-[linear-gradient(to_right,#f4a44f,#ac573f)] hover:cursor-pointer leading-[48px] text-center"
        >
          Hire Me
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
