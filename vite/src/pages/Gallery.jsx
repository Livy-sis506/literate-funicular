import { useState } from 'react';
import cafeInterior from '../assets/gallery-cafe-interior.webp';
import ribeyeSteak from '../assets/gallery-ribeye-steak.webp';
import specialEvent from '../assets/gallery-special-event.webp';

function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  // Gallery items with actual images
  const galleryImages = [
    { id: 1, category: 'food', alt: 'Premium Ribeye Steak', src: ribeyeSteak },
    { id: 2, category: 'interior', alt: 'Dining room ambiance', src: cafeInterior },
    { id: 3, category: 'food', alt: 'Signature Ribeye Dish', src: ribeyeSteak },
    { id: 4, category: 'interior', alt: 'Restaurant Interior', src: cafeInterior },
    { id: 5, category: 'event', alt: 'Special Event Dining', src: specialEvent },
    { id: 6, category: 'food', alt: 'Perfectly Grilled Steak', src: ribeyeSteak },
    { id: 7, category: 'event', alt: 'Private Event Setup', src: specialEvent },
    { id: 8, category: 'interior', alt: 'Elegant Dining Space', src: cafeInterior },
  ];

  const testimonials = [
    {
      name: 'Gourmet Review',
      rating: 5,
      text: 'Exceptional ambiance and unforgettable flavors.',
      source: 'Professional Review'
    },
    {
      name: 'The Daily Bite',
      rating: 5,
      text: 'A must-visit restaurant for food enthusiasts.',
      source: 'Professional Review'
    }
  ];

  const openLightbox = (image) => {
    setSelectedImage(image);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
  };

  return (
    <div className="bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Gallery</h1>
          <p className="text-xl text-gray-300">A visual journey through our culinary excellence</p>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8">Our Restaurant</h2>
        
        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`${
                index % 5 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
              } aspect-square bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity shadow-sm hover:shadow-md group relative`}
              onClick={() => openLightbox(image)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Awards Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-gray-900 text-center mb-12">
            Awards & Accolades
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-gradient-to-br from-gray-50 to-white p-6 border-2 border-gray-200 rounded-lg hover:border-gray-400 transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Culinary Excellence Award</h3>
                  <p className="text-gray-600 mt-1">Recognized for outstanding culinary achievement</p>
                </div>
                <div className="text-2xl font-bold text-gray-900">2022</div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-white p-6 border-2 border-gray-200 rounded-lg hover:border-gray-400 transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Restaurant of the Year</h3>
                  <p className="text-gray-600 mt-1">Premier dining destination award</p>
                </div>
                <div className="text-2xl font-bold text-gray-900">2023</div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-white p-6 border-2 border-gray-200 rounded-lg hover:border-gray-400 transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Best Fine Dining Experience</h3>
                  <p className="text-gray-600 mt-1">Foodie Magazine</p>
                </div>
                <div className="text-2xl font-bold text-gray-900">2023</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-serif font-bold text-gray-900 text-center mb-12">
          Customer Reviews
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-8">
              {/* Star Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-600 leading-relaxed mb-4 italic text-lg">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="border-t border-gray-200 pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.source}</p>
              </div>
            </div>
          ))}
        </div>

        {/* More Reviews Link */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">See more reviews on</p>
          <div className="flex justify-center gap-4">
            <span className="text-gray-800 font-medium">Yelp</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-800 font-medium">Google Reviews</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-800 font-medium">TripAdvisor</span>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            onClick={closeLightbox}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="max-w-4xl w-full">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-auto rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="text-white text-center mt-4">
              <div className="text-xl font-semibold">{selectedImage.alt}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;

