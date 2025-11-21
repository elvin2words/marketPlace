import { useState } from "react";

export default function SecondaryNavigation() {
  const [selectedCurrency, setSelectedCurrency] = useState("USD");

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCurrency(e.target.value);
    console.log("Currency changed to:", e.target.value);
    // TODO: Implement currency conversion
  };

  return (
    <nav className="bg-primary-500 text-white py-3">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="flex justify-center space-x-8 flex-1">
            <a href="#" className="hover:text-yellow-300 transition-colors font-medium">
              Seasonal Sales & Promotions
            </a>
            <a href="#" className="hover:text-yellow-300 transition-colors font-medium">
              Deals on Sale Offers
            </a>
            <a href="#" className="hover:text-yellow-300 transition-colors font-medium">
              Gift Cards & Coupons
            </a>
            <a href="#" className="hover:text-yellow-300 transition-colors font-medium">
              Get on Credit & Promotion
            </a>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm">Currency:</span>
            <select 
              className="bg-white text-gray-800 border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:border-primary-500"
              value={selectedCurrency}
              onChange={handleCurrencyChange}
            >
              <option value="USD">USD - US Dollar</option>
              <option value="ZWD">ZWD - Zimbabwe Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="ZAR">ZAR - South African Rand</option>
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
}
