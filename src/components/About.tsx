import { Award, Users, Building2, Wrench } from 'lucide-react';

const highlights = [
  { icon: Award, value: '10+', label: 'Years of Excellence' },
  { icon: Users, value: '2,000+', label: 'Happy Customers' },
  { icon: Building2, value: '500+', label: 'Projects Delivered' },
  { icon: Wrench, value: '24/7', label: 'After-Sale Support' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
              About Us
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-6">
              Leading the Way in
              <span className="text-green-600 block">Renewable Energy Solutions</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              We are a specialized company providing comprehensive renewable energy solutions, with a focus on design, construction, and installation of solar power systems for households, businesses, factories, and large-scale projects.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              With a team of experienced engineers, advanced technology, and internationally-standard construction processes, we are committed to delivering optimal solutions tailored to real needs — ensuring high performance, cost savings, and outstanding quality using certified panels, inverters, and accessories.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                'Free site survey and assessment',
                'International standard installation',
                'Certified panels and equipment',
                'Comprehensive after-sale service',
                '25-year warranty on solar panels',
                'Ongoing monitoring & maintenance',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                  </div>
                  {item}
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-7 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-green-200"
            >
              Learn More About Us
            </a>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-52 shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg"
                    alt="Solar installation"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-36 shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg"
                    alt="Solar panels close up"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-2xl overflow-hidden h-36 shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/9875464/pexels-photo-9875464.jpeg"
                    alt="Solar technician"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-52 shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg"
                    alt="Solar farm"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-green-600 text-white rounded-2xl p-5 shadow-xl hidden md:block">
              <div className="text-3xl font-black">10+</div>
              <div className="text-sm text-green-100">Years of Experience</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-16 border-t border-gray-100">
          {highlights.map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center group">
              <div className="w-14 h-14 bg-green-50 group-hover:bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3 transition-colors">
                <Icon size={26} className="text-green-600" />
              </div>
              <div className="text-3xl font-black text-green-700 mb-1">{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
