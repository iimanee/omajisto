import React, { useState } from 'react';

const Sect3 = () => {
  const [images, setImages] = useState({
    luxurySneakers: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=80',
    running: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    heels: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80',
    boots: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&q=80'
  });

  const handleImageChange = (category, event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImages(prev => ({
        ...prev,
        [category]: imageUrl
      }));
    }
  };

  return (
    
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
              Premium Footwear
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Walk in Excellence
            </h1>
          </div>
          <button className="text-gray-700 hover:text-gray-900 flex items-center gap-2 font-medium">
            Shop All Shoes
            <span>→</span>
          </button>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Luxury Sneakers - Large Card */}
          <div className="md:col-span-1 lg:col-span-1 md:row-span-2">
            <div className="relative h-full min-h-[500px] rounded-3xl overflow-hidden group">
              {/* Background Image */}
              <img
                src={images.luxurySneakers} 
                alt="Luxury Sneakers" 
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Hover Overlay with Details */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {/* Color Options */}
                  <div className="flex gap-2 mb-3">
                    <button className="w-6 h-6 rounded-full border-2 border-white bg-blue-600" />
                    <button className="w-6 h-6 rounded-full border-2 border-white bg-gray-800" />
                    <button className="w-6 h-6 rounded-full border-2 border-white bg-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">Premium Leather Sneaker</h3>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold">$299</span>
                    <span className="text-sm line-through text-white/70">$399</span>
                  </div>

                  <button className="w-full bg-white text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="relative h-full p-8 flex flex-col justify-end z-10">
                <span className="bg-blue-600 text-white text-xs font-semibold px-4 py-2 rounded-full uppercase tracking-wide w-fit mb-auto">
                  New Season
                </span>
                
              </div>
            </div>
          </div>

          {/* Running - Tall Card */}
          <div className="md:row-span-2">
            <div className="relative h-full min-h-[500px] rounded-3xl overflow-hidden group">
              {/* Background Image */}
              <img
                src={images.running}
                alt="Running Shoes"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Hover Overlay with Details */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {/* Color Options */}
                  <div className="flex gap-2 mb-3">
                    <button className="w-6 h-6 rounded-full border-2 border-white bg-green-600" />
                  </div>

                  <h3 className="text-xl font-semibold mb-2">Ultra Performance Runner</h3>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold">$189</span>
                    <span className="text-sm line-through text-white/70">$249</span>
                  </div>

                  <button className="w-full bg-white text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="relative h-full p-8 flex flex-col justify-end z-10">
                <div className="text-white">
                  <h2 className="text-4xl md:text-5xl font-bold mb-3">
                    Running
                  </h2>
                  <p className="text-lg mb-6 text-white/90">
                    Performance & Speed
                  </p>
                  <button className="text-white font-semibold hover:underline">
                    View Collection
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Heels - Square Card */}
          <div>
            <div className="relative h-full min-h-[242px] rounded-3xl overflow-hidden group">
              {/* Background Image */}
              <img 
                src={images.heels} 
                alt="Heels" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              
              {/* Hover Overlay with Details */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {/* Color Options */}
                  <div className="flex gap-2 mb-3">
                    <button className="w-6 h-6 rounded-full border-2 border-white bg-black" />
                    <button className="w-6 h-6 rounded-full border-2 border-white bg-red-600" />
                    <button className="w-6 h-6 rounded-full border-2 border-white bg-pink-400" />
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-2">Elegant Stiletto</h3>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl font-bold">$159</span>
                    <span className="text-sm line-through text-white/70">$199</span>
                  </div>

                  <button className="w-full bg-white text-gray-900 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="relative h-full p-8 flex items-center justify-center z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  Heels
                </h2>
              </div>
            </div>
          </div>

          {/* Boots - Square Card */}
          <div>
            <div className="relative h-full min-h-[242px] rounded-3xl overflow-hidden group">
              {/* Background Image */}
              <img 
                src={images.boots} 
                alt="Boots" 
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Hover Overlay with Details */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {/* Color Options */}
                  <div className="flex gap-2 mb-3">
                    <button className="w-6 h-6 rounded-full border-2 border-white bg-amber-800" />
                    <button className="w-6 h-6 rounded-full border-2 border-white bg-black" />
                    <button className="w-6 h-6 rounded-full border-2 border-white bg-gray-600" />
                  </div>

                  <h3 className="text-lg font-semibold mb-2">Chelsea Boot</h3>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl font-bold">$229</span>
                    <span className="text-sm line-through text-white/70">$299</span>
                  </div>

                  <button className="w-full bg-white text-gray-900 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Content */}
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sect3