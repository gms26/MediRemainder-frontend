import { Link } from 'react-router-dom';
import { Package2 } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl transition-transform hover:scale-105">
          <Package2 className="w-6 h-6" />
          <span>MediRemainder</span>
        </Link>
        
        <nav className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-primary transition-colors">
            Login
          </Link>
          <Link 
            to="/register" 
            className="text-sm font-medium bg-primary text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors shadow-sm"
          >
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}
