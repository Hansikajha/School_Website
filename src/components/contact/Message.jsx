import { FaFacebookF, FaTwitter, FaInstagram, FaPaperPlane } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";

export default function ContactSection() {
  return (
    <div className="bg-gray-50">
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Left: Form */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-2xl font-semibold mb-2">Send Us a Message</h2>
          <p className="text-gray-500 mb-6">
            Fill out the form below and we'll get back to you as soon as possible.
          </p>

          <form className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-1">Subject</label>
              <input
                type="text"
                placeholder="What is this regarding?"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Message</label>
              <textarea
                rows="4"
                placeholder="How can we help you?"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-700 text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-green-800 transition"
            >
              <FaPaperPlane />
              Send Message
            </button>
          </form>
        </div>

        {/* Right: Map + Social */}
        <div className="space-y-6">
          
          {/* Map Placeholder */}
          <div className="bg-green-100 rounded-xl flex flex-col items-center justify-center h-64 text-center">
            <MdLocationOn className="text-green-700 text-4xl mb-2" />
            <p className="font-medium">123 Education Lane</p>
            <p className="text-sm text-gray-600">Springfield, ST 12345</p>
          </div>

          {/* Social */}
          <div className="bg-white rounded-xl shadow p-4">
            <h3 className="font-semibold mb-3">Follow Us</h3>
            <div className="flex gap-3">
              <a className="p-3 bg-green-100 rounded-lg text-green-700 hover:bg-green-200">
                <FaFacebookF />
              </a>
              <a className="p-3 bg-green-100 rounded-lg text-green-700 hover:bg-green-200">
                <FaTwitter />
              </a>
              <a className="p-3 bg-green-100 rounded-lg text-green-700 hover:bg-green-200">
                <FaInstagram />
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
    </div>
  );
}
