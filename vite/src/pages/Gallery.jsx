import { useState, useEffect } from 'react';
import cafeInterior from '../assets/gallery-cafe-interior.webp';
import ribeyeSteak from '../assets/gallery-ribeye-steak.webp';
import specialEvent from '../assets/gallery-special-event.webp';
import award2 from '../assets/Award 2.webp';
import restaurantFrontEntrance from '../assets/Restaurant front entrance.webp';
import carbonara from '../assets/Carbonara.webp';
import spaghettiAndBeef from '../assets/Spaghetti and beef.webp';
import theChef2 from '../assets/The chef 2.webp';
import theChef1 from '../assets/The chef 1.webp';
import avatar1 from '../assets/Avatr 1.webp';

function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  // Gallery items with actual images (no duplicates)
  const galleryImages = [
    { id: 1, category: 'food', alt: 'Premium Ribeye Steak', src: ribeyeSteak },
    { id: 2, category: 'interior', alt: 'Dining room ambiance', src: cafeInterior },
    { id: 3, category: 'event', alt: 'Special Event Dining', src: specialEvent },
    { id: 4, category: 'award', alt: 'Award Recognition', src: award2 },
    { id: 5, category: 'interior', alt: 'Restaurant Front Entrance', src: restaurantFrontEntrance },
    { id: 6, category: 'food', alt: 'Carbonara', src: carbonara },
    { id: 7, category: 'food', alt: 'Spaghetti and Beef', src: spaghettiAndBeef },
    { id: 8, category: 'chef', alt: 'The Chef 2', src: theChef2 },
    { id: 9, category: 'chef', alt: 'The Chef 1', src: theChef1 },
  ];

  const testimonials = [
    {
      name: 'Gourmet Review',
      rating: 5,
      text: 'Exceptional ambiance and unforgettable flavors.',
      source: 'Professional Review',
      image: avatar1
    },
    {
      name: 'The Daily Bite',
      rating: 5,
      text: 'A must-visit restaurant for food enthusiasts.',
      source: 'Professional Review',
      image: avatar1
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

  const goToNextImage = () => {
    if (!selectedImage) return;
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setSelectedImage(galleryImages[nextIndex]);
  };

  const goToPreviousImage = () => {
    if (!selectedImage) return;
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    const previousIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setSelectedImage(galleryImages[previousIndex]);
  };

  // Keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        goToNextImage();
      } else if (e.key === 'ArrowLeft') {
        goToPreviousImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, selectedImage]);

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
              className={`${index % 5 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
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
            <div className="bg-gradient-to-br from-gray-50 to-white p-6 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-50 to-amber-50 text-yellow-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                    <path d="M12 4.5L9.5 9.5L4 10.24L8 14.13L7.05 19.64L12 17L16.95 19.64L16 14.13L20 10.24L14.5 9.5L12 4.5Z" fill="currentColor" fillOpacity="0.2" />
                  </svg>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-semibold text-gray-900">Culinary Excellence Award</h3>
                  <p className="text-gray-600 mt-1">Recognized for outstanding culinary achievement</p>
                </div>
                <div className="text-2xl font-bold text-gray-900">2022</div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-white p-6 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-50 to-amber-50 text-yellow-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 3H17C17 1.9 16.1 1 15 1H9C7.9 1 7 1.9 7 3H4C3.4 3 3 3.4 3 4V6C3 8.2 4.8 10 7 10.1V11C7 13.2 8.8 15 11 15V19H9C7.3 19 6 20.3 6 22H18C18 20.3 16.7 19 15 19H13V15C15.2 15 17 13.2 17 11V10.1C19.2 10 21 8.2 21 6V4C21 3.4 20.6 3 20 3ZM7 8C5.9 8 5 7.1 5 6V5H7V8ZM19 6C19 7.1 18.1 8 17 8V5H19V6Z" />
                  </svg>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-semibold text-gray-900">Restaurant of the Year</h3>
                  <p className="text-gray-600 mt-1">Premier dining destination award</p>
                </div>
                <div className="text-2xl font-bold text-gray-900">2023</div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-white p-6 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-50 to-amber-50 text-yellow-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C10.9 2 9.9 2.3 9 2.8C8.1 2.3 7.1 2 6 2C3.8 2 2 3.8 2 6V7C2 8.7 2.8 10.2 4.1 11.1C4.1 11.1 4.1 11.1 4.1 11.1C4 11.4 4 11.7 4 12V16C4 17.1 4.9 18 6 18H18C19.1 18 20 17.1 20 16V12C20 11.7 20 11.4 19.9 11.1C21.2 10.2 22 8.7 22 7V6C22 3.8 20.2 2 18 2C16.9 2 15.9 2.3 15 2.8C14.1 2.3 13.1 2 12 2ZM6 4C7.1 4 8 4.9 8 6V9C7.2 9 6.5 8.7 6 8.2C5.5 8.7 4.8 9 4 9V6C4 4.9 4.9 4 6 4ZM12 4C13.7 4 15 5.3 15 7V9H9V7C9 5.3 10.3 4 12 4ZM18 4C19.1 4 20 4.9 20 6V9C19.2 9 18.5 8.7 18 8.2C17.5 8.7 16.8 9 16 9V6C16 4.9 16.9 4 18 4ZM6 11H18C18.6 11 19 11.4 19 12V16H5V12C5 11.4 5.4 11 6 11Z" />
                    <path d="M7 19H17V20C17 21.1 16.1 22 15 22H9C7.9 22 7 21.1 7 20V19Z" fill="currentColor" opacity="0.7" />
                  </svg>
                </div>
                <div className="flex-grow">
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
              {/* Avatar Image */}
              {testimonial.image && (
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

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
          {/* Close button */}
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Previous button */}
          <button
            className="absolute left-4 text-white hover:text-gray-300 transition-colors z-10 p-2 hover:bg-white hover:bg-opacity-10 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              goToPreviousImage();
            }}
            aria-label="Previous image"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Next button */}
          <button
            className="absolute right-4 text-white hover:text-gray-300 transition-colors z-10 p-2 hover:bg-white hover:bg-opacity-10 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              goToNextImage();
            }}
            aria-label="Next image"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="max-w-4xl w-full flex flex-col items-center max-h-[90vh]">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-auto max-h-[calc(90vh-3rem)] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="text-white text-center mt-4 flex-shrink-0">
              <div className="text-xl font-semibold">{selectedImage.alt}</div>
              <div className="text-sm text-gray-400 mt-2">
                Use arrow keys to navigate • Press Esc to close
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;

