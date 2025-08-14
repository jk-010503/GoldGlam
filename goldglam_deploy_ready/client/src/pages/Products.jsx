import { useEffect, useMemo, useState } from 'react';
import products from '../assets/products.json';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [cat, setCat] = useState('all');
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('gg_cart')) || []);

  const filtered = useMemo(() => {
    let list = products.filter(
      p =>
        (cat === 'all' || p.category === cat) &&
        p.title.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.review - a.review);
    return list;
  }, [query, sort, cat]);

  const add = (prod) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === prod.id);
      return exists
        ? prev.map(p =>
            p.id === prod.id ? { ...p, quantity: p.quantity + 1 } : p
          )
        : [...prev, { ...prod, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart(prev =>
      prev
        .map(p =>
          p.id === id ? { ...p, quantity: p.quantity + amount } : p
        )
        .filter(p => p.quantity > 0)
    );
  };

  useEffect(() => {
    localStorage.setItem('gg_cart', JSON.stringify(cart));
  }, [cart]);

  const cats = ['all', ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <div className="container bg-[#f0deb3] p-10">
      <div className="flex flex-wrap gap-3 items-center mb-8">
  <input
    value={query}
    onChange={e => setQuery(e.target.value)}
    placeholder="Search jewelry..."
    className="flex-[2] min-w-[250px] px-4 py-3 rounded-2xl border"
  />
  <select
    value={cat}
    onChange={e => setCat(e.target.value)}
    className="flex-1 min-w-[150px] px-4 py-3 rounded-2xl border"
  >
    {cats.map(c => (
      <option key={c} value={c}>
        {c[0].toUpperCase() + c.slice(1)}
      </option>
    ))}
  </select>
  <select
    value={sort}
    onChange={e => setSort(e.target.value)}
    className="flex-1 min-w-[150px] px-4 py-3 rounded-2xl border"
  >
    <option value="featured">Featured</option>
    <option value="price-asc">Price: Low to High</option>
    <option value="price-desc">Price: High to Low</option>
    <option value="rating">Top Rated</option>
  </select>
</div>



      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map(p => (
          <ProductCard
            key={p.id}
            product={p}
            quantity={cart.find(c => c.id === p.id)?.quantity || 0}
            onAdd={() => add(p)}
            onUpdateQuantity={updateQuantity}
          />
        ))}
      </div>
    </div>
  );
}
