import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Kidrove</h3>
            <p className="text-sm">Empowering young minds with future-ready skills through innovative workshops and courses.</p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-purple-400 transition">About Us</a></li>
              <li><a href="#" className="hover:text-purple-400 transition">Our Courses</a></li>
              <li><a href="#" className="hover:text-purple-400 transition">Upcoming Workshops</a></li>
              <li><a href="#" className="hover:text-purple-400 transition">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-purple-400 transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-purple-400 transition">FAQs</a></li>
              <li><a href="#" className="hover:text-purple-400 transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-purple-400 transition">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>📧 hello@kidrove.com</li>
              <li>📞 +91 98765 43210</li>
              <li>💬 Mon-Fri, 10 AM - 7 PM</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2024 Kidrove. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;