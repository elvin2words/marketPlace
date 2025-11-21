import { useState, useRef, useEffect } from "react";
import ProductCard from "@/components/product-card";
import type { ProductWithVendor } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

interface ProductCarouselProps {
  title: string;
  products: ProductWithVendor[];
  isLoading?: boolean;
  showViewAll?: boolean;
  subcategories?: string[];
}

export default function ProductCarousel({ 
  title, 
  products, 
  isLoading = false, 
  showViewAll = false,
  subcategories = []
}: ProductCarouselProps) {
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const checkScrollability = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScrollability();
    const handleResize = () => checkScrollability();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [products]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320; // Width of one product card plus gap
      const newScrollLeft = scrollContainerRef.current.scrollLeft + 
        (direction === 'left' ? -scrollAmount : scrollAmount);
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          {subcategories.length > 0 && (
            <div className="flex space-x-4 mt-2">
              {subcategories.map((sub) => (
                <a 
                  key={sub}
                  href="#" 
                  className="text-sm text-primary-600 hover:underline"
                  onClick={() => console.log("Subcategory clicked:", sub)}
                >
                  {sub}
                </a>
              ))}
            </div>
          )}
        </div>
        {showViewAll && (
          <button 
            className="text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1"
            onClick={() => console.log("View all clicked for:", title)}
          >
            <span>See All</span>
            <i className="fas fa-arrow-right"></i>
          </button>
        )}
      </div>
      
      <div className="relative">
        {/* Navigation Arrows */}
        {products.length > 6 && (
          <>
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full w-10 h-10 flex items-center justify-center ${
                canScrollLeft ? 'hover:bg-gray-50' : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <i className="fas fa-chevron-left text-gray-600"></i>
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full w-10 h-10 flex items-center justify-center ${
                canScrollRight ? 'hover:bg-gray-50' : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <i className="fas fa-chevron-right text-gray-600"></i>
            </button>
          </>
        )}

        {/* Products Container */}
        <div 
          ref={scrollContainerRef}
          className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4"
          onScroll={checkScrollability}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="flex-none w-72">
                <Skeleton className="w-full h-48 rounded-lg mb-4" />
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2 mb-2" />
                <Skeleton className="h-6 w-1/4" />
              </div>
            ))
          ) : products.length > 0 ? (
            products.map((product) => (
              <div key={product.id} className="flex-none w-72">
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            <div className="w-full text-center py-8 text-gray-500">
              No products available in this category.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
