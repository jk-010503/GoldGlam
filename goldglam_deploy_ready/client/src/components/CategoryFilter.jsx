import { GiDiamondRing, GiEarrings, GiBangles } from 'react-icons/gi';
import { FaNecklace } from 'react-icons/fa';
import { MdCategory } from 'react-icons/md';

export default function CategoryFilter({ selectedCategory, onSelectCategory }) {
  const categories = [
    { key: 'all', label: 'All', icon: <MdCategory /> },
    { key: 'rings', label: 'Rings', icon: <GiDiamondRing /> },
    { key: 'earrings', label: 'Earrings', icon: <GiEarrings /> },
    { key: 'bangles', label: 'Bangles', icon: <GiBangles /> },
    { key: 'necklace', label: 'Necklaces', icon: <FaNecklace /> },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-8">
      {categories.map((cat) => {
        const isActive = selectedCategory === cat.key;
        return (
          <button
            key={cat.key}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full border-2 text-sm font-medium tracking-wide transition-all duration-300 ${
              isActive
                ? 'bg-yellow-500 text-black border-yellow-500 shadow-lg shadow-yellow-500/30 scale-105'
                : 'border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black hover:shadow-lg hover:shadow-yellow-500/30'
            }`}
            onClick={() => onSelectCategory(cat.key)}
          >
            {cat.icon} {cat.label}
          </button>
        );
      })}
    </div>
  );
}
