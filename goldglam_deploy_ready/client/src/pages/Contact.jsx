export default function Contact() {
  const galleryImages = [
    "https://i.etsystatic.com/22562645/r/il/815b99/3709484787/il_1588xN.3709484787_teh0.jpg",
    "https://img.freepik.com/premium-photo/gold-ring-background_29136-1318.jpg",
    "https://i.pinimg.com/originals/be/5e/31/be5e31f67418c381c70ffab376512ea5.jpg"
  ];

  return (
    <div className="bg-gradient-to-b from-[#f0deb3] to-white min-h-screen px-20 py-12">
      <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-[70%_30%] items-start">
        
        {/* Left - Contact Form */}
        <div>
          <h1 className="text-4xl font-display text-[#c79112] mb-6">Contact Us</h1>
          <p className="text-lg text-gray-700 mb-8">
            Have questions or need assistance? Fill out the form below and our team will get back to you shortly.
          </p>
          
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c79112]"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c79112]"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c79112]"
              ></textarea>
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-[#c79112] text-white rounded-lg hover:bg-[#a8780d] transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Right - Vertical Image Gallery */}
        <div className="grid px-10 gap-6">
          {galleryImages.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg">
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-50 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
