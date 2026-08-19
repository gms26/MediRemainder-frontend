import { Link } from 'react-router-dom';
import { Package2 } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full glass-effect transition-all duration-300">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
            <Package2 className="w-6 h-6 text-primary" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight text-gradient">
            MediRemainder
          </span>
        </Link>
        
        <nav className="flex items-center gap-6">
          <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            Sign In
          </Link>
          <Link 
            to="/register" 
            className="text-sm font-semibold bg-primary text-white px-5 py-2.5 rounded-lg hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}
