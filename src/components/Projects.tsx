import { MapPin, Zap, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Industrial Factory — 500kWp',
    location: 'Ho Chi Minh City',
    capacity: '500 kWp',
    type: 'Grid-Tied',
    image: 'https://images.pexels.com/photos/9875441/pexels-photo-9875441.jpeg',
    size: 'large',
  },
  {
    title: 'Commercial Complex — 120kWp',
    location: 'Binh Duong',
    capacity: '120 kWp',
    type: 'Hybrid',
    image: 'https://images.pexels.com/photos/159397/solar-panel-array-power-sun-electricity-159397.jpeg',
    size: 'small',
  },
  {
    title: 'Residential Villa — 15kWp',
    location: 'District 9, HCM',
    capacity: '15 kWp',
    type: 'Hybrid',
    image: 'https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg',
    size: 'small',
  },
  {
    title: 'Agricultural Farm — 200kWp',
    location: 'Long An Province',
    capacity: '200 kWp',
    type: 'Off-Grid',
    image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg',
    size: 'large',
  },
  {
    title: 'School Campus — 50kWp',
    location: 'Dong Nai',
    capacity: '50 kWp',
    type: 'Grid-Tied',
    image: 'https://images.pexels.com/photos/9875464/pexels-photo-9875464.jpeg',
    size: 'small',
  },
  {
    title: 'Hospital — 80kWp',
    location: 'Vung Tau',
    capacity: '80 kWp',
    type: 'Hybrid',
    image: 'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg',
    size: 'small',
  },
];

const typeColor: Record<string, string> = {
  'Grid-Tied': 'bg-blue-100 text-blue-700',
  'Hybrid': 'bg-green-100 text-green-700',
  'Off-Grid': 'bg-amber-100 text-amber-700',
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
            Completed Projects
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Real-World Solar Success Stories
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Browse our portfolio of successfully delivered solar energy projects across Vietnam — from rooftop installations to large-scale solar farms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ${
                project.size === 'large' ? 'md:col-span-1 row-span-1' : ''
              }`}
            >
              <div className={`relative overflow-hidden ${project.size === 'large' ? 'h-72' : 'h-56'}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-900/20 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${typeColor[project.type]}`}>
                    {project.type}
                  </span>
                </div>

                <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={16} className="text-white" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-bold text-sm mb-2 leading-tight">{project.title}</h3>
                  <div className="flex items-center justify-between text-xs text-gray-300">
                    <div className="flex items-center gap-1">
                      <MapPin size={11} />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Zap size={11} />
                      {project.capacity}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-green-200"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
