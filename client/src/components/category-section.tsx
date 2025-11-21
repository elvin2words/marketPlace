import { useQuery } from "@tanstack/react-query";
import type { Category } from "@shared/schema";

export default function CategorySection() {
  const { data: generalCategories } = useQuery<Category[]>({
    queryKey: ["/api/categories/general"],
  });

  const { data: specializedCategories } = useQuery<Category[]>({
    queryKey: ["/api/categories/specialized"],
  });

  return (
    <div className="bg-white py-8 border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - General Categories */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
              Consumer Categories
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {generalCategories?.map((category) => (
                <a 
                  key={category.id}
                  href="#" 
                  className="flex items-center space-x-2 p-2 rounded hover:bg-white transition-colors"
                  onClick={() => console.log("Navigate to category:", category.slug)}
                >
                  <i className={`${category.icon} text-primary-500`}></i>
                  <span className="text-sm">{category.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Center Column - Promotional Section */}
          <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-lg p-6 text-white">
            <h3 className="text-2xl font-bold mb-4">Discover Mazenel MP</h3>
            <p className="mb-6">
              Your trusted marketplace for quality products from verified vendors worldwide.
            </p>
            
            {/* Quick Filters */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3">Quick Filters</h4>
              <div className="flex flex-wrap gap-2">
                {["Best Rated", "Under $50", "New Arrivals", "Free Delivery"].map((filter) => (
                  <span 
                    key={filter}
                    className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-opacity-30 transition-colors"
                    onClick={() => console.log("Apply filter:", filter)}
                  >
                    {filter}
                  </span>
                ))}
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white bg-opacity-10 rounded-lg p-3 text-center">
                <i className="fas fa-shield-alt text-2xl mb-2"></i>
                <div className="text-sm font-medium">100% Buyer Protection</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-3 text-center">
                <i className="fas fa-undo text-2xl mb-2"></i>
                <div className="text-sm font-medium">Free Returns</div>
              </div>
            </div>
          </div>

          {/* Right Column - Specialized Categories */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
              Specialized Categories
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {specializedCategories?.map((category) => (
                <a 
                  key={category.id}
                  href="#" 
                  className="flex items-center space-x-2 p-2 rounded hover:bg-white transition-colors"
                  onClick={() => console.log("Navigate to category:", category.slug)}
                >
                  <i className={`${category.icon} text-primary-500`}></i>
                  <span className="text-sm">{category.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
