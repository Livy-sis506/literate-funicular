import { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import table1Image from '../assets/Table 1.webp';
import table2Image from '../assets/Table 2.webp';

function Reservations() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    numberOfGuests: '2'
  });

  const [submitStatus, setSubmitStatus] = useState(null);
  const [message, setMessage] = useState('');
  const [reservationDetails, setReservationDetails] = useState(null);

  const [phoneError, setPhoneError] = useState('');
  const [dateError, setDateError] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  // Get today's date in YYYY-MM-DD format for min date validation
  const today = new Date().toISOString().split('T')[0];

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

  // Table images for slider
  const tableImages = [
    { image: table1Image, alt: 'Restaurant Table 1' },
    { image: table2Image, alt: 'Restaurant Table 2' },
  ];

  const validatePhone = (phone) => {
    if (phone === '') {
      setPhoneError('');
      return true;
    }

    const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
    if (!phoneRegex.test(phone)) {
      setPhoneError('Please enter phone in format: (415) 555-0123');
      return false;
    }

    setPhoneError('');
    return true;
  };

  const validateDate = (date) => {
    if (date === '') {
      setDateError('');
      return true;
    }

    const selectedDate = new Date(date);
    const todayDate = new Date(today);

    if (selectedDate < todayDate) {
      setDateError('Date may not be in the past.');
      return false;
    }

    setDateError('');
    return true;
  };

  const formatPhone = (input) => {
    const numbers = input.replace(/\D/g, '');
    const limitedNumbers = numbers.slice(0, 10);

    if (limitedNumbers.length === 0) return '';
    if (limitedNumbers.length <= 3) return `(${limitedNumbers}`;
    if (limitedNumbers.length <= 6) return `(${limitedNumbers.slice(0, 3)}) ${limitedNumbers.slice(3)}`;
    return `(${limitedNumbers.slice(0, 3)}) ${limitedNumbers.slice(3, 6)}-${limitedNumbers.slice(6)}`;
  };

  const validateForm = (data, emailValid) => {
    const isValid =
      data.name.trim() !== '' &&
      emailValid &&
      data.date !== '' &&
      data.time !== '' &&
      data.numberOfGuests !== '' &&
      !phoneError &&
      !dateError;

    setIsFormValid(isValid);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedData = { ...formData };
    let updatedEmailValid = isEmailValid;

    if (name === 'name') {
      // Allow only English letters and single spaces between words
      const filteredValue = value
        // Remove any characters that are not English letters or spaces
        .replace(/[^a-zA-Z\s]/g, '')
        // Replace multiple consecutive spaces with single space
        .replace(/\s+/g, ' ')
        // Remove space at the beginning
        .replace(/^\s+/, '')
        // Limit length to 50 characters
        .slice(0, 50);

      updatedData = {
        ...updatedData,
        [name]: filteredValue
      };
      setFormData(updatedData);
    } else if (name === 'email') {
      updatedData = {
        ...updatedData,
        [name]: value
      };
      updatedEmailValid = e.target.validity.valid;
      setIsEmailValid(updatedEmailValid);
      setFormData(updatedData);
    } else if (name === 'phone') {
      const formattedPhone = formatPhone(value);
      updatedData = {
        ...updatedData,
        [name]: formattedPhone
      };
      setFormData(updatedData);
      validatePhone(formattedPhone);
    } else if (name === 'date') {
      updatedData = {
        ...updatedData,
        [name]: value
      };
      setFormData(updatedData);
      validateDate(value);
    } else {
      updatedData = {
        ...updatedData,
        [name]: value
      };
      setFormData(updatedData);
    }

    validateForm(updatedData, updatedEmailValid);
  };




  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('submitting');
    setMessage('');

    try {
      // Combine date and time into ISO 8601 UTC format
      const timeSlotStartsAt = `${formData.date}T${formData.time}:00`;

      const payload = {
        timeSlotStartsAt,
        numberOfGuests: parseInt(formData.numberOfGuests),
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined
      };

      // Get CSRF token from meta tag
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': csrfToken,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus('success');
        setMessage(data.message || 'Reservation confirmed!');
        setReservationDetails({
          reservationId: data.reservationId,
          tableNumber: data.tableNumber
        });
        // Reset form after successful submission
        setFormData({
          name: '',
          email: '',
          phone: '',
          date: '',
          time: '',
          numberOfGuests: '2'
        });
        setIsEmailValid(false);
        setIsFormValid(false);
      } else {
        setSubmitStatus('error');
        setMessage(data.message || 'Failed to create reservation. Please try again.');
      }
    } catch (error) {
      setSubmitStatus('error');
      setMessage('Network error. Please call us directly at (202) 555-4567.');
      console.error('Reservation error:', error);
    }
  };

  return (
    <div className="bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Reservations</h1>
          <p className="text-xl text-gray-300">Reserve your table for an unforgettable dining experience</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Reservation Form */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Book Your Table</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-colors"
                  placeholder="John Doe"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-colors ${phoneError ? 'border-red-500' : 'border-gray-300'
                    }`}
                  placeholder="(415) 555-0123"
                />
                {phoneError && (
                  <p className="mt-1 text-sm text-red-600">{phoneError}</p>
                )}
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    min={today}
                    value={formData.date}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-colors ${dateError ? 'border-red-500' : 'border-gray-300'
                      }`}
                  />
                  {dateError && (
                    <p className="mt-1 text-sm text-red-600">{dateError}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
                    Time *
                  </label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-colors"
                  />
                </div>
              </div>

              {/* Number of Guests */}
              <div>
                <label htmlFor="numberOfGuests" className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Guests *
                </label>
                <select
                  id="numberOfGuests"
                  name="numberOfGuests"
                  required
                  value={formData.numberOfGuests}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                  <option value="9+">9+ Guests (Please call)</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitStatus === 'submitting' || !isFormValid}
                className="w-full bg-gray-900 text-white py-3 px-6 rounded-md font-medium hover:bg-gray-800 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {submitStatus === 'submitting' ? 'Submitting...' : 'Reserve Table'}
              </button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-md">
                  <p className="font-semibold mb-1">{message}</p>
                  {reservationDetails && (
                    <p className="text-sm">
                      Reservation ID: {reservationDetails.reservationId} | Table: {reservationDetails.tableNumber}
                    </p>
                  )}
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md">
                  {message}
                </div>
              )}
            </form>
          </div>

          {/* Info Section */}
          <div className="space-y-8">
            {/* Table Images Slider */}
            <div className="aspect-[4/3] rounded-lg shadow-sm overflow-hidden">
              <Slider {...sliderSettings} className="reservations-slider">
                {tableImages.map((item, index) => (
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

            {/* Important Information */}
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Important Information</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-gray-900 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Reservations are held for 15 minutes
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-gray-900 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Please notify us of cancellations at least 2 hours in advance
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-gray-900 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Smart casual dress code
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-gray-900 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  For parties of 9+, please call us directly
                </li>
              </ul>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-2">Need immediate assistance?</p>
                <p className="text-lg font-semibold text-gray-900">(202) 555-4567</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Reservations;

