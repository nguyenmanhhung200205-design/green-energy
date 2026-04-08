import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, Sun, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  {
    label: 'Products',
    href: '#products',
    children: [
      'Solar Panels',
      'Inverters',
      'Battery Storage',
      'Accessories',
      'Solar Water Heaters',
      'Solar Lights',
    ],
  },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="bg-green-800 text-white text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-10">
          <div className="flex items-center gap-6">
            <a href="tel:+84337796330" className="flex items-center gap-1.5 hover:text-green-300 transition-colors">
              <Phone size={13} />
              <span>033 779 6330</span>
            </a>
            <a href="mailto:info@csgreenenergy.vn" className="flex items-center gap-1.5 hover:text-green-300 transition-colors">
              <Mail size={13} />
              <span>info@greenenergy.com</span>
            </a>
          </div>
          <div className="flex items-center gap-3 text-xs text-green-200">
            <span>Mon – Sat: 8:00 AM – 6:00 PM</span>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center group-hover:bg-green-700 transition-colors">
                <Sun size={22} className="text-white" />
              </div>
              <div>
                <div className="font-black text-green-800 text-lg leading-tight tracking-tight">GREEN ENERGY</div>
                <div className="text-xs text-green-600 font-medium tracking-widest uppercase">Solar Solutions</div>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <a
                      href={link.href}
                      className="flex items-center gap-1 px-4 py-2 text-sm font-semibold text-gray-700 hover:text-green-600 transition-colors rounded-lg hover:bg-green-50"
                    >
                      {link.label} <ChevronDown size={14} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                    </a>
                    {dropdownOpen && (
                      <div className="absolute top-full left-0 w-56 bg-white shadow-xl border border-gray-100 rounded-xl overflow-hidden py-2 mt-1">
                        {link.children.map((child) => (
                          <a
                            key={child}
                            href="#products"
                            className="block px-4 py-2.5 text-sm text-gray-600 hover:text-green-600 hover:bg-green-50 transition-colors"
                          >
                            {child}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-green-600 transition-colors rounded-lg hover:bg-green-50"
                  >
                    {link.label}
                  </a>
                )
              )}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+84337796330"
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all hover:shadow-lg hover:shadow-green-200"
              >
                <Phone size={15} />
                Get a Free Quote
              </a>
            </div>

            <button
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="py-3 px-3 text-sm font-semibold text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+84337796330"
                className="mt-3 flex items-center justify-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-3 rounded-lg"
              >
                <Phone size={15} />
                Get a Free Quote
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
