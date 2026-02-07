import React, { useState } from 'react';

const Sect4 = () => {
  
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Leather sandals with buckles',
      price: '€65.00',
      originalPrice: '€85.00',
      image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80',
      sale: true,
      colors: ['brown', 'black']
    },
    {
      id: 2,
      name: 'Leather flip flop sandals',
      price: '€57.00',
      image: 'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=600&q=80',
      sale: false,
      colors: ['white']
    },
    {
      id: 3,
      name: 'Leather sandals with wide straps',
      price: '€60.00',
      image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80',
      sale: false,
      colors: ['black']
    },
    {
      id: 4,
      name: 'Leather sandals with buckles',
      price: '€72.00',
      image: 'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=600&q=80',
      sale: false,
      colors: ['white', 'black']
    },
    {
      id: 5,
      name: 'Leather slippers',
      price: '€62.00',
      image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80',
      sale: false,
      colors: ['beige']
    }
  ]);

  const handleImageChange = (productId, event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProducts(prev => prev.map(product => 
        product.id === productId
          ? { ...product, image: imageUrl }
          : product
      ));
    }
  };

  return (
    <div className="min-h-1/2 bg-stone-100 py-16 px-8">
      <div className="max-w-7xl mx-auto ">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-lg italic text-gray-600 mb-2" style={{ fontFamily: 'serif' }}>
            New collection
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900">
            Featured collection
          </h1>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* First Product - Top Left */}
          <div className="relative group overflow-hidden rounded-lg bg-white shadow-sm">
            <div className="aspect-[3/4] overflow-hidden">
              <img 
                src={products[0].image}
                alt={products[0].name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Sale Badge */}
              {products[0].sale && (
                <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  50% Sale
                </span>
              )}

              {/* Hover Overlay with Details */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {/* Color Options */}
                  <div className="flex gap-2 mb-3">
                    {products[0].colors.map((color, index) => (
                      <button 
                        key={index}
                        className="w-6 h-6 rounded-full border-2 border-white"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  
                  <h3 className="text-lg font-medium mb-2">{products[0].name}</h3>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl font-bold">{products[0].price}</span>
                    {products[0].originalPrice && (
                      <span className="text-sm line-through text-white/70">{products[0].originalPrice}</span>
                    )}
                  </div>

                  <button className="w-full bg-white text-gray-900 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Second Product - Top Middle */}
          <div className="relative group overflow-hidden rounded-lg bg-white shadow-sm">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={products[1].image}
                alt={products[1].name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex gap-2 mb-3">
                    {products[1].colors.map((color, index) => (
                      <button
                        key={index}
                        className="w-6 h-6 rounded-full border-2 border-white"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <h3 className="text-lg font-medium mb-2">{products[1].name}</h3>
                  <div className="text-xl font-bold mb-4">{products[1].price}</div>
                  <button className="w-full bg-white text-gray-900 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Third Product - Large Right (spans 2 rows) */}
          <div className="relative group overflow-hidden rounded-lg bg-white shadow-sm lg:row-span-2">
            <div className="aspect-[3/4] lg:aspect-auto lg:h-full overflow-hidden">
              <img 
                src={products[2].image}
                alt={products[2].name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex gap-2 mb-3">
                    {products[2].colors.map((color, index) => (
                      <button 
                        key={index}
                        className="w-6 h-6 rounded-full border-2 border-white"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <h3 className="text-lg font-medium mb-2">{products[2].name}</h3>
                  <div className="text-xl font-bold mb-4">{products[2].price}</div>
                  <button className="w-full bg-white text-gray-900 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Fourth Product - Bottom Left */}
          <div className="relative group overflow-hidden rounded-lg bg-white shadow-sm">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={products[3].image}
                alt={products[3].name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex gap-2 mb-3">
                    {products[3].colors.map((color, index) => (
                      <button 
                        key={index}
                        className="w-6 h-6 rounded-full border-2 border-white"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <h3 className="text-lg font-medium mb-2">{products[3].name}</h3>
                  <div className="text-xl font-bold mb-4">{products[3].price}</div>
                  <button className="w-full bg-white text-gray-900 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Fifth Product - Bottom Middle */}
          <div className="relative group overflow-hidden rounded-lg bg-white shadow-sm">
            <div className="aspect-[3/4] overflow-hidden">
              <img 
                src={products[4].image}
                alt={products[4].name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex gap-2 mb-3">
                    {products[4].colors.map((color, index) => (
                      <button 
                        key={index}
                        className="w-6 h-6 rounded-full border-2 border-white"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <h3 className="text-lg font-medium mb-2">{products[4].name}</h3>
                  <div className="text-xl font-bold mb-4">{products[4].price}</div>
                  <button className="w-full bg-white text-gray-900 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Sect4
