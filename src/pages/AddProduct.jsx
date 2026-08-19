import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiFetch } from '../utils/api';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { ArrowLeft, Save, ScanLine, X } from 'lucide-react';

export default function AddProduct() {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    upcCode: '',
    batchNumber: '',
    expiryDate: '',
    quantity: 1,
  });
  
  const scannerRef = useRef(null);

  useEffect(() => {
    if (isScanning) {
      const scanner = new Html5QrcodeScanner(
        "reader",
        { 
          fps: 10, 
          qrbox: { width: 250, height: 150 },
          rememberLastUsedCamera: true,
          supportedScanTypes: [0]
        },
        false
      );

      scanner.render(
        (decodedText) => {
          setFormData(prev => ({ ...prev, upcCode: decodedText }));
          setIsScanning(false);
          scanner.clear();
        },
        (errorMessage) => {}
      );

      scannerRef.current = scanner;
    } else {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(e => console.error("Failed to clear scanner", e));
        scannerRef.current = null;
      }
    }

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(e => console.error("Failed to clear scanner on unmount", e));
      }
    };
  }, [isScanning]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value, 10) || '' : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const payload = {
        name: formData.name,
        upcCode: formData.upcCode,
        batchNumber: formData.batchNumber,
        expiryDate: new Date(formData.expiryDate).toISOString(),
        quantity: formData.quantity
      };

      const response = await apiFetch('/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || result.error || 'Failed to add product');
      }
      
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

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
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Add Product</h1>
          <p className="text-slate-600 mt-2 font-medium">Track a new medication's expiration date in your inventory.</p>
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
              Product added successfully! Redirecting...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Left Column */}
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
                    placeholder="e.g., Organic Milk"
                  />
                </div>

                <div>
                  <label htmlFor="upcCode" className="block text-sm font-bold text-slate-700 mb-1.5">UPC Barcode</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      id="upcCode"
                      name="upcCode"
                      value={formData.upcCode}
                      onChange={handleChange}
                      className="flex-grow min-w-0 px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 font-medium text-slate-900 placeholder:text-slate-400"
                      placeholder="Enter or scan code"
                    />
                    <button 
                      type="button"
                      onClick={() => setIsScanning(!isScanning)}
                      className={`px-5 py-3.5 flex-shrink-0 rounded-xl border flex items-center font-bold transition-all duration-200 ${isScanning ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200 shadow-sm'}`}
                      title="Scan Barcode"
                    >
                      {isScanning ? <X className="w-5 h-5" /> : <ScanLine className="w-5 h-5" />}
                      <span className="ml-2 hidden sm:inline">{isScanning ? 'Cancel' : 'Scan'}</span>
                    </button>
                  </div>
                </div>
                
                {isScanning && (
                  <div className="border-2 border-dashed border-primary/30 rounded-2xl p-6 bg-primary/5 flex flex-col items-center justify-center animate-fade-in-up">
                    <div id="reader" className="w-full rounded-xl overflow-hidden shadow-inner bg-black"></div>
                    <p className="mt-4 text-xs font-bold text-primary text-center">Position the barcode within the frame</p>
                  </div>
                )}
              </div>

              {/* Right Column */}
              <div className="space-y-6">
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
                    placeholder="e.g., BATCH-12345"
                  />
                </div>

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
                    placeholder="e.g., 5"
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
                disabled={loading}
                className="group flex items-center justify-center px-8 py-3 shadow-lg shadow-primary/20 text-sm font-bold rounded-xl text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all duration-300 disabled:opacity-70 hover:-translate-y-0.5 min-w-[160px]"
              >
                {loading ? (
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                ) : (
                  <>
                    <Save className="w-5 h-5 mr-2" />
                    Save Product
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
