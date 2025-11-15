import Navigation from './Navigation';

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
              <p className="text-gray-300 text-sm">1234 Culinary Ave, Suite 100</p>
              <p className="text-gray-300 text-sm">Washington, DC 20002</p>
              <p className="text-gray-300 text-sm mt-2">Phone: (202) 555-4567</p>
              <p className="text-gray-300 text-sm">Email: info@cafefausse.com</p>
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
              <p className="text-gray-300 text-sm">Stay connected for updates and special events</p>
              {/* Placeholder for social media icons */}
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

