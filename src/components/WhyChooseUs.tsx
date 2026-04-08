import { ShieldCheck, Clock, BadgeDollarSign, Headphones, Hammer, BarChart3 } from 'lucide-react';

const reasons = [
  {
    icon: Clock,
    title: 'Years of Experience',
    desc: 'Over a decade of hands-on expertise in solar energy systems across residential, commercial, and industrial sectors.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: ShieldCheck,
    title: 'Genuine Products',
    desc: 'We supply only certified, authentic equipment from globally recognized brands with full warranty coverage.',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: BadgeDollarSign,
    title: 'Competitive Pricing',
    desc: 'Transparent, fair pricing with zero hidden fees. We maximize value for your investment at every project scale.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    desc: 'Our dedicated support team is available around the clock for troubleshooting, queries, and urgent assistance.',
    color: 'bg-rose-50 text-rose-600',
  },
  {
    icon: Hammer,
    title: 'Expert Installation',
    desc: 'Skilled engineers follow international standards for safe, efficient, and aesthetically clean solar installations.',
    color: 'bg-teal-50 text-teal-600',
  },
  {
    icon: BarChart3,
    title: 'Performance Monitoring',
    desc: 'Real-time system monitoring and data analytics to ensure your solar investment continues to deliver peak output.',
    color: 'bg-orange-50 text-orange-600',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-50 rounded-full translate-x-1/2 -translate-y-1/2 opacity-60" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-green-50 rounded-full -translate-x-1/2 translate-y-1/2 opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
            Why Choose Us
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            The Green Energy Advantage
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We combine technical expertise, premium products, and outstanding customer service to deliver solar solutions you can rely on for decades.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="p-7 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-xl hover:shadow-green-50 transition-all duration-300 group cursor-default"
            >
              <div className={`w-13 h-13 ${color} rounded-2xl flex items-center justify-center mb-5 w-14 h-14 group-hover:scale-110 transition-transform`}>
                <Icon size={26} />
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-2 group-hover:text-green-700 transition-colors">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-3xl overflow-hidden relative">
          <img
            src="https://images.pexels.com/photos/9875441/pexels-photo-9875441.jpeg"
            alt="Solar installation team"
            className="w-full h-72 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 to-green-700/70 flex items-center">
            <div className="px-10 md:px-16 max-w-3xl">
              <h3 className="text-2xl md:text-3xl font-black text-white mb-3">
                Ready to go solar? Get your free consultation today.
              </h3>
              <p className="text-green-100 mb-6 text-sm">
                Our experts will assess your property and provide a customized solar solution that maximizes savings and sustainability.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-white text-green-700 hover:bg-green-50 font-bold px-8 py-3.5 rounded-xl transition-all"
              >
                Contact Us Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
