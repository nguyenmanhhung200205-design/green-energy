import { Award } from 'lucide-react';

const brands = [
  { name: 'JA Solar', category: 'Solar Panels', initials: 'JA' },
  { name: 'LONGi Solar', category: 'Solar Panels', initials: 'LO' },
  { name: 'Jinko Solar', category: 'Solar Panels', initials: 'JK' },
  { name: 'AE Solar', category: 'Solar Panels', initials: 'AE' },
  { name: 'Sungrow', category: 'Inverters', initials: 'SG' },
  { name: 'Huawei', category: 'Inverters', initials: 'HW' },
  { name: 'Growatt', category: 'Inverters', initials: 'GW' },
  { name: 'Deye', category: 'Inverters', initials: 'DY' },
  { name: 'BYD', category: 'Battery', initials: 'BY' },
  { name: 'GoodWe', category: 'Inverters', initials: 'GD' },
  { name: 'Dyness', category: 'Battery', initials: 'DN' },
  { name: 'Eastron', category: 'Meters', initials: 'ES' },
];

const certBgColors = [
  'bg-blue-100 text-blue-700',
  'bg-green-100 text-green-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
  'bg-teal-100 text-teal-700',
  'bg-orange-100 text-orange-700',
];

export default function Certificates() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
            Certifications & Partners
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Authorized Distributor of
            <span className="text-green-600 block mt-1">World-Leading Brands</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We are an authorized partner of top global solar manufacturers, ensuring every product we supply is certified, genuine, and fully warranted.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
          {brands.map(({ name, category, initials }, i) => (
            <div
              key={name}
              className="bg-white border border-gray-100 hover:border-green-200 hover:shadow-lg hover:shadow-green-50 rounded-2xl p-6 flex flex-col items-center gap-3 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 ${certBgColors[i % certBgColors.length]} rounded-2xl flex items-center justify-center font-black text-lg group-hover:scale-110 transition-transform`}>
                {initials}
              </div>
              <div className="text-center">
                <div className="font-bold text-gray-900 text-sm">{name}</div>
                <div className="text-xs text-gray-400 mt-0.5">{category}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: Award, title: 'ISO 9001:2015 Certified', desc: 'Quality management system certification ensuring consistent service excellence.' },
              { icon: Award, title: 'IEC 62446 Compliant', desc: 'International standard for photovoltaic system documentation and testing.' },
              { icon: Award, title: 'Ministry of Industry Licensed', desc: 'Officially licensed electrical contractor recognized by Vietnamese authorities.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center">
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-4">
                  <Icon size={26} className="text-green-600" />
                </div>
                <h4 className="font-black text-gray-900 mb-2">{title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
