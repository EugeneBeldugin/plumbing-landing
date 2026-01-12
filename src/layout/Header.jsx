import { useState } from 'react';
import { FaPhone, FaBars, FaTimes } from 'react-icons/fa';
import Logo from '../components/Logo';
import Navigation from '../components/Navigation';
import Button from '../components/Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-t from-slate-900 to-slate-800 text-white py-4 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo/>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Navigation/>

            {/* Phone */}
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-b from-slate-700 to-slate-800 p-3 rounded-full shadow-lg">
                <FaPhone className="text-white text-lg"/>
              </div>
              <div>
                <p className="text-xs text-gray-400">24/7 Emergency Call</p>
                <a href="tel:123-456-7890" className="font-bold hover:text-secondary transition">
                  123-456-7890
                </a>
              </div>
            </div>

            {/* CTA Button */}
            <Button variant="secondary">GET A QUOTE</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes/> : <FaBars/>}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <Navigation mobile/>
            <div className="flex flex-col gap-4 mt-4">
              <a href="tel:123-456-7890" className="flex items-center gap-2">
                <FaPhone className="text-secondary"/>
                <span>123-456-7890</span>
              </a>
              <Button variant="secondary" className="w-full">
                GET A QUOTE
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;