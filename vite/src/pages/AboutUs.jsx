import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import chefAwardCeremony1 from '../assets/Chef award ceremony 1.webp';
import chefAwardCeremony2 from '../assets/Chef award ceremony 2.webp';
import chef3 from '../assets/Chef 3.webp';
import chef4 from '../assets/Chef 4.webp';
import theChef1 from '../assets/The chef 1.webp';
import theChef2 from '../assets/The chef 2.webp';
import spaghettiAndBeef from '../assets/Spaghetti and beef.webp';
import carbonara from '../assets/Carbonara.webp';

function AboutUs() {
  // Slider settings (same as Home page)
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

  // Historical restaurant images for slider
  const historicalImages = [
    { image: chef3, alt: 'Chef 3' },
    { image: chef4, alt: 'Chef 4' },
    { image: theChef1, alt: 'The Chef 1' },
    { image: theChef2, alt: 'The Chef 2' },
    { image: spaghettiAndBeef, alt: 'Spaghetti and Beef' },
    { image: carbonara, alt: 'Carbonara' },
  ];

  const founders = [
    {
      name: 'Chef Antonio Rossi',
      role: 'Co-Founder & Executive Chef',
      description: 'Brings traditional Italian flavors with modern culinary innovation, creating unforgettable dining experiences for every guest.',
      image: chefAwardCeremony2
    },
    {
      name: 'Maria Lopez',
      role: 'Co-Founder & General Manager',
      description: 'Ensures exceptional service and maintains our commitment to quality, local sourcing, and creating a welcoming atmosphere.',
      image: chefAwardCeremony1
    }
  ];

  return (
    <div className="bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About Us</h1>
          <p className="text-xl text-gray-300">Our story, passion, and commitment to excellence</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] rounded-lg shadow-lg overflow-hidden order-2 md:order-1">
            <Slider {...sliderSettings} className="about-us-slider">
              {historicalImages.map((item, index) => (
                <div key={index}>
                  <div className="aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </Slider>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Founded in 2010 by Chef Antonio Rossi and Maria Lopez, Café Fausse was born from a passion for blending traditional Italian flavors with modern innovation to deliver unforgettable dining experiences.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Our commitment to quality shines through in every dish we serve. We source the finest local ingredients and authentic Italian imports, ensuring each meal is a celebration of exceptional taste and craftsmanship.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              At Café Fausse, we believe great food brings people together. Whether you're celebrating a special occasion or enjoying an intimate dinner, we're dedicated to making every visit memorable through impeccable service and culinary excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 text-center mb-12">
            Our Mission
          </h2>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              To deliver unforgettable dining experiences through authentic Italian cuisine prepared with passion, exceptional service that makes every guest feel valued, and unwavering commitment to quality and local sourcing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gray-900 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality</h3>
              <p className="text-gray-600">
                Only the finest ingredients, sourced with care
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gray-900 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Passion</h3>
              <p className="text-gray-600">
                Every dish prepared with dedication and love
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gray-900 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Community</h3>
              <p className="text-gray-600">
                Building lasting relationships with our guests
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Founders */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 text-center mb-12">
          Meet Our Founders
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {founders.map((founder, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-gray-300 to-gray-400 overflow-hidden">
                {founder.image ? (
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    Founder Photo
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{founder.name}</h3>
                <p className="text-gray-600 font-medium mb-3">{founder.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{founder.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutUs;

