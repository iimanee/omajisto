import React from 'react'
import Footer from '../Footer.jsx'

const Sect5 = () => {
    const categories = [
  {
    name: "Bracelets",
    items: 12,
    image:
      "https://i.pinimg.com/736x/94/b0/8e/94b08ee5fa27ba4acdc37d5b8b5df91f.jpg",
  },

  {
    name: "Earrings",
    items: 15,
    image:
      "https://plus.unsplash.com/premium_photo-1680181362119-5c9bf196805f?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZWFycmluZ3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Engagement Rings",
    items: 7,
    image:
      "https://i.pinimg.com/1200x/60/93/a5/6093a52aa24fa7c225dd1d5977a4eb84.jpg",
  },
  {
    name: "Necklaces",
    items: 11,
    image:
      "https://i.pinimg.com/736x/14/50/13/145013c6af6632a9dc69d9f5920a9681.jpg",
  },
  {
    name: "watches",
    items: 5,
    image:
      "https://i.pinimg.com/1200x/5e/31/bc/5e31bc0803b073370f29fdfe16e7a71c.jpg",
  },
];

  return (
    <section className="py-16">
      <h2 className="text-center text-3xl font-serif mb-12">Accessories</h2>

      <div className="flex flex-wrap justify-center gap-10">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="flex flex-col items-center cursor-pointer group"
          >
            {/* Circle Image */}
            <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden group-hover:scale-105 transition">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text */}
            <h3 className="mt-4 font-medium uppercase text-sm">{cat.name}</h3>
            <p className="text-gray-500 text-xs">({cat.items} items)</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Sect5
