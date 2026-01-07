
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { DB } from '../db';
import { ShieldCheck, ChevronRight, Mail, Lock, Loader2, Home } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Credenciais solicitadas
    const validEmail = 'RLIMPORTS234@OUTLOOK.COM';
    const validPass = 'RLIMPORTS245';

    setTimeout(() => {
      if (email.trim().toUpperCase() === validEmail && pass === validPass) {
        DB.login();
        navigate('/admin');
      } else {
        setError('Acesso negado. Verifique os dados.');
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-luxury flex items-center justify-center p-6">
      <div className="w-full max-w-md glass-card p-10 rounded-[2.5rem] border border-gold-500/20 shadow-2xl">
        <div className="text-center mb-10">
           <div className="w-20 h-20 bg-gold-500 rounded-3xl flex items-center justify-center font-serif text-black font-bold text-4xl mx-auto mb-6">RL</div>
           <h2 className="text-3xl font-serif font-bold text-white tracking-widest">RL IMPORTS</h2>
           <p className="text-gray-500">Acesso Restrito ao Lojista</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-xs p-4 rounded-2xl text-center">{error}</div>}
          
          <div className="space-y-2">
            <input 
              type="email" required placeholder="E-mail"
              className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-gold-500"
              value={email} onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <input 
              type="password" required placeholder="Senha" 
              className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-gold-500"
              value={pass} onChange={e => setPass(e.target.value)}
            />
          </div>
          
          <button 
            type="submit" disabled={loading}
            className="w-full bg-gold-500 text-black py-5 rounded-2xl font-bold text-lg hover:bg-gold-400 transition-all flex items-center justify-center gap-3"
          >
            {loading ? <Loader2 className="animate-spin" /> : <>Acessar Sistema <ChevronRight /></>}
          </button>
        </form>
        <Link to="/" className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-600 uppercase tracking-widest hover:text-gold-500 transition-colors">
          <Home size={14} /> Voltar ao Site
        </Link>
      </div>
    </div>
  );
};

export default Login;
