import { ArrowRight, Plug, BatteryCharging, Sun } from 'lucide-react';

const solutions = [
  {
    icon: Plug,
    title: 'Grid-Tied Solar System',
    subtitle: 'On-Grid Solution',
    desc: 'Connect directly to the utility grid to offset your electricity consumption and export surplus power. Ideal for areas with reliable grid supply and net metering programs.',
    features: ['Lower upfront cost', 'Net metering credits', 'No battery required', 'Best for urban homes & businesses'],
    image: 'https://images.pexels.com/photos/159397/solar-panel-array-power-sun-electricity-159397.jpeg',
    color: 'from-blue-600 to-blue-800',
  },
  {
    icon: BatteryCharging,
    title: 'Hybrid Solar System',
    subtitle: 'Best of Both Worlds',
    desc: 'Combines grid-tied and off-grid functionality. Store excess energy in batteries for use during outages or at night, while maintaining grid connection for backup.',
    features: ['Energy independence', 'Grid backup available', 'Battery storage included', 'Perfect for blackout-prone areas'],
    image: 'https://images.pexels.com/photos/9875464/pexels-photo-9875464.jpeg',
    color: 'from-green-600 to-green-800',
    featured: true,
  },
  {
    icon: Sun,
    title: 'Off-Grid Solar System',
    subtitle: 'Complete Independence',
    desc: 'Fully independent from the utility grid — designed for remote locations, farms, or customers who want complete energy autonomy with reliable battery storage.',
    features: ['100% energy independent', 'No grid required', 'Large battery bank', 'Ideal for remote areas'],
    image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg',
    color: 'from-amber-600 to-amber-800',
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
            Our Solutions
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Building a Greener, More Sustainable Future
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We offer three core solar system configurations to match any energy requirement, location, and budget.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {solutions.map(({ icon: Icon, title, subtitle, desc, features, image, color, featured }) => (
            <div
              key={title}
              className={`relative rounded-3xl overflow-hidden ${featured ? 'ring-2 ring-green-500 shadow-2xl shadow-green-100' : 'shadow-lg'} group`}
            >
              {featured && (
                <div className="absolute top-4 right-4 z-10 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <div className="h-52 relative overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-b ${color} opacity-70`} />
                <div className="absolute bottom-5 left-5 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <span className="text-xs font-semibold opacity-80">{subtitle}</span>
                  </div>
                  <h3 className="text-xl font-black">{title}</h3>
                </div>
              </div>

              <div className="bg-white p-6">
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{desc}</p>
                <ul className="space-y-2 mb-6">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`flex items-center justify-center gap-2 font-bold text-sm py-3 rounded-xl transition-all ${
                    featured
                      ? 'bg-green-600 hover:bg-green-700 text-white hover:shadow-lg hover:shadow-green-200'
                      : 'border-2 border-gray-200 text-gray-700 hover:border-green-600 hover:text-green-600'
                  }`}
                >
                  Learn More <ArrowRight size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
