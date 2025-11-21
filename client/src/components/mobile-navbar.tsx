import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function MobileNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: "fas fa-home" },
    { href: "/products", label: "Products", icon: "fas fa-box" },
    { href: "/categories", label: "Categories", icon: "fas fa-th-large" },
    { href: "/vendors", label: "Vendors", icon: "fas fa-store" },
    { href: "/cart", label: "Cart", icon: "fas fa-shopping-cart" },
    { href: "/vendor-dashboard", label: "Vendor", icon: "fas fa-dashboard" },
    { href: "/admin-dashboard", label: "Admin", icon: "fas fa-cog" },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full shadow-lg glass border-0"
          size="sm"
        >
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
        </Button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div 
            className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          ></div>
          
          <div className="absolute bottom-24 right-6 glass rounded-2xl p-4 min-w-[200px] animate-scale-in">
            <div className="space-y-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <div
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 cursor-pointer ${
                      location === item.href
                        ? 'bg-primary-600 text-white shadow-md'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-white hover:bg-opacity-20'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <i className={`${item.icon} w-5`}></i>
                    <span className="font-medium">{item.label}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation Bar for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 z-30 md:hidden">
        <div className="grid grid-cols-4 py-2">
          {navItems.slice(0, 4).map((item) => (
            <Link key={item.href} href={item.href}>
              <div className={`flex flex-col items-center py-2 px-1 cursor-pointer ${
                location === item.href
                  ? 'text-primary-600'
                  : 'text-gray-600 dark:text-gray-400'
              }`}>
                <i className={`${item.icon} text-lg mb-1`}></i>
                <span className="text-xs font-medium">{item.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}