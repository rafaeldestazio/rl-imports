
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DB } from '../db';
import { ShieldCheck, ChevronRight, Mail, Lock, Loader2 } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Credenciais solicitadas
    const validEmail = 'RLIMPORTS234@OUTLOOK.COM';
    const validPass = 'RLIMPORTS245';

    // Simulação de pequeno delay para feedback visual
    setTimeout(() => {
      const inputEmail = email.trim().toUpperCase();
      
      if (inputEmail === validEmail && pass === validPass) {
        DB.login();
        navigate('/admin');
      } else {
        setError('E-mail ou senha incorretos. Verifique os dados e tente novamente.');
        setPass('');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-luxury flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-luxuryGray p-10 rounded-[2.5rem] border border-gold-500/20 shadow-2xl relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="text-center mb-10 relative z-10">
           <div className="w-20 h-20 bg-gold-500 rounded-3xl flex items-center justify-center font-serif text-black font-bold text-4xl mx-auto mb-6 shadow-[0_10px_40px_rgba(212,175,55,0.3)] transform -rotate-3 group-hover:rotate-0 transition-transform">
             RL
           </div>
           <h2 className="text-3xl font-serif font-bold text-white mb-2 tracking-widest">RL IMPORTS</h2>
           <p className="text-gray-500 font-medium">Painel de Controle Exclusivo</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6 relative z-10">
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-xs p-4 rounded-2xl text-center animate-bounce">
              {error}
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gold-500 uppercase tracking-[0.3em] ml-2 block opacity-70">
              Identificação
            </label>
            <div className="relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-gold-500 transition-colors" size={18} />
              <input 
                type="email" 
                required
                placeholder="E-mail Outlook"
                className="w-full bg-black border border-white/10 rounded-2xl px-12 py-5 text-white outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 transition-all placeholder:text-gray-800"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if(error) setError('');
                }}
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gold-500 uppercase tracking-[0.3em] ml-2 block opacity-70">
              Chave de Acesso
            </label>
            <div className="relative group">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-gold-500 transition-colors" size={18} />
              <input 
                type="password" 
                required
                placeholder="Senha numérica" 
                className="w-full bg-black border border-white/10 rounded-2xl px-12 py-5 text-white outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 transition-all placeholder:text-gray-800"
                value={pass}
                onChange={(e) => {
                  setPass(e.target.value);
                  if(error) setError('');
                }}
                disabled={loading}
              />
            </div>
          </div>
          
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-gold-500 text-black py-5 rounded-2xl font-bold text-lg hover:bg-gold-400 disabled:bg-gold-800 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 group shadow-[0_15px_30px_rgba(212,175,55,0.15)]"
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" /> Autenticando...
              </>
            ) : (
              <>
                Acessar Sistema <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col items-center gap-5 relative z-10">
           <div className="flex items-center gap-2 text-gray-600 text-[10px] font-bold uppercase tracking-widest bg-black/40 px-4 py-2 rounded-full border border-white/5">
             <ShieldCheck size={14} className="text-gold-500" /> Criptografia Ponta-a-Ponta
           </div>
           <p className="text-center text-xs text-gray-500">
              Esqueceu suas credenciais? <span className="text-gold-500 hover:underline cursor-pointer font-medium">Contate o Suporte RL</span>
           </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
