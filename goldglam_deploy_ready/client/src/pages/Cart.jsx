
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Cart(){
  const [items, setItems] = useState(()=>{
    try { return JSON.parse(localStorage.getItem('gg_cart')) || [] } catch { return [] }
  });

  const subtotal = items.reduce((s,i)=> s + i.price * i.quantity, 0);
  const updateQty = (id, qty)=> setItems(items.map(i=> i.id===id ? {...i, quantity:Math.max(1, qty)} : i));
  const remove = (id)=> setItems(items.filter(i=> i.id!==id));

  useEffect(()=>{
    localStorage.setItem('gg_cart', JSON.stringify(items));
  }, [items]);

  return (
    <div className="container bg-[#f0deb3] px-10 py-10">
      <h1 className="font-display text-3xl mb-6">Your Cart</h1>
      {items.length===0 ? (
        <div className="bg-[#f0deb3] p-10 rounded-2xl text-center">
          <p className="mb-4">Your cart is empty.</p>
          <Link to="/products" className="mt-6 block text-center px-6 py-3 rounded-2xl bg[#f0deb3] text-black font-semibold"><button
  className="px-6 py-3 bg-[#c79112] text-white font-semibold rounded-lg 
             hover:bg-[#a8780d] transition-colors duration-300"
>
  Go shopping
</button>
</Link>
        </div>
      ):(
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {items.map(item=> (
              <div key={item.id} className="bg-white p-4 rounded-2xl flex items-center gap-4 border">
                <img src={item.imglink} alt={item.title} className="w-24 h-24 object-cover rounded-xl"/>
                <div className="flex-1">
                  <div className="font-medium">{item.title}</div>
                  <div className="text-sm text-black/60">₹{item.price.toLocaleString()}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={()=>updateQty(item.id, item.quantity-1)} className="px-3 py-2 border rounded-xl">-</button>
                  <input value={item.quantity} onChange={e=>updateQty(item.id, parseInt(e.target.value)||1)} className="w-12 text-center border rounded-xl py-2"/>
                  <button onClick={()=>updateQty(item.id, item.quantity+1)} className="px-3 py-2 border rounded-xl">+</button>
                </div>
                <button onClick={()=>remove(item.id)} className="ml-2 text-sm text-red-600">Remove</button>
              </div>
            ))}
          </div>
          <div className="bg-white p-6 rounded-2xl h-fit border">
            <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
            <div className="flex justify-between text-sm text-black/60 mt-1"><span>Shipping</span><span>₹0</span></div>
            <div className="border-t my-4"></div>
            <div className="flex justify-between font-semibold"><span>Total</span><span>₹{subtotal.toLocaleString()}</span></div>
            <Link to="/order" className="mt-6 block text-center px-6 py-3 rounded-2xl bg[#f0deb3] text-black font-semibold"><button
  className="px-6 py-3 bg-[#c79112] text-white font-semibold rounded-lg 
             hover:bg-[#a8780d] transition-colors duration-300"
>
  Proceed to Order
</button>
</Link>
          </div>
        </div>
      )}
    </div>
  );
}
