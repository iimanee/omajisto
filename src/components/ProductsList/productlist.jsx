import React, { useState, useMemo } from 'react';
import { Search, X, ShoppingCart, Star, Heart, Filter } from 'lucide-react';

const Client = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [favorites, setFavorites] = useState(new Set());
  const [filters, setFilters] = useState({
    category: [],
    size: [],
    color: [],
    priceRange: [0, 500],
    rating: 0,
    inStock: true,
  });

  // Fashion-specific product data with real image URLs
  const allProducts = [
    { id: 1, name: 'Premium Silk Blouse', price: 149, category: 'Hijabi Style', size: ['XS', 'S', 'M', 'L'], color: 'White', rating: 4.8, inStock: true, image: 'https://i.pinimg.com/736x/90/e6/b1/90e6b1820837335d0da127e0a9b69ccf.jpg' },
    { id: 2, name: 'Classic Denim Jacket', price: 129, category: 'Hijabi Style', size: ['S', 'M', 'L', 'XL'], color: 'White', rating: 4.7, inStock: true, image: 'https://i.pinimg.com/736x/c9/3c/69/c93c6999701c2bff38747dfac087bdb2.jpg' },
    { id: 3, name: 'Maxi Floral Dress', price: 189, category: 'Hijabi Style', size: ['XS', 'S', 'M', 'L', 'XL'], color: 'White', rating: 4.9, inStock: true, image: 'https://i.pinimg.com/736x/c9/cd/5e/c9cd5e722e75123998c38638297f66fa.jpg' },
    { id: 4, name: 'Black Leather Pants', price: 199, category: 'Hijabi Style', size: ['XS', 'S', 'M', 'L'], color: 'Black', rating: 4.6, inStock: true, image: 'https://i.pinimg.com/736x/3e/2c/a4/3e2ca4d2ca6e9fa8a69e63b1aed803b8.jpg' },
    { id: 5, name: 'Cashmere Sweater', price: 249, category: 'Suits', size: ['XS', 'S', 'M', 'L', 'XL'], color: 'Bleu', rating: 4.8, inStock: true, image: 'https://i.pinimg.com/736x/1d/08/77/1d0877fbfab4d58dbbfe58bf5a54207a.jpg' },
    { id: 6, name: 'Summer Linen Shorts', price: 89, category: 'Suits', size: ['XS', 'S', 'M', 'L'], color: 'Red', rating: 4.4, inStock: true, image: 'https://i.pinimg.com/736x/d0/50/1d/d0501dead53594f8af8048ee675bbbd8.jpg' },
    { id: 7, name: 'Oversized Blazer', price: 179, category: 'Suits', size: ['S', 'M', 'L', 'XL'], color: 'Red', rating: 4.7, inStock: true, image: 'https://i.pinimg.com/736x/84/f5/f9/84f5f93fd4d9d107e91519d55d58ecdb.jpg' },
    { id: 8, name: 'White T-Shirt', price: 49, category: 'Suits', size: ['XS', 'S', 'M', 'L', 'XL'], color: 'Black', rating: 4.5, inStock: true, image: 'https://i.pinimg.com/736x/82/0a/e3/820ae39fc6164c4e3b3ddc1980eea5fd.jpg' },
    { id: 9, name: 'Midi Skirt', price: 129, category: 'Hijabi Style', size: ['XS', 'S', 'M', 'L'], color: 'Navy', rating: 4.6, inStock: true, image: 'https://i.pinimg.com/1200x/ab/da/7f/abda7ffd56e2f2a4a25272b2368049f7.jpg' },
    { id: 10, name: 'Wool Coat', price: 329, category: 'Dresses', size: ['XS', 'S', 'M', 'L', 'XL'], color: 'White', rating: 4.9, inStock: false, image: 'https://i.pinimg.com/736x/52/8a/9c/528a9cba7e9c5536bae1cedb438e74d1.jpg' },
    { id: 11, name: 'High-Waist Jeans', price: 119, category: 'Dresses', size: ['XS', 'S', 'M', 'L', 'XL'], color: 'Red', rating: 4.7, inStock: true, image: 'https://i.pinimg.com/1200x/07/e6/17/07e617c5e57c33d403138626b57f146b.jpg' },
    { id: 12, name: 'Crop Top', price: 59, category: 'Dresses', size: ['XS', 'S', 'M', 'L'], color: 'Green', rating: 4.3, inStock: true, image: 'https://i.pinimg.com/736x/bd/6c/f9/bd6cf9d08d7b3fd4d0ffe9418117016b.jpg' },
    { id: 13, name: 'Leather Boots', price: 249, category: 'Dresses', size: ['5', '6', '7', '8', '9', '10'], color: 'Cream', rating: 4.8, inStock: true, image: 'https://i.pinimg.com/736x/b3/df/a1/b3dfa110b3f15aec4d9d1f8229131e5a.jpg' },
    { id: 14, name: 'Summer Hat', price: 45, category: 'Dresses', size: 'One Size', color: 'Green', rating: 4.2, inStock: true, image: 'https://i.pinimg.com/736x/25/56/31/2556310402aac8a4d6ba5fe7f18c3dbe.jpg' },
    { id: 15, name: 'Cargo Pants', price: 139, category: 'Casual', size: ['XS', 'S', 'M', 'L', 'XL'], color: 'Green', rating: 4.5, inStock: true, image: 'https://i.pinimg.com/1200x/e5/b1/d6/e5b1d697a9cb3a29493c377625e528dc.jpg' },
    { id: 16, name: 'Satin Camisole', price: 79, category: 'Casual', size: ['XS', 'S', 'M', 'L'], color: 'White', rating: 4.4, inStock: true, image: 'https://i.pinimg.com/736x/a5/4b/d0/a54bd0444d8bb4a1d16fdbf5e16a2c79.jpg' },
    { id: 17, name: 'Satin Camisole', price: 79, category: 'Casual', size: ['XS', 'S', 'M', 'L'], color: 'Cream', rating: 4.4, inStock: true, image: 'https://i.pinimg.com/736x/cd/09/33/cd0933f50295a6e4d409f32810e3329c.jpg' },
    { id: 18, name: 'Satin Camisole', price: 79, category: 'FootWear', size: ['XS', 'S', 'M', 'L'], color: 'Cream', rating: 4.4, inStock: true, image: 'https://i.pinimg.com/1200x/41/4d/f8/414df878b1c8413564dead9c5d22d0fa.jpg' },
    { id: 19, name: 'Satin Camisole', price: 79, category: 'FootWear', size: ['XS', 'S', 'M', 'L'], color: 'Red', rating: 4.4, inStock: true, image: 'https://i.pinimg.com/1200x/9c/4d/f1/9c4df1f9a9294e0c23753ae82e2c7f58.jpg' },
    { id: 20, name: 'Satin Camisole', price: 79, category: 'FootWear', size: ['XS', 'S', 'M', 'L'], color: 'Green', rating: 4.4, inStock: true, image: 'https://i.pinimg.com/736x/50/64/0d/50640dee7016c78f7f17cd3bf9fab492.jpg' },
    { id: 21, name: 'Satin Camisole', price: 79, category: 'FootWear', size: ['XS', 'S', 'M', 'L'], color: 'White', rating: 4.4, inStock: true, image: 'https://i.pinimg.com/736x/e0/ca/b5/e0cab5e81540a8c632ba0816ca88a543.jpg' },
    { id: 22, name: 'Satin Camisole', price: 79, category: 'Accessories', size: ['XS', 'S', 'M', 'L'], color: 'GOLD', rating: 4.4, inStock: true, image: 'https://i.pinimg.com/736x/21/8f/d6/218fd6f735a5662049db9bb2b20d7838.jpg' },
    { id: 23, name: 'Satin Camisole', price: 79, category: 'Accessories', size: ['XS', 'S', 'M', 'L'], color: 'GOLD', rating: 4.4, inStock: true, image: 'https://i.pinimg.com/1200x/14/7e/17/147e179632fc52873a398d655608772b.jpg' },
    { id: 24, name: 'Satin Camisole', price: 79, category: 'Accessories', size: ['XS', 'S', 'M', 'L'], color: 'GOLD', rating: 4.4, inStock: true, image: 'https://i.pinimg.com/736x/00/38/d4/0038d48a05a55934ea2a0bf0bbae805f.jpg' },
    { id: 25, name: 'Satin Camisole', price: 79, category: 'Accessories', size: ['XS', 'S', 'M', 'L'], color: 'GOLD', rating: 4.4, inStock: true, image: 'https://i.pinimg.com/736x/1e/97/f3/1e97f3f4f64fe4da4870067e437252a8.jpg' },
  ];

  // Filter and search logic
  const filteredProducts = useMemo(() => {  
    return allProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filters.category.length === 0 || filters.category.includes(product.category);
      const matchesPrice = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
      const matchesRating = product.rating >= filters.rating;
      const matchesStock = !filters.inStock || product.inStock;
      const matchesColor = filters.color.length === 0 || filters.color.includes(product.color);

      return matchesSearch && matchesCategory && matchesPrice && matchesRating && matchesStock && matchesColor;
    });
  }, [searchTerm, filters]);

  // Sorting logic
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    switch (sortBy) {
      case 'priceLow':
        return sorted.sort((a, b) => a.price - b.price);
      case 'priceHigh':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'newest':
        return sorted.reverse();
      default:
        return sorted;
    }
  }, [filteredProducts, sortBy]);

  // Pagination logic
  const itemsPerPage = 8;
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = sortedProducts.slice(startIdx, startIdx + itemsPerPage);

  const categories = ['Casual', 'Suits', 'Dresses', 'Hijabi Style', 'FootWear', 'Accessories'];
  const colors = ['White', 'Black', 'Blue', 'Red', 'Green', 'Cream', 'Beige', 'Multi', 'Camel', 'Rose'];

  const toggleCategory = (cat) => {
    setFilters(prev => ({
      ...prev,
      category: prev.category.includes(cat)
        ? prev.category.filter(c => c !== cat)
        : [...prev.category, cat]
    }));
    setCurrentPage(1);
  };

  const toggleColor = (col) => {
    setFilters(prev => ({
      ...prev,
      color: prev.color.includes(col)
        ? prev.color.filter(c => c !== col)
        : [...prev.color, col]
    }));
    setCurrentPage(1);
  };

  const toggleFavorite = (id) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  const resetFilters = () => {
    setFilters({
      category: [],
      size: [],
      color: [],
      priceRange: [0, 500],
      rating: 0,
      inStock: true,
    });
    setSearchTerm('');
    setSortBy('featured');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Fashion Collection</h1>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              <Filter size={24} />
            </button>
          </div>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by product name..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex gap-4 lg:gap-8">
          {/* Filters Sidebar */}
          <div className={`
            fixed lg:relative inset-0 lg:inset-auto z-30 lg:z-auto
            w-full lg:w-64 lg:shrink-0
            transform transition-transform duration-300
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            bg-white lg:bg-transparent
          `}>
            <div className="bg-white rounded-lg p-6 lg:sticky lg:top-24 h-screen lg:h-auto overflow-y-auto lg:overflow-visible">
              <div className="flex justify-between items-center mb-6 lg:hidden">
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>

              <h2 className="hidden lg:block text-lg font-semibold text-gray-900 mb-6">Filters</h2>

              {/* Category Filter */}
              <div className="mb-8 pb-8 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Category</h3>
                <div className="space-y-3">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.category.includes(cat)}
                        onChange={() => toggleCategory(cat)}
                        className="w-4 h-4 rounded border-gray-300 text-purple-900 cursor-pointer"
                      />
                      <span className="text-sm text-gray-700 group-hover:text-pink-600 transition-colors">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="mb-8 pb-8 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Color</h3>
                <div className="space-y-3">
                  {colors.slice(0, 6).map(col => (
                    <label key={col} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.color.includes(col)}
                        onChange={() => toggleColor(col)}
                        className="w-4 h-4 rounded border-gray-300 text-pink-600 cursor-pointer"
                      />
                      <span className="text-sm text-gray-700 group-hover:text-pink-600 transition-colors">{col}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8 pb-8 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Price Range</h3>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={filters.priceRange[1]}
                    onChange={(e) => {
                      setFilters(prev => ({
                        ...prev,
                        priceRange: [prev.priceRange[0], parseInt(e.target.value)]
                      }));
                      setCurrentPage(1);
                    }}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-600"
                  />
                  <div className="text-sm font-medium text-gray-900">
                    $0 - ${filters.priceRange[1]}
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-8 pb-8 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Rating</h3>
                <select
                  value={filters.rating}
                  onChange={(e) => {
                    setFilters(prev => ({ ...prev, rating: parseFloat(e.target.value) }));
                    setCurrentPage(1);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm"
                >
                  <option value="0">All Ratings</option>
                  <option value="4">4+ Stars</option>
                  <option value="4.5">4.5+ Stars</option>
                  <option value="4.8">4.8+ Stars</option>
                </select>
              </div>

              {/* Stock Filter */}
              <div className="mb-6">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.inStock}
                    onChange={(e) => {
                      setFilters(prev => ({ ...prev, inStock: e.target.checked }));
                      setCurrentPage(1);
                    }}
                    className="w-4 h-4 rounded border-gray-300 text-purple-900 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-pink-600 transition-colors">In Stock Only</span>
                </label>
              </div>

              {/* Reset Filters Button */}
              <button
                onClick={resetFilters}
                className="w-full py-2 px-4 bg-violet-500 hover:bg-purple-900 text-white rounded-lg  transition-colors font-medium text-sm"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Sorting Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <p className="text-gray-600 text-sm">
                Showing <span className="font-semibold text-gray-900">{paginatedProducts.length}</span> of <span className="font-semibold text-gray-900">{sortedProducts.length}</span> products
              </p>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-900 text-sm w-full sm:w-auto"
              >
                <option value="featured">Featured</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {/* Product Grid */}
            {paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-8">
                {paginatedProducts.map(product => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                  >
                    {/* Product Image */}
                    <div className="relative bg-linear-to-br from-gray-100 to-gray-200 h-56 sm:h-64 flex items-center justify-center overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      
                      {/* Out of Stock Overlay */}
                      {!product.inStock && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                          <span className="text-white font-bold text-center px-4">Out of Stock</span>
                        </div>
                      )}

                      {/* Favorite Button */}
                      <button
                        onClick={() => toggleFavorite(product.id)}
                        className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg hover:bg-pink-50 transition-colors z-10"
                      >
                        <Heart
                          size={20}
                          className={favorites.has(product.id) ? 'fill-pink-600 text-pink-600' : 'text-gray-600'}
                        />
                      </button>
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">
                        {product.category}
                      </p>
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-purple-900 transition-colors text-sm sm:text-base">
                        {product.name}
                      </h3>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-3">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-600 ml-1">
                          ({product.rating})
                        </span>
                      </div>

                      {/* Price and Button */}
                      <div className="flex justify-between items-center">
                        <span className="text-lg sm:text-xl font-bold text-gray-900">
                          ${product.price}
                        </span>
                        <button
                          disabled={!product.inStock}
                          className="p-2 bg-violet-500 hover:bg-purple-900 text-white rounded-lg  disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 transform group-hover:scale-110 active:scale-95"
                        >
                          <ShoppingCart size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-base sm:text-lg mb-4">No products found matching your filters.</p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2 bg-violet-500  text-white rounded-lg hover:bg-purple-900 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-1 sm:gap-2 flex-wrap">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base"
                >
                  Previous
                </button>

                {[...Array(totalPages)].map((_, i) => {
                  // Show limited page numbers on mobile
                  const page = i + 1;
                  const isVisible = 
                    totalPages <= 5 ||
                    page === 1 ||
                    page === totalPages ||
                    (page >= currentPage - 1 && page <= currentPage + 1);

                  if (!isVisible && (page === 2 || page === totalPages - 1)) {
                    return <span key={`dots-${i}`} className="text-gray-400">...</span>;
                  }

                  if (!isVisible) return null;

                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg font-medium transition-all text-sm ${
                        currentPage === page
                          ? 'bg-violet-500 hover:bg-purple-900 text-white'
                          : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Client;