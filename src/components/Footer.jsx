import { FaTwitter, FaFacebookF, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
    <footer className="bg-white text-gray-900 border-t-2 border-gray-400">
        <div className="max-w-7xl max-auto px-6 py-6">
            {/* Top Section */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 ml-20">

                {/* Company */}
                <div>
                    <h4 className="text-gray-900 font-semibold mb-4">Company</h4>
                    <ul className="space-y-2 text-sm">
                        <li className="hover:text-green-900 cursor-pointer">Home</li>
                        <li className="hover:text-green-900 cursor-pointer">About Us</li>
                        <li className="hover:text-green-900 cursor-pointer">Academics</li>
                        <li className="hover:text-green-900 cursor-pointer">Notice</li>
                        <li className="hover:text-green-900 cursor-pointer">Contact</li>
                    </ul>
                </div>

                {/* Help */}
                <div>
                    <h4 className="text-gray-900 font-semibold mb-4">Help</h4>
                    <ul className="space-y-2 text-sm">
                     <li className="hover:text-green-900 cursor-pointer">Customer Support</li>
                     <li className="hover:text-green-900 cursor-pointer">Delivery Details</li>
                     <li className="hover:text-green-900 cursor-pointer">Privacy Policy</li>
                    </ul>
                </div>

                {/* Resources */}
                <div>
                    <h4 className="text-gray-900 font-semibold mb-4">Resources</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="hover:text-green-900 cursor-pointer">Stationary</li>
                      <li className="hover:text-green-900 cursor-pointer">Development Tutorial</li>
                      <li className="hover:text-green-900 cursor-pointer">How to - Blog</li>
                      <li className="hover:text-green-900 cursor-pointer">Youtube Playlist</li>
                    </ul>
                </div>

                {/* Install App */}
                <div>
                  <h4 className="text-gray-900 font-semibold mb-4">Install App</h4>
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Google Play"
                    className="w-40 mt-2"
                  />
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
             <p>© Copyright 2022, All Right Reserved By ClarityUI</p>

             {/* Icons */}
             <div className="flex gap-4 mt-4 md:mt-0">
              <FaTwitter className="hover:text-[#96BB7C] cursor-pointer"/>
               <FaFacebookF className="hover:text-[#96BB7C] cursor-pointer"/>
                <FaInstagram className="hover:text-[#96BB7C] cursor-pointer"/>
             </div>
            </div>
        </div>
    </footer>
 );
};

export default Footer;