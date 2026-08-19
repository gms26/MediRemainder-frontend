import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { API_BASE_URL } from '../utils/api';
import { Package2, LogOut, Plus, Trash2, Edit2, AlertCircle, Clock } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const result = await response.json();
      setProducts(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const confirmDelete = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setProducts(products.filter(p => p._id !== id));
      }
    } catch (err) {
      console.error('Failed to delete product', err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 relative">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

      {/* Navbar */}
      <nav className="glass-effect sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
                <Package2 className="w-6 h-6 text-primary" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-gradient hidden sm:block">
                MediRemainder
              </span>
            </Link>
            <div className="flex items-center space-x-6">
              {user && (
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex flex-col items-end">
                    <span className="text-xs text-slate-500 font-medium">Welcome back</span>
                    <span className="text-sm font-bold text-slate-900">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 transition-colors duration-200"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 animate-fade-in-up">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Product Dashboard</h1>
            <p className="mt-2 text-lg text-slate-600 font-medium">Manage and track your medical inventory and expiry dates.</p>
          </div>
          <button
            onClick={() => navigate('/add-product')}
            className="group flex items-center justify-center px-6 py-3.5 rounded-xl shadow-lg shadow-primary/20 text-sm font-bold text-white bg-primary hover:bg-primary-hover transition-all duration-300 hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
            Add Product
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col justify-center items-center h-64 gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-primary"></div>
            <p className="text-slate-500 font-medium animate-pulse">Loading your inventory...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-100 p-6 rounded-2xl shadow-sm flex items-start gap-4 animate-fade-in-up">
            <div className="bg-red-100 p-2 rounded-full flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-red-800 font-bold text-lg">Error loading products</h3>
              <p className="mt-1 text-sm text-red-600 font-medium">{error}</p>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center bg-white/60 backdrop-blur-sm rounded-[2rem] shadow-sm border border-slate-200/60 p-16 animate-fade-in-up">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package2 className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Your inventory is empty</h3>
            <p className="mt-2 text-slate-500 max-w-sm mx-auto font-medium">Get started by adding some products to keep track of their expiry dates.</p>
            <button
              onClick={() => navigate('/add-product')}
              className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-xl shadow-sm text-sm font-bold text-primary bg-primary/10 hover:bg-primary/20 transition-colors"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add First Product
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product, index) => {
              const expiryDate = new Date(product.expiryDate);
              const isExpired = expiryDate < new Date();
              const expiresSoon = !isExpired && expiryDate < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
              
              let statusColor = 'emerald';
              if (isExpired) statusColor = 'red';
              else if (expiresSoon) statusColor = 'amber';

              return (
                <div 
                  key={product._id} 
                  className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/60 overflow-hidden transform hover:-translate-y-1 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className={`h-1.5 w-full bg-${statusColor}-500`}></div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors duration-200 truncate pr-4">
                        {product.name}
                      </h3>
                      <span className="inline-flex items-center justify-center h-7 w-7 rounded-full text-xs font-bold bg-slate-100 text-slate-700 shadow-inner">
                        {product.quantity}
                      </span>
                    </div>
                    
                    <div className="space-y-3.5 text-sm font-medium">
                      <div className="flex items-center text-slate-600">
                        <div className="w-6 h-6 rounded bg-slate-50 flex items-center justify-center mr-3 border border-slate-100">
                          <span className="text-[10px] font-bold text-slate-400">#</span>
                        </div>
                        <span className="truncate">Batch: <span className="text-slate-900">{product.batchNumber}</span></span>
                      </div>
                      
                      {product.upcCode && (
                        <div className="flex items-center text-slate-600">
                          <div className="w-6 h-6 rounded bg-slate-50 flex items-center justify-center mr-3 border border-slate-100">
                            <span className="text-[10px] font-bold text-slate-400">|||</span>
                          </div>
                          <span className="truncate">UPC: <span className="text-slate-900">{product.upcCode}</span></span>
                        </div>
                      )}
                      
                      <div className="flex items-center">
                        <div className={`w-6 h-6 rounded bg-${statusColor}-50 flex items-center justify-center mr-3 border border-${statusColor}-100`}>
                          <Clock className={`w-3.5 h-3.5 text-${statusColor}-500`} />
                        </div>
                        <span className="text-slate-600">
                          Expires:{' '}
                          <span className={`font-bold text-${statusColor}-600`}>
                            {expiryDate.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                          </span>
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-5 border-t border-slate-100 flex justify-end gap-2">
                      {deletingId === product._id ? (
                        <div className="flex items-center space-x-2 w-full justify-between bg-red-50 p-2 rounded-lg border border-red-100">
                          <span className="text-xs text-red-600 font-bold px-1">Confirm delete?</span>
                          <div className="flex space-x-2">
                            <button onClick={() => setDeletingId(null)} className="text-xs font-bold px-3 py-1.5 text-slate-600 bg-white hover:bg-slate-50 border border-slate-200 rounded-md transition-colors">Cancel</button>
                            <button onClick={() => confirmDelete(product._id)} className="text-xs font-bold px-3 py-1.5 bg-red-600 text-white hover:bg-red-700 rounded-md transition-colors shadow-sm">Delete</button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <button
                            onClick={() => navigate(`/edit-product/${product._id}`)}
                            className="flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-primary hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                            Edit
                          </button>
                          <button
                            onClick={() => setDeletingId(product._id)}
                            className="flex items-center gap-1.5 text-sm font-bold text-slate-400 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  
                  {isExpired && (
                    <div className="absolute top-4 right-4 flex items-center justify-center w-6 h-6 rounded-full bg-red-100 ring-4 ring-white shadow-sm">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
