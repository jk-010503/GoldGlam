import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cartItems } = useCart();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navClass = ({ isActive }) =>
    'block px-3 py-2 rounded-xl transition-colors duration-200 ' +
    (isActive
      ? 'bg-yellow-400 text-gray-900 font-semibold'
      : 'text-gray-100 hover:bg-yellow-500/20 hover:text-yellow-300');

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 bg-[#593f02] border-b border-gray-700 overflow-x-hidden"
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-4 sm:px-6 max-w-full">
        
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-2xl tracking-wider text-white hover:text-yellow-400 transition-colors"
        >
          <span className="text-yellow-400">Gold</span>Glam
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2 text-sm flex-wrap">
          <NavLink to="/products" className={navClass}>Products</NavLink>
          <NavLink to="/about" className={navClass}>About Us</NavLink>
          <NavLink to="/contact" className={navClass}>Contact Us</NavLink>
          <NavLink to="/orders" className={navClass}>My Orders</NavLink>
          <NavLink to="/cart" className={navClass}>
            <div className="relative flex items-center">
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-xs text-black rounded-full px-1.5">
                  {totalItems}
                </span>
              )}
            </div>
          </NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-yellow-400"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-[#593f02] px-4 pb-4 space-y-2"
          >
            <NavLink to="/products" className={navClass}>Products</NavLink>
            <NavLink to="/about" className={navClass}>About Us</NavLink>
            <NavLink to="/contact" className={navClass}>Contact Us</NavLink>
            <NavLink to="/orders" className={navClass}>My Orders</NavLink>
            <NavLink to="/cart" className={navClass}>
  <div className="relative flex items-center gap-1">
    <ShoppingCart size={18} />
    <span>Cart</span>
    {totalItems > 0 && (
      <span className="absolute -top-2 -right-2 bg-yellow-400 text-xs text-black rounded-full px-1.5">
        {totalItems}
      </span>
    )}
  </div>
</NavLink>

          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
