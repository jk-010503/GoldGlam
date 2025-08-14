import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Landing() {
  const images = [
    "https://wallpaperaccess.com/full/3714986.jpg",
    "https://imgmedia.lbb.in/media/2020/09/5f4e7557125b041bc88d76cc_1598977367892.jpg",
    "https://statusuniversity.com/wp-content/uploads/2023/10/The-Timeless-Allure-of-Kushals-Fashion-Jewellery.jpg",
    "https://i.etsystatic.com/22562645/r/il/815b99/3709484787/il_1588xN.3709484787_teh0.jpg"
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  const featuredProducts = [
    {
      name: "Royal Gold Necklace",
      price: "₹15,999",
      image: "https://i.etsystatic.com/22562645/r/il/815b99/3709484787/il_1588xN.3709484787_teh0.jpg",
    },
    {
      name: "Elegant Gold Ring",
      price: "₹9,499",
      image: "https://img.freepik.com/premium-photo/gold-ring-background_29136-1318.jpg",
    },
    {
      name: "Traditional Bangles Set",
      price: "₹12,299",
      image: "https://i.pinimg.com/originals/be/5e/31/be5e31f67418c381c70ffab376512ea5.jpg",
    }
  ];

  return (
    <div className="bg-gradient-to-b from-[#f0deb3] to-white px-10 min-h-[90vh]">
      {/* Hero Section */}
      <section className="container grid lg:grid-cols-2 gap-20 px-10 py-10 items-center">
        {/* Left Text Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-5xl md:text-6xl leading-tight">
            Crafted <span className="text-[#c79112]">Elegance</span>, Curated for You
          </h1>
          <p className="mt-4 text-lg text-[#593f02] max-w-xl">
            Explore bangles, necklaces, rings, and more — with impeccable craftsmanship and modern designs.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/products"
              className="px-6 py-3 rounded-2xl bg-[#c79112] text-[#593f02] font-semibold 
                         hover:bg-[#593f02] hover:text-white transition-colors duration-300"
            >
              Shop Now
            </Link>
            <a
              href="#featured"
              className="px-6 py-3 rounded-2xl bg-[#593f02] text-white font-semibold 
                         hover:bg-[#c79112] hover:text-[#593f02] transition-colors duration-300"
            >
              Featured
            </a>
          </div>
        </motion.div>

        {/* Right Image Section */}
        <div className="bg-white rounded-3xl p-1 shadow-glow overflow-hidden h-[380px] relative">
          <AnimatePresence>
            <motion.img
              key={currentImage}
              src={images[currentImage]}
              alt="jewelry"
              className="absolute inset-0 rounded-2xl w-full h-full object-cover"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(10px)" }}
              transition={{ duration: 1 }}
            />
          </AnimatePresence>
        </div>
      </section>

      {/* Why GoldGlam */}
      <center>
        <section id="featured" className="container p-10">
          <h2 className="font-display text-3xl mb-6">Why GoldGlam?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {["Premium Materials", "Expert Craftsmanship", "Lifetime Support"].map((text, i) => (
              <div
                key={i}
                className="bg-[#c79112]/70 p-4 rounded-2xl text-lg text-[#593f02] 
                           border border-black/5 hover:bg-[#c79112] hover:shadow-lg 
                           transition-all duration-300 transform hover:-translate-y-1"
              >
                {text}
              </div>
            ))}
          </div>
        </section>
      </center>

      {/* Featured Products */}
      <section className="container py-10">
        <h2 className="font-display text-3xl mb-8 text-center">Featured Products</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredProducts.map((product, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl 
                         transition-transform transform hover:-translate-y-1"
            >
              <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <p className="text-[#c79112] font-bold mt-2">{product.price}</p>
                <Link
                  to="/products"
                  className="mt-4 inline-block px-4 py-2 bg-[#c79112] text-white rounded-lg 
                             hover:bg-[#a8780d] transition-colors duration-300"
                >
                  View Product
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
