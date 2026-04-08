import { useState } from 'react';
import { Phone, Mail, MapPin, Send, Clock, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', systemType: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
            Contact Us
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Get Your Free Consultation
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Fill in your details and our solar experts will reach out within 24 hours with a customized quote and site assessment plan.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-xl font-black text-gray-900 mb-5">Get in Touch</h3>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: 'Hotline', value: '033 779 6330', href: 'tel:+84337796330' },
                  { icon: Mail, label: 'Email', value: 'info@greenenergy.com', href: 'mailto:info@greenenergy.com' },
                  { icon: MapPin, label: 'Address', value: 'Provincial Road 44A, Hai Tan Hamlet, Phuoc Hai Commune, Ho Chi Minh City', href: '#' },
                  { icon: Clock, label: 'Working Hours', value: 'Monday – Saturday: 8:00 AM – 6:00 PM', href: '#' },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-start gap-4 p-4 rounded-2xl border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-all group"
                  >
                    <div className="w-10 h-10 bg-green-100 group-hover:bg-green-200 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                      <Icon size={18} className="text-green-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-semibold">{label}</div>
                      <div className="text-sm font-semibold text-gray-800 leading-snug mt-0.5">{value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-gray-100 h-48 relative bg-gray-100 flex items-center justify-center">
              <div className="text-center text-gray-400">
                <MapPin size={32} className="mx-auto mb-2 text-green-400" />
                <p className="text-sm font-medium">Ho Chi Minh City, Vietnam</p>
                <p className="text-xs">Provincial Road 44A</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-3xl p-12 text-center flex flex-col items-center justify-center h-full">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-5">
                  <CheckCircle2 size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Thank You!</h3>
                <p className="text-gray-600 max-w-sm">
                  Your inquiry has been received. Our solar consultant will contact you within 24 hours with a free quote.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 block">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 block">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="033 779 6330"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 block">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-sm transition-all"
                  />
                </div>

                <div className="mb-5">
                  <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 block">System Type</label>
                  <select
                    name="systemType"
                    value={form.systemType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-sm transition-all text-gray-700"
                  >
                    <option value="">Select system type...</option>
                    <option>Grid-Tied Solar System</option>
                    <option>Hybrid Solar System</option>
                    <option>Off-Grid Solar System</option>
                    <option>Solar Water Heater</option>
                    <option>Other / Not sure</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 block">Your Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your property, current electricity bill, and any questions you have..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-sm transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-green-200 text-sm"
                >
                  <Send size={16} />
                  Send My Request — It's Free
                </button>
                <p className="text-center text-xs text-gray-400 mt-3">We respond within 24 hours. No spam, ever.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
