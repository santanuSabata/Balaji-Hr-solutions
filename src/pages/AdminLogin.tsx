import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Lock, Mail, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { apiService } from '../services/api';
import { Page } from '../types';
import Helmet from '../components/Helmet';

interface AdminLoginProps {
  setCurrentPage: (page: Page) => void;
}

export default function AdminLogin({ setCurrentPage }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // If already authenticated, redirect to admin panel
  useEffect(() => {
    if (apiService.auth.isAuthenticated()) {
      setCurrentPage('admin');
    }
  }, [setCurrentPage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await apiService.auth.login(email, password);
      // Success! Move to admin page
      setCurrentPage('admin');
    } catch (err: any) {
      setError(err.message || 'Invalid login credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-16 min-h-screen bg-[#fdfcfb] flex items-center justify-center px-4" id="admin-login-container">
      <Helmet 
        title="Admin Sourcing Login Portal" 
        description="Secure credential authorization gate for Balaji HR Solutions administrative panels and core website CMS systems."
      />

      <div className="w-full max-w-md" id="login-box-wrapper">
        
        {/* BRAND LOGO CARD & INTRO */}
        <div className="text-center mb-8 flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-12 h-12 bg-[#800000] rounded-none flex items-center justify-center border border-[#D4AF37]/35 shadow-lg mb-3"
            id="login-shield-logo"
          >
            <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
          </motion.div>
          <h2 className="font-serif text-2xl font-bold text-[#800000] tracking-tight">
            Executive Portal
          </h2>
          <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mt-1">
            Balaji HR Solutions CMS
          </p>
        </div>

        {/* LOGIN FORM CARD */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-8 rounded-none border border-[#80000015] shadow-xl relative"
          id="login-form-card"
        >
          {/* Accent Gold Ribbon */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#D4AF37]" />

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-2 border-red-500 text-xs text-red-700 font-sans" id="login-error-alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" id="login-form-element">
            {/* EMAIL INPUT */}
            <div>
              <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                Corporate Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#800000]">
                  <Mail className="h-4 w-4 text-[#800000]/50" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-none bg-[#fdfcfb] focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000] text-sm text-gray-800 transition-colors"
                  placeholder="name@balajihr.com"
                  required
                />
              </div>
            </div>

            {/* PASSWORD INPUT */}
            <div>
              <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                Portal Security Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-[#800000]/50" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-none bg-[#fdfcfb] focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000] text-sm text-gray-800 transition-colors"
                  placeholder="••••••••••••"
                  required
                />
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 bg-[#800000] hover:bg-[#600000] text-white font-bold text-xs uppercase tracking-widest rounded-none shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed"
              id="login-submit-btn"
            >
              {loading ? (
                <span>Authorizing Session...</span>
              ) : (
                <>
                  <span>Authenticate Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* TESTING ACCESS HINT BOX */}
          <div className="mt-8 pt-6 border-t border-gray-100 bg-[#fefefe]" id="credentials-tip-box">
            <div className="flex gap-2 items-start text-xs text-amber-800">
              <HelpCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Credential Guidelines (Demo Mode):</p>
                <div className="mt-2 font-mono text-[10px] text-gray-600 space-y-1">
                  <div>
                    <span className="font-bold text-[#800000]">Super Admin:</span>
                    <br />
                    Email: <code className="bg-[#f5f2ed] px-1 py-0.5 rounded text-[#800000]">admin@balajihr.com</code>
                    <br />
                    Password: <code className="bg-[#f5f2ed] px-1 py-0.5 rounded text-[#800000]">adminpassword</code>
                  </div>
                  <div className="pt-2">
                    <span className="font-bold text-[#800000]">Limited Editor:</span>
                    <br />
                    Email: <code className="bg-[#f5f2ed] px-1 py-0.5 rounded text-[#800000]">editor@balajihr.com</code>
                    <br />
                    Password: <code className="bg-[#f5f2ed] px-1 py-0.5 rounded text-[#800000]">editorpassword</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
