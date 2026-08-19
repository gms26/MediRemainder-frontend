import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { API_BASE_URL } from '../utils/api';
import { ArrowLeft, Save, Edit2 } from 'lucide-react';

export default function UpdateProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [formData, setFormData] = useState({
    name: '',
    upcCode: '',
    batchNumber: '',
    expiryDate: '',
    quantity: 1,
  });
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch product details');
        }
        const result = await response.json();
        const product = result.data;
        
        // Format date to YYYY-MM-DD for the input[type=date]
        const formattedDate = product.expiryDate ? new Date(product.expiryDate).toISOString().split('T')[0] : '';
        
        setFormData({
          name: product.name || '',
          upcCode: product.upcCode || '',
          batchNumber: product.batchNumber || '',
          expiryDate: formattedDate,
          quantity: product.quantity || 0,
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value, 10) || '' : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(false);
    
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || 'Failed to update product');
      }
      
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-primary"></div>
        <p className="text-slate-500 font-medium animate-pulse">Loading product details...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 font-sans text-slate-800 relative">
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="mb-8 animate-fade-in-up">
          <button 
            onClick={() => navigate('/dashboard')}
            className="group flex items-center text-sm font-bold text-slate-500 hover:text-primary mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </button>
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-xl">
              <Edit2 className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Update Product</h1>
          </div>
          <p className="text-slate-600 mt-2 font-medium">Modify the product details below.</p>
        </div>

        <div className="glass-effect bg-white/80 rounded-[2rem] shadow-xl shadow-slate-200/50 p-6 md:p-10 animate-fade-in-up border border-slate-200/60" style={{ animationDelay: '0.1s' }}>
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium border border-red-100/50 flex items-center gap-3 mb-6 animate-fade-in-up">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              {error}
            </div>
          )}
          
          {success && (
            <div className="mb-6 bg-emerald-50 text-emerald-700 p-4 rounded-xl text-sm font-medium border border-emerald-100/50 flex items-center gap-3 animate-fade-in-up">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Product updated successfully! Redirecting...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-1.5">Product Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 font-medium text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label htmlFor="upcCode" className="block text-sm font-bold text-slate-700 mb-1.5">UPC Barcode</label>
                  <input
                    type="text"
                    id="upcCode"
                    name="upcCode"
                    value={formData.upcCode}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 font-medium text-slate-900 placeholder:text-slate-400"
                  />
                </div>
                
                <div>
                  <label htmlFor="batchNumber" className="block text-sm font-bold text-slate-700 mb-1.5">Batch Number <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    id="batchNumber"
                    name="batchNumber"
                    required
                    value={formData.batchNumber}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 font-medium text-slate-900 placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label htmlFor="expiryDate" className="block text-sm font-bold text-slate-700 mb-1.5">Expiration Date <span className="text-red-500">*</span></label>
                  <input
                    type="date"
                    id="expiryDate"
                    name="expiryDate"
                    required
                    value={formData.expiryDate}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 font-medium text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label htmlFor="quantity" className="block text-sm font-bold text-slate-700 mb-1.5">Quantity <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    min="0"
                    id="quantity"
                    name="quantity"
                    required
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 font-medium text-slate-900 placeholder:text-slate-400"
                  />
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-100 flex justify-end gap-4">
              <button 
                type="button"
                onClick={() => navigate('/dashboard')}
                className="px-6 py-3 border border-slate-200 shadow-sm text-slate-700 font-bold bg-white rounded-xl hover:bg-slate-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-200"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={submitting}
                className="group flex items-center justify-center px-8 py-3 shadow-lg shadow-primary/20 text-sm font-bold rounded-xl text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-300 disabled:opacity-70 hover:-translate-y-0.5 min-w-[160px]"
              >
                {submitting ? (
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                ) : (
                  <>
                    <Save className="w-5 h-5 mr-2" />
                    Update Product
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
