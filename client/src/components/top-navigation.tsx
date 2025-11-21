export default function TopNavigation() {
  return (
    <header className="bg-primary-600 text-white py-2 text-sm">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <span className="text-yellow-300">Welcome to Mazenel!</span>
          <div className="hidden md:flex space-x-4">
            <a href="#" className="hover:text-yellow-300 transition-colors">Today's Deals</a>
            <a href="#" className="hover:text-yellow-300 transition-colors">Swift Gift</a>
            <a href="#" className="hover:text-yellow-300 transition-colors">Store Locator</a>
            <a href="#" className="hover:text-yellow-300 transition-colors">Sell</a>
            <a href="#" className="hover:text-yellow-300 transition-colors">Digital Leaflets</a>
            <a href="#" className="hover:text-yellow-300 transition-colors">Delivery Tracking</a>
            <a href="#" className="hover:text-yellow-300 transition-colors">Contact Us</a>
            <a href="#" className="hover:text-yellow-300 transition-colors">Instore Services</a>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <a href="#" className="hover:text-yellow-300"><i className="fab fa-facebook-f"></i></a>
          <a href="#" className="hover:text-yellow-300"><i className="fab fa-twitter"></i></a>
          <a href="#" className="hover:text-yellow-300"><i className="fab fa-instagram"></i></a>
          <a href="#" className="hover:text-yellow-300"><i className="fab fa-linkedin-in"></i></a>
        </div>
      </div>
    </header>
  );
}
