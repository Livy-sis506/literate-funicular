import ribeyeSteak from '../assets/gallery-ribeye-steak.webp';
import bruschettaImg from '../assets/Bruschetta.webp';
import caesarSaladImg from '../assets/Caesar Salad.webp';
import grilledSalmonImg from '../assets/Grilled Salmon.webp';
import ribeyeSteakImg from '../assets/Ribeye Steak.webp';
import vegetableRisottoImg from '../assets/Vegetable Risotto.webp';
import tiramisuImg from '../assets/Tiramisu.webp';
import cheesecakeImg from '../assets/Cheesecake.webp';
import redWineImg from '../assets/Red Wine (Glass).webp';
import whiteWineImg from '../assets/White Wine (Glass).webp';
import craftBeerImg from '../assets/Craft Beer.webp';
import espressoImg from '../assets/Espresso.webp';

function Menu() {
  // Menu categories as specified in SRS
  const menuCategories = [
    {
      name: 'Starters',
      items: [
        { name: 'Bruschetta', description: 'Grilled bread with tomatoes, garlic, and basil', price: '8.50', image: bruschettaImg },
        { name: 'Caesar Salad', description: 'Crisp romaine lettuce with classic Caesar dressing', price: '9.00', image: caesarSaladImg },
      ]
    },
    {
      name: 'Main Courses',
      items: [
        { name: 'Grilled Salmon', description: 'Fresh Atlantic salmon with seasonal vegetables', price: '22.00', image: grilledSalmonImg },
        { name: 'Ribeye Steak', description: 'Premium aged ribeye, grilled to perfection', price: '28.00', image: ribeyeSteakImg },
        { name: 'Vegetable Risotto', description: 'Creamy arborio rice with seasonal vegetables', price: '18.00', image: vegetableRisottoImg },
      ]
    },
    {
      name: 'Desserts',
      items: [
        { name: 'Tiramisu', description: 'Classic Italian dessert with espresso and mascarpone', price: '7.50', image: tiramisuImg },
        { name: 'Cheesecake', description: 'Rich and creamy New York style cheesecake', price: '7.00', image: cheesecakeImg },
      ]
    },
    {
      name: 'Beverages',
      items: [
        { name: 'Red Wine (Glass)', description: 'Selection of fine red wines', price: '10.00', image: redWineImg },
        { name: 'White Wine (Glass)', description: 'Selection of fine white wines', price: '9.00', image: whiteWineImg },
        { name: 'Craft Beer', description: 'Rotating selection of craft beers', price: '6.00', image: craftBeerImg },
        { name: 'Espresso', description: 'Double shot of Italian espresso', price: '3.00', image: espressoImg },
      ]
    }
  ];

  return (
    <div className="bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Menu</h1>
          <p className="text-xl text-gray-300">Authentic Italian cuisine crafted with passion</p>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-16">
          {menuCategories.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              {/* Category Header */}
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">
                  {category.name}
                </h2>
                <div className="w-24 h-1 bg-gray-900 mx-auto"></div>
              </div>

              {/* Menu Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-6"
                  >
                    {/* Menu item image */}
                    {item.image && (
                      <div className="aspect-[4/3] rounded-lg mb-4 overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
                      <span className="text-lg font-medium text-gray-900">${item.price}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/3] bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg shadow-lg overflow-hidden">
              <img 
                src={ribeyeSteak} 
                alt="Chef's Signature Ribeye Steak" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                Chef's Special
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                {/* TODO: Add chef's special description */}
                Our menu changes seasonally to highlight the freshest ingredients. Ask your server about today's chef specials and wine pairings.
              </p>
              <a
                href="#/reservations"
                className="inline-block bg-gray-900 text-white px-8 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors duration-200"
              >
                Make a Reservation
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Menu;

