import TopNavigation from "@/components/top-navigation";
import MainHeader from "@/components/main-header";
import SecondaryNavigation from "@/components/secondary-navigation";
import CategorySection from "@/components/category-section";
import PromotionalBanners from "@/components/promotional-banners";
import ProductCarousel from "@/components/product-carousel";
import MasonryLayout from "@/components/masonry-layout";
import Footer from "@/components/footer";
import FloatingChat from "@/components/floating-chat";
import CurrencySelector from "@/components/currency-selector";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { ProductWithVendor, Category } from "@shared/schema";

export default function Home() {
  const [viewMode, setViewMode] = useState<'carousel' | 'masonry'>('carousel');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const { data: topSellers, isLoading: topSellersLoading } = useQuery<ProductWithVendor[]>({
    queryKey: ["/api/products/top-sellers"],
  });

  const { data: featuredProducts, isLoading: featuredLoading } = useQuery<ProductWithVendor[]>({
    queryKey: ["/api/products/featured"],
  });

  const { data: newArrivals, isLoading: newArrivalsLoading } = useQuery<ProductWithVendor[]>({
    queryKey: ["/api/products/new-arrivals"],
  });

  const { data: allProducts, isLoading: allProductsLoading } = useQuery<ProductWithVendor[]>({
    queryKey: ["/api/products"],
  });

  const { data: electronicsProducts, isLoading: electronicsLoading } = useQuery<ProductWithVendor[]>({
    queryKey: ["/api/products/category", 2],
  });

  const { data: clothingProducts, isLoading: clothingLoading } = useQuery<ProductWithVendor[]>({
    queryKey: ["/api/products/category", 1],
  });

  const { data: homeProducts, isLoading: homeLoading } = useQuery<ProductWithVendor[]>({
    queryKey: ["/api/products/category", 3],
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavigation />
      <MainHeader />
      <SecondaryNavigation />
      <CategorySection />
      <PromotionalBanners />
      
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          
          {/* Top Sellers Section */}
          <ProductCarousel
            title="🔥 Top Sellers"
            products={topSellers || []}
            isLoading={topSellersLoading}
            showViewAll
          />

          {/* Editorial Section */}
          <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Top 5 Gadgets to Boost Your Productivity
                </h2>
                <p className="text-gray-600 mb-6">
                  Discover the latest tech innovations that successful professionals swear by. 
                  From smart home devices to cutting-edge wearables, these gadgets will transform your daily workflow.
                </p>
                <button className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors">
                  Read Full Guide
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Productivity gadgets workspace" 
                  className="rounded-lg shadow-md"
                />
                <img 
                  src="https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Digital productivity tools" 
                  className="rounded-lg shadow-md"
                />
              </div>
            </div>
          </section>

          {/* Electronics Section */}
          <ProductCarousel
            title="📱 Electronics & Entertainment"
            products={electronicsProducts || []}
            isLoading={electronicsLoading}
            showViewAll
            subcategories={["Smartphones", "TVs", "Cameras", "Wearables"]}
          />

          {/* Clothing Section */}
          <ProductCarousel
            title="👔 Clothing & Apparel"
            products={clothingProducts || []}
            isLoading={clothingLoading}
            showViewAll
            subcategories={["Shirts", "Dresses", "Shoes", "Accessories"]}
          />

          {/* Home & Garden Section */}
          <ProductCarousel
            title="🏡 Home & Garden"
            products={homeProducts || []}
            isLoading={homeLoading}
            showViewAll
            subcategories={["Furniture", "Decor", "Kitchen", "Garden"]}
          />

          {/* New Arrivals Section */}
          <ProductCarousel
            title="✨ New Arrivals"
            products={newArrivals || []}
            isLoading={newArrivalsLoading}
            showViewAll
          />

          {/* View Mode Toggle */}
          <section className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Discover Products</h2>
              <div className="flex space-x-2 bg-white rounded-lg p-1 shadow-sm">
                <button
                  onClick={() => setViewMode('carousel')}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    viewMode === 'carousel' 
                      ? 'bg-primary-600 text-white' 
                      : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  <i className="fas fa-list mr-2"></i>
                  Carousel View
                </button>
                <button
                  onClick={() => setViewMode('masonry')}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    viewMode === 'masonry' 
                      ? 'bg-primary-600 text-white' 
                      : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  <i className="fas fa-th mr-2"></i>
                  Pinterest View
                </button>
              </div>
            </div>

            {viewMode === 'masonry' && allProducts ? (
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">All Products - Pinterest Style</h3>
                <MasonryLayout products={allProducts} />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="glass rounded-lg p-6 text-center">
                  <i className="fas fa-fire text-4xl text-red-500 mb-4"></i>
                  <h3 className="font-bold text-lg mb-2">Hot Deals</h3>
                  <p className="text-gray-600">Limited time offers</p>
                </div>
                <div className="glass rounded-lg p-6 text-center">
                  <i className="fas fa-star text-4xl text-yellow-500 mb-4"></i>
                  <h3 className="font-bold text-lg mb-2">Top Rated</h3>
                  <p className="text-gray-600">Customer favorites</p>
                </div>
                <div className="glass rounded-lg p-6 text-center">
                  <i className="fas fa-rocket text-4xl text-blue-500 mb-4"></i>
                  <h3 className="font-bold text-lg mb-2">New Arrivals</h3>
                  <p className="text-gray-600">Fresh products</p>
                </div>
              </div>
            )}
          </section>

          {/* Social Media Integration */}
          <section className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">As Seen on Social</h2>
            <div className="text-center">
              <p className="text-xl mb-6">Discover trending products from Instagram and TikTok</p>
              <div className="flex justify-center space-x-4">
                <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors pinterest-hover">
                  <i className="fab fa-instagram mr-2"></i>Follow on Instagram
                </button>
                <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors pinterest-hover">
                  <i className="fab fa-tiktok mr-2"></i>Follow on TikTok
                </button>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* Currency Selector - Only on larger screens */}
      <CurrencySelector />

      <Footer />
      <FloatingChat />
    </div>
  );
}
