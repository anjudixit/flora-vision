import { FaInstagram, FaTwitter, FaFacebookF, FaYoutube, FaLeaf } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-linear-to-br from-[#0F3D2E] via-[#14532D] to-[#1B4332] text-white pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <FaLeaf className="text-[#95D5B2] text-2xl" />

              <h2 className="text-3xl font-bold font-playfair">
                Flora Vision
              </h2>
            </div>

            <p className="text-[#C7D8CF] mt-5 leading-relaxed text-sm">
              Bringing nature into your home with premium plants,
              expert care tips, and AI-powered plant disease detection.
            </p>

            {/* Social Icons */}
            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              {[
                {
                  icon: <FaInstagram />,
                  link: "https://www.instagram.com",
                },
                {
                  icon: <FaTwitter />,
                  link: "https://twitter.com",
                },
                {
                  icon: <FaFacebookF />,
                  link: "https://www.facebook.com",
                },
                {
                  icon: <FaYoutube />,
                  link: "https://www.youtube.com",
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-[#2D6A4F] hover:scale-110 transition duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Company
            </h3>

            <ul className="space-y-4 text-[#C7D8CF] text-sm">
              <li className="hover:text-white cursor-pointer transition">
                About Us
              </li>
              <li className="hover:text-white cursor-pointer transition">
                Our Mission
              </li>
              <li className="hover:text-white cursor-pointer transition">
                Plant Care Blog
              </li>
              <li className="hover:text-white cursor-pointer transition">
                Disease Detection
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Support
            </h3>

            <ul className="space-y-4 text-[#C7D8CF] text-sm">
              <li className="hover:text-white cursor-pointer transition">
                Contact Us
              </li>
              <li className="hover:text-white cursor-pointer transition">
                FAQs
              </li>
              <li className="hover:text-white cursor-pointer transition">
                Customer Support
              </li>
              <li className="hover:text-white cursor-pointer transition">
                Track Order
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Legal
            </h3>

            <ul className="space-y-4 text-[#C7D8CF] text-sm">
              <li className="hover:text-white cursor-pointer transition">
                Privacy Policy
              </li>
              <li className="hover:text-white cursor-pointer transition">
                Terms of Service
              </li>
              <li className="hover:text-white cursor-pointer transition">
                Return Policy
              </li>
              <li className="hover:text-white cursor-pointer transition">
                Shipping Policy
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between py-6 text-sm text-[#C7D8CF]">
          <p>
            © 2026 Flora Vision. Made with 🌿 for plant lovers.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <button className="hover:text-white transition">
              Privacy Policy
            </button>

            <button className="hover:text-white transition">
              Terms
            </button>

            <button className="hover:text-white transition">
              Sitemap
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;