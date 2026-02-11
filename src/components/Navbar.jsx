import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav className=" text-darkbrown  font-medium">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold">MyApp</h1>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6">
              <Link to="/" className="hover:text-lightbrown">
                Home
              </Link>
              <Link to="/about" className="hover:text-lightbrown">
                About
              </Link>
              <Link to="/contact" className="hover:text-lightbrown">
                Contact
              </Link>
            </div>

            {/* Mobile Button */}
            <button
              className="md:hidden text-2xl"
              onClick={() => setIsOpen(!isOpen)}
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden  px-4 pb-4 space-y-2">
            <Link to="/" className="block">
              Home
            </Link>
            <Link to="/about" className="block">
              About
            </Link>
            <Link to="/contact" className="block">
              Contact
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;
