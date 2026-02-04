import React, { useState } from 'react';
import { Lock, ArrowRight, X, ShieldCheck, AlertCircle } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: () => void;
  onCancel: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onCancel }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(false);

    // Simulate API delay
    setTimeout(() => {
        if (code === 'admin123') {
            onLoginSuccess();
        } else {
            setError(true);
            setCode('');
            setIsLoading(false);
        }
    }, 800);
  };

  return (
    <div className="absolute inset-0 z-50 bg-slate-950 flex items-center justify-center p-6 animate-in fade-in duration-300">
       {/* Background Pattern */}
       <div className="absolute inset-0 opacity-10" style={{ 
            backgroundImage: 'radial-gradient(#4f4f4f 1px, transparent 1px)', 
            backgroundSize: '20px 20px' 
        }}></div>

       <div className="w-full max-w-sm relative">
           <button 
             onClick={onCancel}
             className="absolute -top-12 right-0 text-slate-400 hover:text-white transition-colors"
           >
             <X size={24} />
           </button>

           <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 border border-slate-700">
                        <Lock size={32} className="text-cyan-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Staff Access</h2>
                    <p className="text-slate-400 text-sm text-center mt-2">
                        Please enter your authorization code to manage campus data.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <input 
                            type="password" 
                            value={code}
                            onChange={(e) => {
                                setCode(e.target.value);
                                setError(false);
                            }}
                            placeholder="Enter Access Code"
                            className={`w-full bg-slate-950 border-2 rounded-xl px-4 py-3.5 text-white outline-none transition-colors text-center tracking-widest text-lg ${
                                error ? 'border-red-500 focus:border-red-500' : 'border-slate-800 focus:border-cyan-500'
                            }`}
                            autoFocus
                        />
                        {error && (
                            <div className="absolute inset-y-0 right-3 flex items-center text-red-500 animate-in fade-in slide-in-from-right">
                                <AlertCircle size={20} />
                            </div>
                        )}
                    </div>
                    
                    {error && (
                        <p className="text-red-400 text-xs text-center animate-pulse">
                            Invalid access code. Please try again.
                        </p>
                    )}

                    <button 
                        type="submit" 
                        disabled={isLoading || !code}
                        className={`w-full py-3.5 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all ${
                            isLoading || !code 
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                            : 'bg-cyan-600 hover:bg-cyan-500 active:scale-[0.98]'
                        }`}
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                Access Dashboard <ArrowRight size={18} />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-slate-500 uppercase tracking-widest">
                    <ShieldCheck size={12} />
                    Secure Connection
                </div>
           </div>
       </div>
    </div>
  );
};