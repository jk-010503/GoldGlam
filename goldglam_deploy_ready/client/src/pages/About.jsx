export default function About() {
  const galleryImages = [
    "https://i.etsystatic.com/22562645/r/il/815b99/3709484787/il_1588xN.3709484787_teh0.jpg",
    "https://img.freepik.com/premium-photo/gold-ring-background_29136-1318.jpg",
    "https://i.pinimg.com/originals/be/5e/31/be5e31f67418c381c70ffab376512ea5.jpg",
    "https://wallpaperaccess.com/full/3714986.jpg",
    "https://imgmedia.lbb.in/media/2020/09/5f4e7557125b041bc88d76cc_1598977367892.jpg",
    "https://statusuniversity.com/wp-content/uploads/2023/10/The-Timeless-Allure-of-Kushals-Fashion-Jewellery.jpg",
  ];

  return (
    <div className="bg-gradient-to-b from-[#f0deb3] to-white text-black min-h-screen px-6 py-12">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-display text-[#c79112] mb-6">About Us</h1>
        <p className="text-lg leading-relaxed text-black mb-6">
          At <span className="text-[#c79112] font-semibold">GoldGlam</span>, we
          believe jewelry is more than an accessory — it’s a statement of
          elegance and heritage. Our designs blend timeless craftsmanship with
          contemporary styles, creating pieces that can be treasured for
          generations.
        </p>
        <p className="text-lg leading-relaxed text-black mb-10">
          Each piece is carefully curated, using only premium materials, ensuring
          not just beauty but also durability. Whether it's a necklace for a
          wedding, a ring to mark an engagement, or a simple yet stunning bangle,
          GoldGlam offers luxury for every moment.
        </p>

        

        {/* Gallery Section */}
        <h2 className="text-3xl font-display text-[#c79112] mb-6">Our Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
              <img
                src={img}
                alt={`Gallery ${i + 1}`}
                className="w-full h-64 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
