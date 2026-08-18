import { Link } from 'react-router-dom';
import { ShieldCheck, Bell, Smartphone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white pt-24 pb-32">
      {/* Decorative background elements */}
      <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight animate-fade-in-up">
            Never Let Your Products <span className="text-secondary block mt-2">Go to Waste</span>
          </h1>
          
          <p className="text-xl text-gray-600 md:px-12 leading-relaxed">
            The ultimate medicine reminder. Scan your medications, track their shelf life, and get smart reminders before things expire. 
            Save money, reduce waste.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link 
              to="/register" 
              className="w-full sm:w-auto px-8 py-3.5 bg-primary text-white rounded-lg font-semibold shadow-lg shadow-primary/30 hover:bg-blue-600 hover:scale-105 transition-all"
            >
              Get Started for Free
            </Link>
            <Link 
              to="/login" 
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-gray-800 rounded-lg font-semibold border border-gray-200 shadow-sm hover:border-gray-300 hover:bg-gray-50 transition-all"
            >
              Sign In to Dashboard
            </Link>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-xl max-w-lg mx-auto flex items-start text-left text-sm text-blue-800 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <svg className="w-5 h-5 mr-2 flex-shrink-0 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <p><strong>Note:</strong> We use a free Render backend which sleeps after 15 minutes of inactivity. Please allow <strong>30-50 seconds</strong> for the server to wake up on your first login or registration!</p>
          </div>
        </div>
        
        {/* Features Preview */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto text-left">
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-primary mb-4">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Scan & Track</h3>
            <p className="text-gray-600">Instantly add products by scanning their UPC barcode with your device camera.</p>
          </div>
          
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-secondary mb-4">
              <Bell className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Smart Reminders</h3>
            <p className="text-gray-600">Get timely notifications before your items expire so you can use them in time.</p>
          </div>
          
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Reduce Waste</h3>
            <p className="text-gray-600">Join the movement to minimize household waste and save money in the process.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
