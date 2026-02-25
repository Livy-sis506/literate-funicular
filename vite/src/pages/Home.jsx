import { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import heroImage from '../assets/home-cafe-fausse.webp';
import interiorImage from '../assets/gallery-cafe-interior.webp';
import ribeyeSteak from '../assets/gallery-ribeye-steak.webp';
import specialEvent from '../assets/gallery-special-event.webp';
import restaurantFrontEntrance from '../assets/Restaurant front entrance.webp';
import award2 from '../assets/Award 2.webp';

function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(false);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setIsEmailValid(e.target.validity.valid);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // Get CSRF token from meta tag
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

      const response = await fetch('/api/customers/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': csrfToken,
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setMessage(data.message || 'Successfully subscribed to our newsletter!');
        setEmail('');
        setIsEmailValid(false);
      } else {
        setStatus('error');
        setMessage(data.message || 'Failed to subscribe. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Network error. Please try again later.');
      console.error('Newsletter subscription error:', error);
    }
  };

  return (
    <section className="bg-gray-900 text-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-serif font-bold mb-4">Stay Updated</h2>
        <p className="text-gray-300 mb-4">Subscribe to our newsletter for special offers, seasonal menus, and exclusive events. We send approximately one email per month—just enough to keep you in the loop without cluttering your inbox.</p>
        <p className="text-gray-400 text-sm mb-8">You can contact us anytime to unsubscribe at <a href="mailto:unsubscribe@cafefausse.com" className="underline hover:text-gray-300 transition-colors">unsubscribe@cafefausse.com</a>.</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center">
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            required
            placeholder="Enter your email"
            className="px-4 py-3 rounded-md text-gray-900 flex-grow max-w-md focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
          <button
            type="submit"
            disabled={status === 'loading' || !isEmailValid}
            className="px-8 py-3 bg-white text-gray-900 rounded-md font-medium hover:bg-gray-100 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
        {status === 'success' && (
          <div className="mt-4 bg-green-600 text-white px-4 py-3 rounded-md">
            {message}
          </div>
        )}
        {status === 'error' && (
          <div className="mt-4 bg-red-600 text-white px-4 py-3 rounded-md">
            {message}
          </div>
        )}
      </div>
    </section>
  );
}

function Home() {
  // Slider settings similar to Sono restaurant
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    cssEase: 'linear',
    pauseOnHover: true,
    arrows: false,
  };

  // Slider slides data
  const slides = [
    {
      image: heroImage,
      title: 'Café Fausse',
      subtitle: 'Fine Italian Dining',
      description: 'Experience authentic Italian cuisine in an elegant atmosphere',
    },
    {
      image: ribeyeSteak,
      title: 'Award Winning',
      subtitle: 'Brisbane\'s Best Authentic Italian Restaurant',
      description: 'Crafted with the finest ingredients and traditional recipes',
    },
    {
      image: interiorImage,
      title: 'Tradition, Untouched',
      subtitle: 'Authentic Italian Experience',
      description: 'Where culinary excellence meets timeless tradition',
    },
    {
      image: specialEvent,
      title: 'Special Events',
      subtitle: 'Memorable Dining Experiences',
      description: 'Perfect for celebrations and intimate gatherings',
    },
    {
      image: restaurantFrontEntrance,
      title: 'Welcome',
      subtitle: 'Visit Our Restaurant',
      description: 'Step into an atmosphere of elegance and warmth',
    },
    {
      image: award2,
      title: 'Recognition',
      subtitle: 'Award-Winning Excellence',
      description: 'Recognized for our commitment to culinary excellence',
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Slider Section */}
      <section className="relative h-[60vh] md:h-[70vh]">
        <Slider {...sliderSettings} className="home-slider">
          {slides.map((slide, index) => (
            <div key={index}>
              <div className="relative h-[60vh] md:h-[70vh] flex items-center justify-center">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                ></div>
                <div className="absolute inset-0 bg-black opacity-40"></div>
                <div className="relative z-10 text-center text-white px-4 w-full">
                  <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 drop-shadow-lg">{slide.title}</h1>
                  <div className="inline-block bg-black bg-opacity-15 backdrop-blur-sm px-8 py-5 rounded-3xl mb-8">
                    <p className="text-xl md:text-2xl font-light mb-2">
                      {slide.subtitle}
                    </p>
                    {slide.description && (
                      <p className="text-lg md:text-xl font-light max-w-2xl mx-auto">
                        {slide.description}
                      </p>
                    )}
                  </div>
                  <div className="mt-8">
                    <a
                      href="#/reservations"
                      className="inline-block bg-white text-gray-900 px-8 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors duration-200 shadow-lg"
                    >
                      Reserve a Table
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Welcome Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
              Welcome to Café Fausse
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              {/* TODO: Add restaurant welcome text */}
              Experience authentic Italian cuisine in an elegant atmosphere. Our menu features traditional recipes passed down through generations, prepared with the finest local and imported ingredients.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              {/* TODO: Add more welcome text */}
              Whether you're celebrating a special occasion or enjoying an intimate dinner, our dedicated team ensures every visit is memorable.
            </p>
          </div>
          <div className="aspect-[4/3] bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg shadow-lg overflow-hidden">
            <img
              src={interiorImage}
              alt="Restaurant Interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Contact & Hours Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {/* Location */}
            <div className="p-6">
              <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Location</h3>


              <a
                href="https://maps.google.com/?q=1234 Culinary Ave, Suite 100, Washington, DC 20002"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 transition-colors cursor-pointer block"
              >
                1234 Culinary Ave, Suite 100<br />
                Washington, DC 20002
              </a>

            </div>

            {/* Hours */}
            <div className="p-6">
              <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Hours</h3>
              <p className="text-gray-600">Mon–Sat: 5:00 PM – 11:00 PM</p>
              <p className="text-gray-600">Sun: 5:00 PM – 9:00 PM</p>
            </div>

            {/* Contact */}
            <div className="p-6">
              <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Contact</h3>
              <p className="text-gray-600">
                <a href="tel:2025554567" className="hover:text-gray-900 transition-colors">
                  (202) 555-4567
                </a>
              </p>
              <p className="text-gray-600">
                <a href="mailto:info@cafefausse.com" className="hover:text-gray-900 transition-colors">
                  info@cafefausse.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <NewsletterSection />
    </div>
  );
}

export default Home;

