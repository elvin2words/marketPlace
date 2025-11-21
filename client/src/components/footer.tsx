export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          
          {/* Contact Us */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <a 
                href="tel:+1234567890" 
                className="flex items-center space-x-2 hover:text-primary-300 transition-colors"
              >
                <i className="fas fa-phone"></i>
                <span>+1 (234) 567-890</span>
              </a>
              <a 
                href="mailto:support@mazenel.com" 
                className="flex items-center space-x-2 hover:text-primary-300 transition-colors"
              >
                <i className="fas fa-envelope"></i>
                <span>support@mazenel.com</span>
              </a>
            </div>
          </div>

          {/* Buy/Purchasing */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Buying</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary-300 transition-colors">Registration</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Money Back Guarantee</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Warranties</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Payment Methods</a></li>
            </ul>
          </div>

          {/* Sell */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Selling</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary-300 transition-colors">Start Selling</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">How to Sell</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Business Sellers</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Affiliation</a></li>
            </ul>
          </div>

          {/* Stay Connected */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Stay Connected</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-2xl hover:text-primary-300 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-2xl hover:text-primary-300 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-2xl hover:text-primary-300 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-2xl hover:text-primary-300 transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary-300 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Advertise with Us</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Blog & News</a></li>
            </ul>
          </div>

          {/* Store/Site */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Store</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary-300 transition-colors">Site Map</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-300 transition-colors">Help Center</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <h2 className="font-bold text-2xl text-primary-600">MAZENEL</h2>
              <span className="ml-2 text-lg">MARKETPLACE</span>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-400">
                &copy; 2024 Mazenel Marketplace. All rights reserved. | Secure Shopping Guaranteed
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Connecting vendors and buyers worldwide
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
