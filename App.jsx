import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Search, 
  Zap, 
  Video, 
  Palette, 
  CheckCircle2, 
  ArrowRight, 
  Instagram, 
  Facebook, 
  Mail, 
  Smartphone,
  ChevronRight,
  Menu,
  X,
  MapPin
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('essential');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const packages = {
    essential: {
      title: "Essential Vibe",
      price: "$349",
      description: "Perfect for startups and new creators.",
      features: [
        "Signature Logo Design",
        "Primary Color Palette",
        "Typography System",
        "Digital Business Card",
        "2 Social Media Templates"
      ],
      color: "from-teal-500 to-teal-700"
    },
    growth: {
      title: "Growth Vibe",
      price: "$899",
      description: "The complete rebrand for local leaders.",
      popular: true,
      features: [
        "Full Logo Suite (3 Versions)",
        "5-Page Vibe Style Guide",
        "Sora 2 'Living Logo' Motion",
        "5 Custom Social Templates",
        "Print-Ready Business Card"
      ],
      color: "from-orange-500 to-orange-700"
    },
    empire: {
      title: "Empire Vibe",
      price: "$1,999",
      description: "Dominance in the Minneapolis market.",
      features: [
        "Everything in Growth Vibe",
        "30s Sora 2 Brand Film",
        "15 Social Content Pack",
        "Website Hero Asset",
        "1 Custom Printed Sample"
      ],
      color: "from-slate-700 to-slate-900"
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-teal-500 selection:text-black">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="relative">
              <Flame className="w-8 h-8 text-orange-500 transition-transform group-hover:scale-110" />
              <div className="absolute inset-0 bg-orange-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            </div>
            <span className="text-xl font-bold tracking-tighter italic">KUSTOM VIBEZ <span className="text-teal-500">LLC</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <a href="#vibe-check" className="hover:text-teal-400 transition-colors">VIBE CHECK</a>
            <a href="#services" className="hover:text-teal-400 transition-colors">SERVICES</a>
            <a href="#pricing" className="hover:text-teal-400 transition-colors">PRICING</a>
            <button className="bg-white text-black px-6 py-2 rounded-full hover:bg-teal-500 hover:text-white transition-all transform active:scale-95 font-bold">
              BOOK AUDIT
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-teal-500/10 to-transparent"></div>
        <div className="absolute bottom-0 left-0 -z-10 w-1/2 h-full bg-gradient-to-r from-orange-500/10 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto text-center md:text-left grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold tracking-widest uppercase">
              <Zap className="w-3 h-3" /> Now Serving North Loop & Beyond
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-none">
              YOUR VIBE.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-orange-500">OUR VISION.</span>
            </h1>
            <p className="text-slate-400 text-xl max-w-lg leading-relaxed">
              We bridge the gap between human creativity and 2026 AI technology to build brands that don't just exist—they dominate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-teal-500 text-black px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-teal-400 transition-all hover:translate-x-1 shadow-lg shadow-teal-500/20">
                START YOUR KIT <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border border-slate-800 bg-slate-900/50 backdrop-blur hover:bg-slate-800 px-8 py-4 rounded-xl font-bold transition-all">
                VIEW REBRANDS
              </button>
            </div>
          </div>

          <div className="relative group">
            <div className="aspect-square bg-slate-900 rounded-3xl overflow-hidden border border-white/5 relative shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 via-transparent to-orange-500/20 animate-pulse"></div>
              {/* This represents the Sora 2 background we described */}
              <div className="absolute inset-0 flex items-center justify-center p-12">
                 <div className="text-center space-y-4">
                    <Flame className="w-24 h-24 text-orange-500 mx-auto animate-bounce" />
                    <div className="h-2 w-48 bg-teal-500/20 rounded-full mx-auto overflow-hidden">
                       <div className="h-full bg-teal-500 w-1/2 animate-shimmer"></div>
                    </div>
                    <p className="text-xs text-slate-500 tracking-[0.3em] uppercase">Processing Vibe 2.0</p>
                 </div>
              </div>
            </div>
            {/* Floaties */}
            <div className="absolute -bottom-6 -right-6 bg-white text-black p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-float">
               <CheckCircle2 className="text-teal-600 w-6 h-6" />
               <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Status</p>
                  <p className="text-sm font-bold">Empire Ready</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vibe Check Section */}
      <section id="vibe-check" className="py-24 bg-slate-950 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold tracking-tight">The 5-Point Vibe Check</h2>
          <p className="text-slate-400">Our signature audit to find where your brand is leaking potential.</p>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-12">
            {[
              { icon: Palette, label: "Visuals" },
              { icon: Video, label: "Motion" },
              { icon: Smartphone, label: "Platform" },
              { icon: Zap, label: "Voice" },
              { icon: Search, label: "Technical" }
            ].map((item, i) => (
              <div key={i} className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 hover:border-teal-500/50 transition-colors group">
                <item.icon className="w-8 h-8 mx-auto mb-3 text-slate-500 group-hover:text-teal-400 transition-colors" />
                <p className="text-xs font-bold uppercase tracking-widest">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="pt-12">
             <div className="bg-gradient-to-r from-teal-900/20 to-orange-900/20 p-8 rounded-3xl border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-left">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Claim Your Free Audit</h3>
                  <p className="text-slate-400 text-sm">Limited to 3 local MN partners per week.</p>
                </div>
                <button className="whitespace-nowrap bg-white text-black px-10 py-4 rounded-xl font-bold hover:scale-105 transition-transform active:scale-95">
                  CHECK MY VIBE
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-5xl font-bold tracking-tight italic">PICK YOUR <span className="text-teal-500 italic uppercase">KIT</span></h2>
          <p className="text-slate-500 max-w-xl mx-auto uppercase text-xs tracking-[0.4em]">Transparent Pricing • High End Results</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(packages).map(([key, pkg]) => (
            <div 
              key={key} 
              className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-500 ${
                pkg.popular 
                ? 'bg-slate-900 border-orange-500/50 scale-105 shadow-2xl shadow-orange-500/10' 
                : 'bg-black border-slate-800 hover:border-slate-700'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2 italic uppercase">{pkg.title}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black">{pkg.price}</span>
                  <span className="text-slate-500 text-sm uppercase">/ Kit</span>
                </div>
                <p className="text-slate-400 mt-4 text-sm leading-relaxed">{pkg.description}</p>
              </div>

              <div className="space-y-4 flex-grow">
                {pkg.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>

              <button className={`mt-10 w-full py-4 rounded-xl font-bold transition-all transform active:scale-95 ${
                pkg.popular 
                ? 'bg-orange-500 text-black hover:bg-orange-400' 
                : 'bg-white text-black hover:bg-teal-500 hover:text-white'
              }`}>
                SELECT {key.toUpperCase()}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Flame className="w-6 h-6 text-orange-500" />
              <span className="font-bold tracking-tighter">KUSTOM VIBEZ LLC</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed italic">
              Empowering Minnesota entrepreneurs with the technology of tomorrow and the creativity of today.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-teal-500 transition-colors cursor-pointer group">
                <Instagram className="w-5 h-5 group-hover:text-white" />
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-teal-500 transition-colors cursor-pointer group">
                <Facebook className="w-5 h-5 group-hover:text-white" />
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-teal-500 transition-colors cursor-pointer group">
                <Mail className="w-5 h-5 group-hover:text-white" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-teal-500">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <Mail className="w-4 h-4" /> kustomvibezllc@gmail.com
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <MapPin className="w-4 h-4" /> North Loop, Minneapolis, MN
              </li>
            </ul>
          </div>

          <div className="space-y-6 md:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-teal-500">Stay Updated</h4>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Join the Vibe Hub" 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-6 py-4 focus:outline-none focus:border-teal-500 transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-teal-500 text-black px-6 rounded-lg font-bold hover:bg-teal-400 transition-colors">
                JOIN
              </button>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-20 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-slate-900/50 mt-12">
          <p className="text-[10px] text-slate-600 uppercase tracking-widest">
            © 2026 Kustom Vibez LLC. All Rights Reserved. Built with Vision.
          </p>
          <div className="flex gap-8 text-[10px] text-slate-600 font-bold tracking-widest uppercase">
            <span className="hover:text-teal-500 cursor-pointer">Privacy</span>
            <span className="hover:text-teal-500 cursor-pointer">Terms</span>
          </div>
        </div>
      </footer>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black z-40 flex flex-col p-8 space-y-8 pt-24 animate-in fade-in slide-in-from-top-4 duration-300">
          <a href="#vibe-check" className="text-4xl font-bold tracking-tighter italic" onClick={() => setIsMenuOpen(false)}>VIBE CHECK</a>
          <a href="#services" className="text-4xl font-bold tracking-tighter italic" onClick={() => setIsMenuOpen(false)}>SERVICES</a>
          <a href="#pricing" className="text-4xl font-bold tracking-tighter italic" onClick={() => setIsMenuOpen(false)}>PRICING</a>
          <button className="bg-teal-500 text-black py-4 rounded-xl font-bold text-xl shadow-lg shadow-teal-500/20">
            BOOK AUDIT
          </button>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite linear;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}} />
    </div>
  );
};

export default App;
