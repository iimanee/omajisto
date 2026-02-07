import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";



const Sect2 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 4;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const getVisibleItems = () => {
    const visible = [];
    for (let i = 0; i < itemsPerView; i++) {
      visible.push(products[(currentIndex + i) % products.length]);
    }
    return visible;
  };
  const products = [
    {
      id: 1,
      image:
        "https://i.pinimg.com/736x/c0/7c/fe/c07cfef486515b2ccbd7c1f7101ccee2.jpg",
    },
    {
      id: 2,
    
      image:
        "https://i.pinimg.com/1200x/56/65/56/5665564d2a22809988551cb007284ab5.jpg",
    },
    {
      id: 3,
    
      image:
        "https://i.pinimg.com/1200x/3e/81/6a/3e816a144d775c21b24c8041515e426e.jpg",
    },
    {
      id: 4,
    
      image:
        "https://i.pinimg.com/736x/27/70/6f/27706f85db38d61c447a9ccc3b81923e.jpg",
    },
    {
      id: 5,
    
      image:
        "https://i.pinimg.com/736x/a3/13/ba/a313ba586abb739ec4632b58682bed87.jpg",
    },
  ];


  return (
    <section className="bg-white text-black px-10 py-8 overflow-x-hidden">
      <h2 className="text-center text-3xl font-serif mb-12">Our Categories</h2>

      <div className="relative">
        <div className="grid grid-cols-4 gap-6">
          {getVisibleItems().map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-xl group h-100"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition" />

              <div className="absolute bottom-0 left-0 right-0  from-slate-900 via-slate-900/50 to-transparent p-4" />

              <h3 className="absolute bottom-4 left-4 text-sm tracking-wide">
                {item.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 -translate-x-12 p-2 rounded-full  hover:bg-black/15 transition z-20"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 translate-x-12 p-2 rounded-full  hover:bg-black/15 transition z-20"
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {products.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition ${
                idx === currentIndex ? "bg-black w-6" : "bg-white/40"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Sect2
