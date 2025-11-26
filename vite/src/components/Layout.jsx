import Navigation from './Navigation';

import facebookIcon from '../assets/icons/facebook w.png';
import instagramIcon from '../assets/icons/instagram w.png';
import twitterIcon from '../assets/icons/twitter w.png';
import tiktokIcon from '../assets/icons/tiktok w.png';
import snapchatIcon from '../assets/icons/snapchat w.png';


function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navigation />
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Contact</h3>
              <a
                href="https://maps.google.com/?q=1234 Culinary Ave, Suite 100, Washington, DC 20002"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors text-sm block"
              >
                1234 Culinary Ave, Suite 100<br />
                Washington, DC 20002
              </a>
              <p className="text-gray-300 text-sm mt-2">
                Phone: <a href="tel:2025554567" className="hover:text-white transition-colors">(202) 555-4567</a>
              </p>
              <p className="text-gray-300 text-sm">
                Email: <a href="mailto:info@cafefausse.com" className="hover:text-white transition-colors">info@cafefausse.com</a>
              </p>
            </div>

            {/* Hours */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Hours</h3>
              <p className="text-gray-300 text-sm">Monday - Saturday: 5:00 PM - 11:00 PM</p>
              <p className="text-gray-300 text-sm">Sunday: 5:00 PM - 9:00 PM</p>
            </div>

            {/* Social/Additional */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
              <p className="text-gray-300 text-sm mb-4">Stay connected for updates and special events</p>
              {/* Placeholder for social media icons */}
              <div className="flex space-x-3">
                {/* Facebook Icon */}
                <a href="#" className="block w-8 h-8">
                  <img
                    src={facebookIcon}
                    alt="Follow us on Facebook"
                    className="w-full h-full object-contain"
                  />
                </a>

                {/* Instagram Icon */}
                <a href="#" className="block w-8 h-8">
                  <img
                    src={instagramIcon}
                    alt="Follow us on Instagram"
                    className="w-full h-full object-contain"
                  />
                </a>

                {/* Twitter (X) Icon */}
                <a href="#" className="block w-8 h-8">
                  <img
                    src={twitterIcon}
                    alt="Follow us on Twitter"
                    className="w-full h-full object-contain"
                  />
                </a>

                {/* Snapchat Icon */}
                <a href="#" className="block w-8 h-8">
                  <img
                    src={snapchatIcon}
                    alt="Follow us on Snbapchat"
                    className="w-full h-full object-contain"
                  />
                </a>

                {/* Tiktok Icon */}
                <a href="#" className="block w-8 h-8">
                  <img
                    src={tiktokIcon}
                    alt="Follow us on Tiktok"
                    className="w-full h-full object-contain"
                  />
                </a>


              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-400 text-sm">© 2024 Café Fausse. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;

