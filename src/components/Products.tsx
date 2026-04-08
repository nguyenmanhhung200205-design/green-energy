import { useState } from 'react';
import { PhoneCall } from 'lucide-react';

const categories = [
  'All Products',
  'Solar Panels',
  'Inverters',
  'Battery Storage',
  'Accessories',
  'Water Heaters',
  'Solar Lights',
];

const products = [
  {
    name: 'Monocrystalline Solar Panel 545W',
    brand: 'JA Solar',
    category: 'Solar Panels',
    image: 'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg',
    badge: 'Best Seller',
  },
  {
    name: 'Bifacial Solar Panel 600W',
    brand: 'LONGi Solar',
    category: 'Solar Panels',
    image: 'https://images.pexels.com/photos/159397/solar-panel-array-power-sun-electricity-159397.jpeg',
    badge: 'New',
  },
  {
    name: 'Hybrid Inverter 12KW',
    brand: 'Deye',
    category: 'Inverters',
    image: 'https://images.pexels.com/photos/9875441/pexels-photo-9875441.jpeg',
    badge: null,
  },
  {
    name: 'String Inverter 5KW',
    brand: 'Sungrow',
    category: 'Inverters',
    image: 'https://images.pexels.com/photos/9875464/pexels-photo-9875464.jpeg',
    badge: null,
  },
  {
    name: 'LiFePO4 Battery 10.24kWh',
    brand: 'BYD',
    category: 'Battery Storage',
    image: 'https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg',
    badge: 'Premium',
  },
  {
    name: 'Modbus Energy Meter 3-Phase',
    brand: 'Eastron',
    category: 'Accessories',
    image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg',
    badge: null,
  },
  {
    name: 'Solar Water Heater 300L',
    brand: 'GreenTherm',
    category: 'Water Heaters',
    image: 'https://images.pexels.com/photos/9875453/pexels-photo-9875453.jpeg',
    badge: null,
  },
  {
    name: 'Solar Street Light 150W',
    brand: 'SolarLux',
    category: 'Solar Lights',
    image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg',
    badge: 'New',
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All Products');

  const filtered = activeCategory === 'All Products'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
            Our Products
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Quality Solar Equipment
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We supply certified products from world-leading brands to ensure maximum performance and longevity for every installation.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-green-600 text-white shadow-md shadow-green-200'
                  : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-600 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <div
              key={product.name}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-green-200 hover:shadow-xl hover:shadow-green-50 transition-all duration-300 group"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.badge && (
                  <div className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full ${
                    product.badge === 'New' ? 'bg-blue-500 text-white' :
                    product.badge === 'Premium' ? 'bg-amber-500 text-white' :
                    'bg-green-500 text-white'
                  }`}>
                    {product.badge}
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="text-xs text-green-600 font-semibold mb-1">{product.brand}</div>
                <h3 className="font-bold text-gray-900 text-sm leading-snug mb-4 group-hover:text-green-700 transition-colors">
                  {product.name}
                </h3>
                <button className="w-full flex items-center justify-center gap-2 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-semibold text-sm py-2.5 rounded-xl transition-all">
                  <PhoneCall size={14} />
                  Contact for Price
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-bold px-8 py-3.5 rounded-xl transition-all"
          >
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
}
