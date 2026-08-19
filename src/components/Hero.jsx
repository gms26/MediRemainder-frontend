import { Link } from 'react-router-dom';
import { ShieldCheck, Bell, Smartphone, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-28 pb-32">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-secondary/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 border border-slate-200/60 shadow-sm backdrop-blur-md animate-fade-in-up">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-semibold text-slate-700 tracking-wide uppercase">Your intelligent expiry tracker</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.15] animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Never Let Your Products <br className="hidden md:block" />
            <span className="text-gradient inline-block mt-2">Go to Waste Again</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 md:px-24 leading-relaxed font-medium animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            The ultimate medicine and pantry reminder. Scan your items, track their shelf life, and get smart alerts before things expire. 
            Save money, reduce waste.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link 
              to="/register" 
              className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-xl font-bold shadow-xl shadow-primary/20 hover:bg-primary-hover hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300"
            >
              Get Started for Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/login" 
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 rounded-xl font-bold border border-slate-200 shadow-sm hover:border-slate-300 hover:bg-slate-50 hover:-translate-y-1 transition-all duration-300"
            >
              Sign In to Dashboard
            </Link>
          </div>
        </div>
        
        {/* Features Preview */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left relative z-20">
          <div className="p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center text-primary mb-6 shadow-sm border border-blue-100/50">
              <Smartphone className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">Scan & Track</h3>
            <p className="text-slate-600 leading-relaxed font-medium">Instantly add products by scanning their UPC barcode with your device camera.</p>
          </div>
          
          <div className="p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-secondary/5 hover:-translate-y-2 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="w-14 h-14 bg-gradient-to-br from-sky-100 to-sky-50 rounded-2xl flex items-center justify-center text-secondary mb-6 shadow-sm border border-sky-100/50">
              <Bell className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">Smart Reminders</h3>
            <p className="text-slate-600 leading-relaxed font-medium">Get timely notifications before your items expire so you can use them in time.</p>
          </div>
          
          <div className="p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-accent/5 hover:-translate-y-2 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="w-14 h-14 bg-gradient-to-br from-violet-100 to-violet-50 rounded-2xl flex items-center justify-center text-accent mb-6 shadow-sm border border-violet-100/50">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">Reduce Waste</h3>
            <p className="text-slate-600 leading-relaxed font-medium">Join the movement to minimize household waste and save money in the process.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
