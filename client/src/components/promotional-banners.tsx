export default function PromotionalBanners() {
  const banners = [
    {
      title: "Flash Sale",
      subtitle: "Up to 70% OFF",
      badge: "24h Left",
      gradient: "from-red-500 to-red-600",
      icon: "fas fa-bolt",
      textColor: "text-red-600",
    },
    {
      title: "New Arrivals",
      subtitle: "Latest Trends",
      badge: "Explore Now",
      gradient: "from-purple-500 to-purple-600",
      icon: "fas fa-star",
      textColor: "text-purple-600",
    },
    {
      title: "Free Shipping",
      subtitle: "Orders over $50",
      badge: "Shop Now",
      gradient: "from-green-500 to-green-600",
      icon: "fas fa-truck",
      textColor: "text-green-600",
    },
    {
      title: "Top Vendors",
      subtitle: "Verified Sellers",
      badge: "Discover",
      gradient: "from-blue-500 to-blue-600",
      icon: "fas fa-award",
      textColor: "text-blue-600",
    },
  ];

  return (
    <div className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {banners.map((banner, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-r ${banner.gradient} rounded-lg p-6 text-white relative overflow-hidden cursor-pointer hover:scale-105 transition-transform`}
              onClick={() => console.log("Banner clicked:", banner.title)}
            >
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2">{banner.title}</h3>
                <p className="text-sm mb-3">{banner.subtitle}</p>
                <span className={`bg-white ${banner.textColor} px-3 py-1 rounded-full text-xs font-bold`}>
                  {banner.badge}
                </span>
              </div>
              <i className={`${banner.icon} absolute top-2 right-2 text-3xl opacity-20`}></i>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
