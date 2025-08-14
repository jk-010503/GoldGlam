import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Order() {
  const [placed, setPlaced] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate order placing delay
    const timer = setTimeout(() => {
      setPlaced(true);

      // Get current cart from localStorage
      const cart = JSON.parse(localStorage.getItem("gg_cart")) || [];

      if (cart.length > 0) {
        // Save order in "gg_orders"
        const orders = JSON.parse(localStorage.getItem("gg_orders")) || [];
        const newOrder = {
          date: new Date().toISOString(),
          items: cart,
          total: cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          ),
        };
        localStorage.setItem("gg_orders", JSON.stringify([newOrder, ...orders]));

        // Clear the cart
        localStorage.removeItem("gg_cart");
      }
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const featuredProducts = [
    {
      name: "Royal Gold Necklace",
      price: "₹15,999",
      image:
        "https://i.etsystatic.com/22562645/r/il/815b99/3709484787/il_1588xN.3709484787_teh0.jpg",
    },
    {
      name: "Elegant Gold Ring",
      price: "₹9,499",
      image:
        "https://img.freepik.com/premium-photo/gold-ring-background_29136-1318.jpg",
    },
    {
      name: "Traditional Bangles Set",
      price: "₹12,299",
      image:
        "https://i.pinimg.com/originals/be/5e/31/be5e31f67418c381c70ffab376512ea5.jpg",
    },
  ];

  return (
    <div className="container bg-gradient-to-b from-[#f0deb3] to-white px-10 py-16 min-vh-screen">
      <center>
        <h1 className="font-display text-3xl mb-6">Thank You!</h1>

        {!placed ? (
          <div className="bg-white p-10 rounded-2xl border shadow-md">
            Placing your order...
          </div>
        ) : (
          <div className="bg-white p-10 rounded-2xl border text-center shadow-md">
            <div className="text-5xl">✅</div>
            <h2 className="font-display text-2xl mt-2">Order Confirmed</h2>
            <p className="text-black/70">
              We’ve sent a confirmation email. Your items will be shipped soon.
            </p>
            <Link
              to="/orders"
              className="inline-block mt-4 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition"
            >
              View My Orders
            </Link>
          </div>
        )}

        {placed && (
          <section className="mt-12">
            <h2 className="font-display text-2xl mb-6">You May Also Like</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredProducts.map((product, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-transform transform hover:-translate-y-1"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <p className="text-[#c79112] font-bold mt-2">
                      {product.price}
                    </p>
                    <Link
                      to="/products"
                      className="mt-4 inline-block px-4 py-2 bg-[#c79112] text-white rounded-lg hover:bg-[#a8780d] transition-colors duration-300"
                    >
                      View Product
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </center>
    </div>
  );
}
