import { FiSearch } from 'react-icons/fi';

export default function SearchSortBar({ search, onSearch, sort, onSort }) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-8">
      {/* Search Box */}
      <div className="relative w-72">
        <FiSearch className="absolute top-3 left-3 text-yellow-600" size={18} />
        <input
          type="text"
          placeholder="Search jewelry..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="pl-10 pr-4 py-2 border border-yellow-500/40 rounded-full w-full 
                     shadow-md focus:ring-2 focus:ring-yellow-500 focus:outline-none 
                     bg-white text-gray-900 placeholder-gray-500 
                     hover:border-yellow-500 transition-all duration-300"
        />
      </div>

      {/* Sort Dropdown */}
      <select
        value={sort}
        onChange={(e) => onSort(e.target.value)}
        className="px-4 py-2 border border-yellow-500/40 rounded-full shadow-md 
                   focus:ring-2 focus:ring-yellow-500 focus:outline-none 
                   bg-white text-gray-900 hover:border-yellow-500 
                   transition-all duration-300"
      >
        <option value="">Sort By</option>
        <option value="priceLow">💰 Price: Low to High</option>
        <option value="priceHigh">💎 Price: High to Low</option>
        <option value="review">⭐ Top Rated</option>
      </select>
    </div>
  );
}
