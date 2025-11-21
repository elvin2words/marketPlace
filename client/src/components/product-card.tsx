import type { ProductWithVendor } from "@shared/schema";

interface ProductCardProps {
  product: ProductWithVendor;
}

export default function ProductCard({ product }: ProductCardProps) {
  const renderStars = (rating: string | null) => {
    if (!rating) return null;
    
    const ratingNum = parseFloat(rating);
    const fullStars = Math.floor(ratingNum);
    const hasHalfStar = ratingNum % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="flex items-center text-yellow-500 text-sm">
        {Array.from({ length: fullStars }).map((_, i) => (
          <i key={`full-${i}`} className="fas fa-star"></i>
        ))}
        {hasHalfStar && <i className="fas fa-star-half-alt"></i>}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <i key={`empty-${i}`} className="far fa-star"></i>
        ))}
      </div>
    );
  };

  const formatPrice = (price: string) => {
    return `$${parseFloat(price).toFixed(2)}`;
  };

  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 p-3 sm:p-4 cursor-pointer group pinterest-hover border border-gray-100 dark:border-gray-700"
      onClick={() => window.location.href = `/product/${product.id}`}
    >
      <div className="relative overflow-hidden rounded-lg mb-3">
        <img 
          src={product.imageUrl || "https://via.placeholder.com/300x200"} 
          alt={product.name}
          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 space-y-1">
          {product.isTopSeller && (
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              🔥 Top Seller
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              ✨ New
            </span>
          )}
          {product.isFeatured && (
            <span className="bg-purple-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              ⭐ Featured
            </span>
          )}
        </div>

        {/* Wishlist Icon */}
        <button 
          className="absolute top-2 right-2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            console.log("Add to wishlist:", product.id);
          }}
        >
          <i className="far fa-heart text-gray-600 hover:text-red-500"></i>
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="font-medium text-sm text-gray-800 dark:text-gray-200 line-clamp-2 leading-tight mb-2">
          {product.name}
        </h3>
        
        <div className="flex items-center space-x-2 mb-2">
          {renderStars(product.rating)}
          {product.reviewCount && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({product.reviewCount.toLocaleString()})
            </span>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-primary-600 text-lg">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-gray-500 dark:text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            
            {/* Quick Actions */}
            <div className="flex items-center space-x-1">
              <button 
                className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log("Add to wishlist:", product.id);
                }}
                title="Add to Wishlist"
              >
                <i className="far fa-heart text-gray-500 dark:text-gray-400 hover:text-red-500 text-sm"></i>
              </button>
              <button 
                className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log("Quick view:", product.id);
                }}
                title="Quick View"
              >
                <i className="fas fa-eye text-gray-500 dark:text-gray-400 hover:text-blue-500 text-sm"></i>
              </button>
            </div>
          </div>
          
          {/* Vendor Badge */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-1">
              <span className="text-gray-500 dark:text-gray-400 truncate max-w-[120px]">
                {product.vendor.businessName}
              </span>
              {product.vendor.verified && (
                <i className="fas fa-check-circle text-green-500 text-xs" title="Verified Vendor"></i>
              )}
            </div>
            <span className="text-gray-400 dark:text-gray-500">
              {product.stock || 0} left
            </span>
          </div>

          {/* Add to Cart Button */}
          <button 
            className="w-full mt-3 bg-primary-600 text-white py-2.5 rounded-lg hover:bg-primary-700 transition-all duration-200 text-sm font-medium transform hover:scale-105 active:scale-95"
            onClick={(e) => {
              e.stopPropagation();
              console.log("Add to cart:", product.id);
            }}
          >
            <i className="fas fa-shopping-cart mr-2"></i>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
