import { ArrowRight, CheckCircle2, TrendingDown, Zap, Leaf } from 'lucide-react';

const stats = [
  { value: '500+', label: 'Projects Completed' },
  { value: '10+', label: 'Years Experience' },
  { value: '98%', label: 'Customer Satisfaction' },
  { value: '50MW+', label: 'Capacity Installed' },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/9875441/pexels-photo-9875441.jpeg"
          alt="Solar panels on rooftop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-900/75 to-green-800/40" />
      </div>

      <div className="relative flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/30 text-green-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
              <Leaf size={13} />
              Trusted Solar Energy Partner
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6">
              Power Your Future
              <span className="block text-green-400 mt-1">With Solar Energy</span>
            </h1>

            <p className="text-green-100 text-lg leading-relaxed mb-8 max-w-xl">
              Comprehensive renewable energy solutions — from design and installation to maintenance. We deliver high-performance solar systems for homes, businesses, and large-scale projects.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-green-500/30 hover:-translate-y-0.5"
              >
                Get Free Consultation
                <ArrowRight size={18} />
              </a>
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white/60 text-white font-bold px-8 py-4 rounded-xl transition-all backdrop-blur-sm hover:bg-white/10"
              >
                Explore Solutions
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {['Free site survey & assessment', 'International standard installation', '25-year warranty on panels'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-green-200 text-sm">
                  <CheckCircle2 size={15} className="text-green-400 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-8 right-6 hidden xl:flex flex-col gap-3">
            {[
              { icon: TrendingDown, label: 'Reduce electricity bill', value: 'Up to 90%' },
              { icon: Zap, label: 'Payback period', value: '3–5 years' },
              { icon: Leaf, label: 'CO₂ reduction', value: '30+ tons/year' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 text-white">
                <div className="w-9 h-9 bg-green-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-green-300" />
                </div>
                <div>
                  <div className="text-xs text-green-200">{label}</div>
                  <div className="font-bold text-sm">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative bg-green-900/80 backdrop-blur-md border-t border-green-700/30">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-green-700/40">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center px-4">
                <div className="text-3xl font-black text-green-400">{value}</div>
                <div className="text-sm text-green-200 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
