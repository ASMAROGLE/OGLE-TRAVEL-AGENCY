/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Plane, 
  Hotel, 
  ShieldCheck, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Twitter, 
  ArrowRight, 
  Star,
  Users,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Logo } from './components/Logo';

const destinations = [
  {
    name: 'Addis Ababa',
    cities: 'Capital of Ethiopia',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=2071&auto=format&fit=crop',
    price: '$199',
    color: '#fbbf24'
  },
  {
    name: 'Turkey',
    cities: 'Istanbul, Antalya',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=2071&auto=format&fit=crop',
    price: '$899',
    color: '#c2410c'
  },
  {
    name: 'Dubai',
    cities: 'UAE Luxury',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop',
    price: '$750',
    color: '#1d4ed8'
  },
  {
    name: 'Kenya Safari',
    cities: 'Maasai Mara',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop',
    price: '$1,200',
    color: '#047857'
  },
  {
    name: 'Ethiopian Tours',
    cities: 'Lalibela, Aksum',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=2071&auto=format&fit=crop',
    price: '$550',
    color: '#b91c1c'
  },
  {
    name: 'Zanzibar',
    cities: 'Beach Paradise',
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=2070&auto=format&fit=crop',
    price: '$950',
    color: '#06b6d4'
  }
];

const blogPosts = [
  {
    title: 'Top 10 Things to Do in Istanbul',
    excerpt: 'From the historic Blue Mosque to the bustling Grand Bazaar, discover the magic of Istanbul.',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=400&fit=crop'
  },
  {
    title: 'Your Ultimate Guide to Planning a Kenya Safari',
    excerpt: 'Everything you need to know about the Big Five, the best times to visit, and what to pack for your adventure.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=400&fit=crop'
  },
  {
    title: 'Visa Application Secrets Revealed',
    excerpt: 'Expert tips on how to prepare your documents and ensure a smooth visa application process every time.',
    image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=400&fit=crop'
  }
];

const testimonials = [
  {
    name: 'Ahmed K.',
    comment: 'Got my visa approved fast. Highly recommend!',
    rating: 5
  },
  {
    name: 'Hana M.',
    comment: 'Best travel agency ever! Everything was handled perfectly.',
    rating: 5
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans bg-bg-light selection:bg-brand-orange selection:text-white">
      {/* --- WHATSAPP FAB --- */}
      <motion.a 
        href="https://wa.me/251980318080" 
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-8 right-8 z-50 bg-[#22c55e] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2 font-semibold hover:bg-green-600 transition-colors"
        id="whatsapp-fab"
      >
        <MessageCircle size={20} />
        <span>Chat on WhatsApp (24/7 Available)</span>
      </motion.a>

      {/* --- NAVBAR --- */}
      <nav 
        className={`fixed top-0 w-full z-40 transition-all border-b ${isScrolled ? 'bg-white py-3 border-border-grid shadow-sm' : 'bg-white py-4 border-transparent'}`}
        id="main-nav"
      >
        <div className="max-w-[1280px] mx-auto px-10 flex justify-between items-center">
          <Logo className="scale-75 origin-left" />
          
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
            <a href="#services" className="hover:text-brand-blue transition-colors">Hotels</a>
            <a href="#destinations" className="hover:text-brand-blue transition-colors">Flights</a>
            <a href="#services" className="hover:text-brand-blue transition-colors">Visas</a>
            <a href="#hero" className="text-brand-blue font-bold">Special Offers</a>
          </div>
        </div>
      </nav>

      {/* --- MAIN GRID LAYOUT --- */}
      <div className="max-w-[1280px] mx-auto pt-20 flex flex-col lg:flex-row border-x border-border-grid bg-white min-h-[calc(100vh-80px)]">
        
        {/* --- LEFT CONTENT (Hero + Services + Destinations) --- */}
        <div className="flex-1 lg:border-r border-border-grid">
          
          {/* Hero Section */}
          <section className="p-10 lg:p-20 bg-gradient-to-br from-brand-blue-soft to-white" id="hero">
            <div className="max-w-2xl">
              <div className="bg-[#dcfce7] text-[#166534] px-3 py-1 rounded-full text-xs font-bold inline-block mb-4">
                ⭐ 1,000+ Happy Travelers
              </div>
              <h1 className="text-5xl lg:text-7xl leading-[1.1] mb-8 text-brand-blue">
                Explore the World <br />
                Without Stress
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                We plan your dream trips — flights, hotels, visas, and tours — all in one place. Handled by top-rated experts in Addis Ababa.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <button className="bg-brand-orange text-white px-8 py-4 rounded font-bold hover:bg-orange-600 transition-all shadow-lg shadow-brand-orange/20" id="cta-hero">
                  Plan My Trip Now
                </button>
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-400">
                  <div className="flex text-yellow-400">★★★★★</div>
                  <span>Top Rated</span>
                </div>
              </div>

              {/* Minified Service Tags */}
              <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="service-tag">
                  <Plane className="text-brand-blue w-4 h-4" />
                  <span className="text-xs font-bold">Flight Booking</span>
                </div>
                <div className="service-tag">
                  <ShieldCheck className="text-brand-blue w-4 h-4" />
                  <span className="text-xs font-bold">Visa Assistance</span>
                </div>
                <div className="service-tag">
                  <Hotel className="text-brand-blue w-4 h-4" />
                  <span className="text-xs font-bold">Luxury Hotels</span>
                </div>
              </div>
            </div>
          </section>

          {/* Destinations Grid (Inlined for Geometric Balance) */}
          <section className="p-10 border-t border-border-grid bg-slate-50" id="destinations">
            <h3 className="text-xl mb-6 text-brand-blue uppercase tracking-tight font-black">Top Destinations</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {destinations.slice(0, 6).map((item, i) => (
                <div key={i} className="bg-white border border-border-grid rounded-xl overflow-hidden shadow-sm group hover:shadow-md transition-all">
                  <div className="h-20 flex items-center justify-center text-white font-black tracking-widest text-lg" style={{ backgroundColor: item.color }}>
                    {item.name.toUpperCase()}
                  </div>
                  <div className="p-4 flex justify-between items-center bg-white">
                    <span className="text-xs font-bold text-slate-700">{item.cities.split(',')[0]} Package</span>
                    <span className="text-brand-orange font-bold text-sm">{item.price}+</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* --- TRAVEL BLOG SECTION --- */}
          <section className="p-10 border-t border-border-grid bg-white" id="blog">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl text-brand-blue uppercase tracking-tight font-black">Travel Blog</h3>
              <span className="text-xs font-bold text-slate-400">Fresh Stories</span>
            </div>
            <div className="grid grid-cols-1 gap-8">
              {blogPosts.map((post, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="flex flex-col md:flex-row gap-6 p-4 rounded-xl border border-transparent hover:border-border-grid hover:bg-slate-50 transition-all group"
                >
                  <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden shrink-0 shadow-sm">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <h4 className="text-lg font-bold text-brand-blue mb-2 leading-tight">{post.title}</h4>
                      <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed mb-4">{post.excerpt}</p>
                    </div>
                    <button className="text-brand-orange text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all w-fit">
                      Read More <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>

        {/* --- RIGHT SIDEBAR (Plan Form) --- */}
        <aside className="w-full lg:w-[340px] p-10 bg-white flex flex-col gap-8" id="contact">
          <div>
            <h2 className="text-2xl mb-2 text-brand-blue">Plan Your Dream Trip</h2>
            <p className="text-sm text-slate-500 leading-relaxed">Fill the form & get a free quote in 30 mins.</p>
          </div>

          <form className="space-y-5">
            <div className="space-y-1">
              <label className="label-geometric">Full Name</label>
              <input type="text" className="input-geometric" placeholder="John Doe" />
            </div>
            <div className="space-y-1">
              <label className="label-geometric">WhatsApp Number</label>
              <input type="tel" className="input-geometric" placeholder="+251 980 318 080" />
            </div>
            <div className="space-y-1">
              <label className="label-geometric">Destination</label>
              <select className="input-geometric">
                <option>Addis Ababa, Ethiopia</option>
                <option>Dubai, UAE</option>
                <option>Istanbul, Turkey</option>
                <option>Nairobi, Kenya</option>
                <option>Europe Packages</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="label-geometric">Travel Date</label>
              <input type="date" className="input-geometric" />
            </div>
            <button className="bg-brand-orange text-white w-full py-4 rounded font-bold hover:bg-orange-600 transition-all shadow-md shadow-brand-orange/10 mt-2">
              Get My Free Quote
            </button>
          </form>

          <div className="mt-auto pt-10 border-t border-border-grid text-slate-500 italic text-sm space-y-4">
            {testimonials.map((t, i) => (
              <p key={i}>
                "{t.comment}" <br />
                <strong className="text-slate-800">— {t.name}</strong>
              </p>
            ))}
          </div>
        </aside>

      </div>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-border-grid py-12">
        <div className="max-w-[1280px] mx-auto px-10">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div className="flex flex-col gap-4">
              <Logo className="scale-50 origin-left" variant="mono" />
              <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
                Your premier travel agency in Addis Ababa. Making world travel accessible, affordable, and stress-free.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-black uppercase text-slate-800 tracking-widest">Connect</h4>
              <div className="flex gap-4 text-slate-400">
                <a href="#" className="hover:text-brand-blue transition-colors"><Instagram size={18} /></a>
                <a href="https://facebook.com/OgleTravelAgency" target="_blank" rel="noopener noreferrer" title="Ogle Travel Agency on Facebook" className="hover:text-brand-blue transition-colors">
                  <Facebook size={18} />
                </a>
                <a href="#" className="hover:text-brand-blue transition-colors"><Twitter size={18} /></a>
              </div>
              <p className="text-xs text-slate-500 font-bold flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                24/7 Support Available
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-black uppercase text-slate-800 tracking-widest">WhatsApp</h4>
              <p className="text-sm font-bold text-brand-blue">+251 980 318 080</p>
              <p className="text-xs text-slate-400">Reach us anytime for quick replies.</p>
            </div>
          </div>
          <div className="pt-8 border-t border-border-grid flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">© 2026 Ogle Travel Agency. Addis Ababa, Ethiopia.</p>
            <div className="flex gap-6 text-[10px] uppercase tracking-widest font-bold text-slate-400">
              <a href="#" className="hover:text-brand-blue transition-colors">Privacy</a>
              <a href="#" className="hover:text-brand-blue transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
