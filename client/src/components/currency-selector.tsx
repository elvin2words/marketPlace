import { useState } from "react";

export default function CurrencySelector() {
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [isExpanded, setIsExpanded] = useState(false);

  const currencies = [
    { code: "USD", symbol: "$", flag: "🇺🇸", name: "US Dollar" },
    { code: "ZWD", symbol: "Z$", flag: "🇿🇼", name: "Zimbabwe Dollar" },
    { code: "EUR", symbol: "€", flag: "🇪🇺", name: "Euro" },
    { code: "ZAR", symbol: "R", flag: "🇿🇦", name: "South African Rand" },
    { code: "GBP", symbol: "£", flag: "🇬🇧", name: "British Pound" },
    { code: "JPY", symbol: "¥", flag: "🇯🇵", name: "Japanese Yen" },
  ];

  const selectedCurrencyData = currencies.find(c => c.code === selectedCurrency);

  const handleCurrencyChange = (currency: typeof currencies[0]) => {
    setSelectedCurrency(currency.code);
    setIsExpanded(false);
    console.log("Currency changed to:", currency.code);
    // TODO: Implement currency conversion logic
  };

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
      <div className="flex flex-col space-y-2">
        {/* Main Currency Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="glass border-0 shadow-lg rounded-full w-14 h-14 flex flex-col items-center justify-center hover:scale-105 transition-all duration-200 group"
          title={`Current: ${selectedCurrencyData?.name}`}
        >
          <span className="text-xl">{selectedCurrencyData?.flag}</span>
          <span className="text-xs font-bold text-gray-700 dark:text-gray-300 group-hover:text-primary-600">
            {selectedCurrencyData?.code}
          </span>
        </button>

        {/* Expanded Currency Options */}
        {isExpanded && (
          <div className="animate-scale-in">
            {currencies
              .filter(c => c.code !== selectedCurrency)
              .map((currency) => (
                <button
                  key={currency.code}
                  onClick={() => handleCurrencyChange(currency)}
                  className="glass border-0 shadow-lg rounded-full w-12 h-12 flex flex-col items-center justify-center hover:scale-105 transition-all duration-200 group mb-2"
                  title={currency.name}
                >
                  <span className="text-lg">{currency.flag}</span>
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-400 group-hover:text-primary-600">
                    {currency.code}
                  </span>
                </button>
              ))}
          </div>
        )}

        {/* Exchange Rate Info */}
        <div className="glass border-0 shadow-lg rounded-lg p-3 mt-4 max-w-[200px]">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">
            <i className="fas fa-chart-line mr-1"></i>
            Exchange Rates
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>USD/EUR</span>
              <span className="text-green-600">0.85</span>
            </div>
            <div className="flex justify-between text-xs">
              <span>USD/ZAR</span>
              <span className="text-green-600">18.5</span>
            </div>
            <div className="flex justify-between text-xs">
              <span>USD/GBP</span>
              <span className="text-green-600">0.79</span>
            </div>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-500 mt-2 text-center">
            Updated live
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2 mt-4">
          <button
            className="glass border-0 shadow-lg rounded-full w-12 h-12 flex items-center justify-center hover:scale-105 transition-all duration-200 group"
            title="Language Settings"
          >
            <i className="fas fa-globe text-gray-600 dark:text-gray-400 group-hover:text-primary-600"></i>
          </button>
          
          <button
            className="glass border-0 shadow-lg rounded-full w-12 h-12 flex items-center justify-center hover:scale-105 transition-all duration-200 group"
            title="Theme Toggle"
            onClick={() => {
              document.documentElement.classList.toggle('dark');
            }}
          >
            <i className="fas fa-palette text-gray-600 dark:text-gray-400 group-hover:text-primary-600"></i>
          </button>

          <button
            className="glass border-0 shadow-lg rounded-full w-12 h-12 flex items-center justify-center hover:scale-105 transition-all duration-200 group"
            title="Customer Support"
          >
            <i className="fas fa-headset text-gray-600 dark:text-gray-400 group-hover:text-primary-600"></i>
          </button>
        </div>
      </div>

      {/* Backdrop for mobile close */}
      {isExpanded && (
        <div 
          className="fixed inset-0 -z-10"
          onClick={() => setIsExpanded(false)}
        ></div>
      )}
    </div>
  );
}