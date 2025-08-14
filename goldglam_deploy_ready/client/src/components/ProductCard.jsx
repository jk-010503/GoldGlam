import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa'; // cart icon

export default function ProductCard({ product, quantity, onAdd, onUpdateQuantity }) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="group bg-white rounded-2xl overflow-hidden border border-yellow-500/20 shadow-lg hover:shadow-yellow-500/30 transition-all duration-300"
    >
      {/* Product Image */}
      <div className="relative">
        <img
          src={product.imglink}
          alt={product.title}
          className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 bg-yellow-500 text-black text-xs font-semibold px-2 py-1 rounded-full shadow-md">
          {product.karat}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-display text-lg leading-tight text-gray-900 group-hover:text-yellow-600 transition-colors duration-300">
          {product.title}
        </h3>

        <div className="flex items-center justify-between mt-3 gap-2">
          <span className="text-yellow-600 font-bold text-lg">
            ₹{product.price.toLocaleString()}
          </span>

          {quantity > 0 ? (
            <div className="flex items-center gap-2">
              {/* Quantity Controls */}
              <div className="flex items-center border rounded-lg overflow-hidden text-sm">
                <button
                  onClick={() => onUpdateQuantity(product.id, -1)}
                  className="px-2 py-1 bg-red-500 text-white hover:bg-red-600"
                >
                  −
                </button>
                <span className="px-3 font-medium">{quantity}</span>
                <button
                  onClick={() => onUpdateQuantity(product.id, 1)}
                  className="px-2 py-1 bg-green-500 text-white hover:bg-green-600"
                >
                  +
                </button>
              </div>

              {/* Go to Cart Button */}
              <button
                onClick={() => navigate('/cart')}
                className="flex items-center gap-1 px-3 py-2 rounded-lg bg-[#593f02] text-white text-sm font-semibold hover:bg-[#c79112] hover:text-[#593f02] transition-colors duration-300"
              >
                <FaShoppingCart size={14} />
                Cart
              </button>
            </div>
          ) : (
            <button
              onClick={() => onAdd(product)}
              className="px-3 py-2 rounded-lg bg-yellow-500 text-black text-sm font-medium hover:bg-yellow-600 hover:text-white shadow-md hover:shadow-yellow-500/30 transition-all duration-300"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
