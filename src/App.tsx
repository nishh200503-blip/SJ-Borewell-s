import { motion } from "motion/react";
import { Phone, MessageCircle, MapPin, Droplets, Wrench, Shield, CheckCircle2, Navigation, Clock, ArrowUpRight, Instagram } from "lucide-react";

export default function App() {
  const phoneNumber = "6363762357";
  const whatsappLink = "https://wa.me/+916363762357";
  const instagramLink = "https://www.instagram.com/s.j._borewell_point_official?igsh=dThsc2NxcDFuYzI2";

  const SJLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
    <div className={`relative flex items-center justify-center bg-white rounded-md p-1 ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
        {/* Simplified orbital swoosh */}
        <path 
          d="M15,65 Q10,40 40,25 Q70,10 85,35 Q90,50 75,65" 
          fill="none" 
          stroke="#ef4444" 
          strokeWidth="8" 
          strokeLinecap="round" 
        />
        <text 
          x="15" 
          y="70" 
          className="font-black italic" 
          style={{ fontSize: '48px', fill: '#ef4444', fontFamily: 'Archivo Black, sans-serif' }}
        >
          S
        </text>
        <text 
          x="50" 
          y="80" 
          className="font-black italic" 
          style={{ fontSize: '48px', fill: '#1e293b', fontFamily: 'Archivo Black, sans-serif' }}
        >
          J
        </text>
      </svg>
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-accent selection:text-black">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SJLogo className="w-12 h-12" />
            <span id="logo-text" className="font-archivo text-2xl tracking-tighter text-white uppercase italic">SJ <span className="text-accent">Bore</span></span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-[10px] uppercase font-black tracking-[0.2em] text-zinc-400">
            <a href="#services" className="hover:text-accent transition-colors">Services</a>
            <a href="#about" className="hover:text-accent transition-colors">Experience</a>
            <a href="#location" className="hover:text-accent transition-colors">Coverage</a>
          </div>
          <a
            href={`tel:${phoneNumber}`}
            className="bg-accent hover:bg-white text-black px-6 py-2 font-black text-sm uppercase tracking-tighter transition-all flex items-center gap-2 italic"
          >
            <Phone size={16} strokeWidth={3} />
            6363762357
          </a>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-zinc-800">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
             <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0 100 L100 0 V100 Z" fill="#fbbf24"/>
             </svg>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
            <div className="grid lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-8">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="mb-6 inline-block bg-accent text-black px-3 py-1 font-black text-xs uppercase tracking-tighter italic">
                    5 Years of Industrial Excellence
                  </div>
                  <h1 className="font-archivo text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.85] uppercase tracking-tighter mb-8">
                    SJ<br/>
                    <span className="text-accent italic">BORE</span><br/>
                    WELL'S
                  </h1>
                  <p className="text-xl text-zinc-400 mb-10 leading-tight max-w-xl font-medium">
                    Extreme precision drilling for Mangaluru & Kerala. No depth is too deep, no rock is too hard.
                  </p>
                </motion.div>
              </div>
              
              <div className="lg:col-span-4 lg:mb-12">
                <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.3 }}
                   className="space-y-6"
                >
                  <a 
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="group w-full flex items-center justify-between bg-zinc-900 border border-zinc-700 hover:border-accent p-8 transition-all"
                  >
                    <div>
                        <p className="text-accent text-[10px] font-black uppercase tracking-[0.2em] mb-2">Instant Chat</p>
                        <p className="font-archivo text-2xl uppercase tracking-tighter">WhatsApp Us</p>
                    </div>
                    <MessageCircle size={32} className="group-hover:scale-110 transition-transform text-accent" strokeWidth={2.5} />
                  </a>
                  
                  <a 
                    href={instagramLink}
                    target="_blank"
                    rel="noreferrer"
                    className="group w-full flex items-center justify-between bg-zinc-900 border border-zinc-700 hover:border-accent p-8 transition-all"
                  >
                    <div>
                        <p className="text-accent text-[10px] font-black uppercase tracking-[0.2em] mb-2">Social Feed</p>
                        <p className="font-archivo text-2xl uppercase tracking-tighter">Instagram</p>
                    </div>
                    <Instagram size={32} className="group-hover:scale-110 transition-transform text-accent" strokeWidth={2.5} />
                  </a>
                  <div className="flex gap-4">
                     <div className="flex-1 bg-zinc-900 border border-zinc-800 p-6">
                        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-1">State</p>
                        <p className="font-black text-lg italic uppercase">KA / KL</p>
                     </div>
                     <div className="flex-1 bg-zinc-900 border border-zinc-800 p-6">
                        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-1">Experience</p>
                        <p className="font-black text-lg italic uppercase tracking-tighter">5 YRS +</p>
                     </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Tagline */}
        <div className="bg-accent overflow-hidden whitespace-nowrap py-4 border-y-2 border-black">
          <div className="animate-[marquee_20s_linear_infinite] inline-block font-archivo text-black text-2xl uppercase italic tracking-tighter">
             PRECISION DRILLING • 24/7 SUPPORT • MANGALURU • KERALA • BOREWELL CLEANING • PUMP INSTALLATION • GROUNDWATER SURVEY • 
             PRECISION DRILLING • 24/7 SUPPORT • MANGALURU • KERALA • BOREWELL CLEANING • PUMP INSTALLATION • GROUNDWATER SURVEY • 
          </div>
        </div>

        {/* Services Section */}
        <section id="services" className="py-32 bg-zinc-950 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
              <div className="max-w-2xl">
                <span className="text-accent text-xs font-black uppercase tracking-[0.3em] block mb-4">What we do</span>
                <h2 className="font-archivo text-7xl uppercase tracking-tighter leading-none italic">Hardcore<br/><span className="text-outline">Solutions.</span></h2>
              </div>
              <p className="text-zinc-500 max-w-sm text-sm font-bold uppercase leading-relaxed tracking-widest">
                Utilizing high-pressure hydraulic rigs and advanced sensor arrays to guarantee water yield where others fail.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-zinc-800">
              {[
                {
                  title: "Heavy Drilling",
                  tag: "6\" & 4.5\"",
                  description: "Industrial grade drilling for agriculture and high-rise commercial structures.",
                  icon: Navigation
                },
                {
                  title: "Flushing",
                  tag: "High PSI",
                  description: "Professional rejuvenation of old borewells to restore peak flow performance.",
                  icon: Droplets
                },
                {
                  title: "Pumps",
                  tag: "Sales/Repair",
                  description: "Total solutions for submersible pumps from top-tier global manufacturers.",
                  icon: Wrench
                },
                {
                  title: "Surveying",
                  tag: "Scientific",
                  description: "Groundwater mapping and traditional point detection with pinpoint accuracy.",
                  icon: MapPin
                },
                {
                  title: "Maintenance",
                  tag: "Routine",
                  description: "Regular site audits to ensure your water source never runs dry.",
                  icon: CheckCircle2
                },
                {
                  title: "Emergency",
                  tag: "24/7",
                  description: "Deployment ready for urgent pump failures and site emergencies.",
                  icon: Shield
                }
              ].map((service, i) => (
                <div key={i} className="group p-10 border-r border-b border-zinc-800 hover:bg-zinc-900 transition-colors relative h-80 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-6">
                        <service.icon className="text-accent w-10 h-10" strokeWidth={2.5} />
                        <span className="text-[10px] font-black uppercase text-zinc-600 tracking-widest border border-zinc-800 px-2 py-1 italic group-hover:text-accent group-hover:border-accent">{service.tag}</span>
                    </div>
                    <h3 className="font-archivo text-3xl uppercase tracking-tighter mb-4 group-hover:text-accent transition-colors">{service.title}</h3>
                    <p className="text-zinc-500 text-xs font-bold uppercase leading-relaxed tracking-widest group-hover:text-zinc-400 transition-colors italic">{service.description}</p>
                  </div>
                  <ArrowUpRight className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity text-accent" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section id="location" className="py-32 bg-zinc-900 border-b border-zinc-800 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-24 items-start">
              <div>
                <h2 className="font-archivo text-6xl uppercase tracking-tighter mb-12">Service<br/><span className="text-accent">Spectrum</span></h2>
                <div className="space-y-4">
                  {[
                    { place: "MANGALURU", state: "KARNATAKA", code: "KA-19" },
                    { place: "UDUPI DISTRICT", state: "KARNATAKA", code: "KA-20" },
                    { place: "KASARAGOD", state: "KERALA", code: "KL-14" },
                    { place: "KANNUR", state: "KERALA", code: "KL-13" },
                  ].map((loc, i) => (
                    <div key={i} className="flex items-center justify-between p-6 border-b border-zinc-800 group hover:bg-zinc-950 transition-all">
                      <div className="flex items-center gap-6">
                         <span className="text-accent font-archivo text-xl opacity-30 group-hover:opacity-100 italic transition-all">0{i+1}</span>
                         <span className="font-archivo text-2xl uppercase tracking-tighter">{loc.place}</span>
                      </div>
                      <span className="text-[10px] font-black text-zinc-600 tracking-[0.2em]">{loc.code}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-zinc-950 border border-zinc-800 p-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-accent"></div>
                <h3 className="font-archivo text-3xl uppercase tracking-tighter mb-8 italic">Verified Performance</h3>
                <div className="space-y-8">
                    {[
                        { label: "Successful Borewells", value: "500+" },
                        { label: "Years Experience", value: "05" },
                        { label: "Coastal Presence", value: "100%" }
                    ].map((st, i) => (
                        <div key={i}>
                            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em] mb-2">{st.label}</p>
                            <div className="flex items-end gap-2">
                                <span className="font-archivo text-5xl uppercase tracking-tighter">{st.value}</span>
                                <div className="h-2 w-12 bg-accent mb-2"></div>
                            </div>
                        </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-40 bg-accent text-black overflow-hidden relative">
          <div className="absolute top-0 right-0 p-10 select-none pointer-events-none">
             <span className="font-archivo text-[20vw] opacity-10 leading-none tracking-tighter uppercase italic block">DRILL</span>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="max-w-4xl">
                <h2 className="font-archivo text-[clamp(2.5rem,8vw,6rem)] leading-[0.9] uppercase tracking-tighter mb-16 italic">
                  Need a Heavy<br/>Duty <span className="text-white">Estimate?</span>
                </h2>
                <div className="flex flex-col sm:flex-row gap-8">
                  <a 
                    href={whatsappLink}
                    className="flex-1 bg-black text-white p-8 flex items-center justify-between hover:bg-zinc-800 transition-all border-b-8 border-r-8 border-current hover:border-white"
                  >
                    <div>
                        <p className="text-accent text-[10px] font-black uppercase tracking-widest mb-2">Direct Channel</p>
                        <p className="font-archivo text-3xl uppercase tracking-tighter">WhatsApp</p>
                    </div>
                  </a>
                  <a 
                    href={`tel:${phoneNumber}`}
                    className="flex-1 bg-white text-black p-8 flex items-center justify-between hover:bg-zinc-100 transition-all border-b-8 border-r-8 border-current hover:border-black"
                  >
                    <div>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">Voice Call</p>
                        <p className="font-archivo text-3xl uppercase tracking-tighter italic">Call Now</p>
                    </div>
                  </a>
                </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 text-zinc-500 py-32 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-16 mb-24">
            <div className="md:col-span-6">
              <div className="flex items-center gap-3 mb-8">
                <SJLogo className="w-12 h-12" />
                <span className="font-archivo text-2xl text-white tracking-tighter uppercase italic">SJ <span className="text-accent">Borewell's</span></span>
              </div>
              <p className="max-w-sm text-sm font-bold uppercase leading-[1.8] tracking-[0.1em] italic">
                Coastal belt's premier borewell drilling agency specializing in hard-rock and high-depth industrial solutions.
              </p>
            </div>
            
            <div className="md:col-span-3">
              <h4 className="text-white font-archivo text-lg uppercase tracking-tighter mb-8 italic">Contact</h4>
              <ul className="space-y-6 text-[10px] font-black uppercase tracking-[0.2em]">
                <li>
                  <a href={`tel:${phoneNumber}`} className="hover:text-accent transition-colors flex items-center gap-2">
                    <ArrowUpRight size={14} className="text-accent" />
                    +91 {phoneNumber}
                  </a>
                </li>
                <li>
                  <a href={whatsappLink} className="hover:text-accent transition-colors flex items-center gap-2">
                  <ArrowUpRight size={14} className="text-accent" />
                    WhatsApp Support
                  </a>
                </li>
                <li>
                  <a href={instagramLink} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors flex items-center gap-2">
                  <ArrowUpRight size={14} className="text-accent" />
                    Instagram Feed
                  </a>
                </li>
              </ul>
            </div>
            
            <div className="md:col-span-3">
              <h4 className="text-white font-archivo text-lg uppercase tracking-tighter mb-8 italic">Legal</h4>
              <ul className="space-y-6 text-[10px] font-black uppercase tracking-[0.2em]">
                <li><a href="#" className="hover:text-accent">Terms of Service</a></li>
                <li><a href="#" className="hover:text-accent">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em]">
            <p>© 2024 SJ BOREWELL'S INDUSTRIAL. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-12">
               <span className="text-zinc-700">MANGALURU • UDUPI • KASARAGOD • KANNUR</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Marquee Keyframes */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
