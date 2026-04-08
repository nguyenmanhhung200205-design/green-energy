import { Sun, Phone, Mail, MapPin, Facebook, Youtube, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#about' },
    { label: 'Certifications', href: '#' },
    { label: 'News & Blog', href: '#' },
    { label: 'Careers', href: '#' },
  ],
  Products: [
    { label: 'Solar Panels', href: '#products' },
    { label: 'Inverters', href: '#products' },
    { label: 'Battery Storage', href: '#products' },
    { label: 'Accessories', href: '#products' },
    { label: 'Solar Water Heaters', href: '#products' },
  ],
  Solutions: [
    { label: 'Grid-Tied System', href: '#solutions' },
    { label: 'Hybrid System', href: '#solutions' },
    { label: 'Off-Grid System', href: '#solutions' },
    { label: 'Commercial Projects', href: '#projects' },
    { label: 'Industrial Projects', href: '#projects' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-green-950 text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center group-hover:bg-green-500 transition-colors">
                <Sun size={22} className="text-white" />
              </div>
              <div>
                <div className="font-black text-white text-lg leading-tight">GREEN ENERGY</div>
                <div className="text-xs text-green-400 font-medium tracking-widest uppercase">Solar Solutions</div>
              </div>
            </a>
            <p className="text-green-300 text-sm leading-relaxed mb-6 max-w-xs">
              Comprehensive renewable energy solutions — from design and installation to maintenance. Building a greener, more sustainable future.
            </p>
            <div className="space-y-3">
              <a href="tel:+84337796330" className="flex items-center gap-3 text-sm text-green-300 hover:text-white transition-colors">
                <Phone size={14} className="text-green-500 flex-shrink-0" />
                033 779 6330
              </a>
              <a href="mailto:info@greenenergy.com" className="flex items-center gap-3 text-sm text-green-300 hover:text-white transition-colors">
                <Mail size={14} className="text-green-500 flex-shrink-0" />
                info@greenenergy.com
              </a>
              <div className="flex items-start gap-3 text-sm text-green-300">
                <MapPin size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                Provincial Road 44A, Hai Tan Hamlet, Phuoc Hai Commune, Ho Chi Minh City
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <a href="#" className="w-9 h-9 bg-green-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-green-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-black text-sm uppercase tracking-wider text-white mb-5">{section}</h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-sm text-green-400 hover:text-white transition-colors flex items-center gap-1 group"
                    >
                      {label}
                      <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-green-800 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-green-500 text-sm">
            &copy; {new Date().getFullYear()} Green Energy Solar Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-green-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
