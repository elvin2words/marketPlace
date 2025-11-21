import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { ProductWithVendor } from "@shared/schema";

export default function MainHeader() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  // Search functionality
  const { data: searchResults, isLoading: isSearching } = useQuery<ProductWithVendor[]>({
    queryKey: ["/api/products/search", searchQuery],
    enabled: searchQuery.length > 2,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() && searchResults && searchResults.length > 0) {
      // Navigate to first result or search results page
      window.location.href = `/product/${searchResults[0].id}`;
    }
  };

  return (
    <>
      {/* Main Header */}
      <div className="bg-white dark:bg-gray-900 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-3 sm:py-4">
            {/* Logo Section */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="text-center sm:text-left">
                <h1 className="text-lg sm:text-2xl lg:text-3xl xl:text-4xl font-bold bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                  MAZENEL
                </h1>
                <span className="text-xs sm:text-sm lg:text-base text-gray-600 dark:text-gray-400 font-medium tracking-wider">
                  MARKETPLACE
                </span>
              </div>
            </div>

            {/* Desktop Search */}
            <div className="hidden md:flex flex-1 max-w-xl lg:max-w-2xl mx-4 lg:mx-8 relative">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <input 
                    type="search" 
                    placeholder="Search products, brands, categories..." 
                    className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-all duration-200"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  />
                  <button 
                    type="submit"
                    className="absolute right-2 top-2 bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-md transition-all duration-200 transform hover:scale-105"
                  >
                    {isSearching ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <i className="fas fa-search"></i>
                    )}
                  </button>
                </div>
              </form>

              {/* Search Results Dropdown */}
              {isSearchFocused && searchQuery.length > 2 && searchResults && (
                <div className="absolute top-full left-0 right-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg mt-1 max-h-96 overflow-y-auto z-50">
                  {searchResults.length > 0 ? (
                    <div className="p-2">
                      {searchResults.slice(0, 8).map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center space-x-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer"
                          onClick={() => {
                            window.location.href = `/product/${product.id}`;
                            setSearchQuery("");
                          }}
                        >
                          <img 
                            src={product.imageUrl || "https://via.placeholder.com/40x40"} 
                            alt={product.name}
                            className="w-10 h-10 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 dark:text-white text-sm">{product.name}</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{product.vendor.businessName}</p>
                          </div>
                          <span className="text-primary-600 font-semibold">${product.price}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                      No products found
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Mobile Search Button */}
              <button 
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                onClick={() => setShowMobileSearch(!showMobileSearch)}
              >
                <i className={`fas ${showMobileSearch ? 'fa-times' : 'fa-search'} text-gray-600 dark:text-gray-400`}></i>
              </button>

              <button className="hidden sm:flex items-center space-x-2 hover:text-primary-600 transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                <i className="fas fa-user text-sm sm:text-base"></i>
                <span className="hidden lg:inline text-sm">Account</span>
              </button>
              <button className="hidden sm:flex items-center space-x-2 hover:text-primary-600 transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                <i className="fas fa-heart text-sm sm:text-base"></i>
                <span className="hidden lg:inline text-sm">Wishlist</span>
              </button>
              <button 
                className="flex items-center space-x-2 hover:text-primary-600 transition-colors relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={() => window.location.href = '/cart'}
              >
                <i className="fas fa-shopping-cart text-sm sm:text-base"></i>
                <span className="hidden lg:inline text-sm">Cart</span>
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full w-4 h-4 sm:w-5 sm:h-5 text-xs flex items-center justify-center animate-pulse">
                  3
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      {showMobileSearch && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-4 py-3 animate-scale-in">
          <form onSubmit={handleSearch} className="relative">
            <input 
              type="search" 
              placeholder="Search products..." 
              className="w-full px-4 py-3 pr-12 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <button 
              type="submit"
              className="absolute right-2 top-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-md transition-colors"
            >
              {isSearching ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <i className="fas fa-search"></i>
              )}
            </button>
          </form>

          {/* Mobile Search Results */}
          {searchQuery.length > 2 && searchResults && (
            <div className="mt-3 bg-gray-50 dark:bg-gray-800 rounded-lg max-h-64 overflow-y-auto">
              {searchResults.length > 0 ? (
                <div className="p-2 space-y-2">
                  {searchResults.slice(0, 5).map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center space-x-3 p-3 bg-white dark:bg-gray-700 rounded-lg cursor-pointer"
                      onClick={() => {
                        window.location.href = `/product/${product.id}`;
                        setSearchQuery("");
                        setShowMobileSearch(false);
                      }}
                    >
                      <img 
                        src={product.imageUrl || "https://via.placeholder.com/40x40"} 
                        alt={product.name}
                        className="w-10 h-10 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white text-sm">{product.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{product.vendor.businessName}</p>
                      </div>
                      <span className="text-primary-600 font-semibold">${product.price}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                  No products found
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}