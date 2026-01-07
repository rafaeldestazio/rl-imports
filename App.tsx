
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { DB } from './db';
import { 
  LayoutDashboard, Car, Users, Megaphone, Settings, 
  MessageSquare, GraduationCap, FileCheck, Menu, X, 
  LogOut, Phone, Instagram, Facebook, Home, ShieldCheck, Wallet, ChevronLeft, Lock
} from 'lucide-react';

// Views
import PublicShowcase from './views/PublicShowcase';
import VehicleDetail from './views/VehicleDetail';
import Financing from './views/Financing';
import SellYourCar from './views/SellYourCar';
import About from './views/About';
import Login from './views/Login';
import Dashboard from './views/admin/Dashboard';
import Inventory from './views/admin/Inventory';
import CRM from './views/admin/CRM';
import Marketing from './views/admin/Marketing';
import SettingsPage from './views/admin/Settings';
import TrainingArea from './views/admin/TrainingArea';
import PostSales from './views/admin/PostSales';
import AdCreator from './views/admin/AdCreator';

const AdminLayout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/admin/inventory', label: 'Estoque', icon: <Car size={20} /> },
    { path: '/admin/crm', label: 'CRM / Leads', icon: <Users size={20} /> },
    { path: '/admin/ads', label: 'Criador de Anúncios', icon: <Megaphone size={20} /> },
    { path: '/admin/marketing', label: 'Marketing', icon: <MessageSquare size={20} /> },
    { path: '/admin/post-sales', label: 'Pós-Venda', icon: <FileCheck size={20} /> },
    { path: '/admin/training', label: 'Treinamento', icon: <GraduationCap size={20} /> },
    { path: '/admin/settings', label: 'Configurações', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-luxury overflow-hidden text-gray-100">
      <aside className={`${collapsed ? 'w-20' : 'w-64'} transition-all duration-300 bg-luxury border-r border-gold-500/20 flex flex-col hidden md:flex`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center font-serif text-black font-bold text-xl shrink-0">RL</div>
          {!collapsed && <span className="font-serif text-gold-500 font-bold text-lg tracking-widest">IMPORTS</span>}
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {menuItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                location.pathname === item.path 
                  ? 'bg-gold-500/10 text-gold-500 border border-gold-500/20' 
                  : 'text-gray-400 hover:text-gold-400 hover:bg-white/5'
              }`}
            >
              {item.icon}
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-gold-500/10">
          <button 
            onClick={() => { DB.logout(); window.location.href = '#/login'; }}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
          >
            <LogOut size={20} />
            {!collapsed && <span>Sair</span>}
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white">Painel Administrativo</h1>
            <p className="text-gray-400 text-xs md:text-sm">Bem-vindo de volta, RL Imports</p>
          </div>
          <Link to="/" className="px-4 py-2 text-xs border border-gold-500 text-gold-500 rounded-lg font-bold uppercase tracking-wider">Site Público</Link>
        </header>
        {children}
      </main>
    </div>
  );
};

const PublicLayout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0,0);
  }, [location]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.backgroundColor = '#000';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const navLinks = [
    { to: '/', label: 'Estoque', icon: <Home size={22} /> },
    { to: '/financing', label: 'Financiamento', icon: <ShieldCheck size={22} /> },
    { to: '/sell', label: 'Vender', icon: <Wallet size={22} /> },
    { to: '/about', label: 'Sobre Nós', icon: <Users size={22} /> },
  ];

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      
      {/* MENU MOBILE LATERAL */}
      <div 
        className={`fixed inset-0 z-[110] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isMenuOpen ? 'visible' : 'invisible pointer-events-none'}`}
      >
        <div 
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsMenuOpen(false)}
        />
        
        <div className={`absolute right-0 top-0 bottom-0 w-[80%] max-w-[340px] bg-luxury p-8 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between mb-12">
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-2 text-gold-500 font-bold uppercase tracking-widest text-xs active:scale-95 transition-transform"
            >
              <ChevronLeft size={20} /> Voltar
            </button>
            <div className="w-8 h-8 bg-gold-500 rounded flex items-center justify-center font-serif text-black font-bold text-sm">RL</div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-[10px] font-bold text-gold-500/50 uppercase tracking-[0.4em] mb-4 px-2">Menu Principal</p>
            {navLinks.map(link => (
              <Link 
                key={link.to}
                to={link.to} 
                className={`text-xl font-serif font-bold tracking-widest py-5 px-6 rounded-2xl flex items-center gap-4 transition-all active:scale-95 ${location.pathname === link.to ? 'text-gold-500 bg-gold-500/10' : 'text-white hover:bg-white/5'}`}
              >
                <span className={location.pathname === link.to ? 'text-gold-500' : 'text-gold-500/30'}>{link.icon}</span>
                {link.label === 'Vender' ? 'Venda seu Carro' : link.label}
              </Link>
            ))}
          </div>

          <div className="mt-auto space-y-4">
            <Link to="/login" className="flex items-center justify-center gap-3 w-full bg-white/5 border border-white/10 text-gray-400 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest active:scale-95 transition-all">
              <Users size={16} /> Área do Lojista
            </Link>
            <div className="flex justify-center gap-4 pt-4">
              <a href="#" className="p-4 bg-white/5 rounded-2xl text-gold-500 active:scale-90 transition-all"><Instagram size={22} /></a>
              <a href="#" className="p-4 bg-white/5 rounded-2xl text-gold-500 active:scale-90 transition-all"><Facebook size={22} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* CONTAINER PRINCIPAL */}
      <div 
        className={`relative min-h-screen bg-luxury transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] shadow-[0_0_50px_rgba(0,0,0,0.8)] ${
          isMenuOpen 
            ? 'scale-[0.88] translate-x-[-70%] sm:translate-x-[-40%] rounded-[3rem] opacity-50 pointer-events-none brightness-[0.4] grayscale-[0.5]' 
            : 'scale-100 translate-x-0 rounded-none opacity-100 grayscale-0'
        }`}
      >
        <nav className="sticky top-0 z-[100] bg-luxury/80 backdrop-blur-md border-b border-gold-500/20 h-20">
          <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-gold-500 rounded-lg flex items-center justify-center font-serif text-black font-bold text-lg">RL</div>
              <span className="font-serif text-gold-500 font-bold text-lg sm:text-2xl tracking-widest">IMPORTS</span>
            </Link>
            
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map(link => (
                <Link 
                  key={link.to}
                  to={link.to} 
                  className={`hover:text-gold-500 transition-colors text-xs font-bold uppercase tracking-widest ${location.pathname === link.to ? 'text-gold-500' : 'text-gray-400'}`}
                >
                  {link.label === 'Vender' ? 'Venda seu Carro' : link.label}
                </Link>
              ))}
              {/* Botão sutil na navegação */}
              <Link 
                to="/login" 
                className="group flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] border border-white/10 px-3 py-1.5 rounded-full hover:border-gold-500/40 hover:text-gold-500 transition-all"
              >
                <Lock size={12} /> Lojista
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <a 
                href="https://wa.me/5511999999999" 
                className="bg-gold-500 text-black p-2.5 sm:px-5 sm:py-2.5 rounded-full sm:rounded-lg font-bold flex items-center gap-2 active:scale-90 transition-transform"
              >
                <Phone size={18} />
                <span className="hidden sm:inline text-xs">(11) 99999-9999</span>
              </a>

              <button 
                onClick={() => setIsMenuOpen(true)}
                className="lg:hidden p-2.5 bg-white/5 border border-white/10 rounded-lg text-gold-500 active:scale-90 transition-transform"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </nav>

        <div className="min-h-screen">
          {children}
        </div>

        <footer className="bg-black border-t border-gold-500/10 py-16 px-6 pb-32">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2 text-center md:text-left">
              <h3 className="font-serif text-gold-500 text-3xl mb-6 tracking-widest uppercase">RL IMPORTS</h3>
              <p className="text-gray-400 max-w-md mx-auto md:mx-0 leading-relaxed text-sm">Qualidade, procedência e sofisticação em todo o Brasil.</p>
            </div>
            <div className="text-center md:text-left">
              <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-[10px]">Localização</h4>
              <p className="text-gray-400 text-xs leading-relaxed">Av. Europa, 1200 - Jardins<br/>São Paulo, SP</p>
            </div>
          </div>
          
          {/* ACESSO SUTIL PARA LOJISTA NO RODAPÉ */}
          <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-gray-600">
            <p>© 2024 RL IMPORTS - TODOS OS DIREITOS RESERVADOS.</p>
            <Link 
              to="/login" 
              className="flex items-center gap-2 hover:text-gold-500/60 transition-colors opacity-40 hover:opacity-100"
            >
              <Lock size={10} /> Acesso Restrito Lojista
            </Link>
          </div>
        </footer>
      </div>

      {/* MOBILE BOTTOM TABS */}
      <div className={`lg:hidden fixed bottom-0 left-0 right-0 z-[105] bg-luxury/80 backdrop-blur-xl border-t border-gold-500/10 px-6 py-3 pb-8 flex justify-between items-center transition-transform duration-500 ${isMenuOpen ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
        {navLinks.filter(l => l.label !== 'Sobre Nós').map(link => (
          <Link 
            key={link.to} 
            to={link.to}
            className={`flex flex-col items-center gap-1.5 transition-all active:scale-90 ${location.pathname === link.to ? 'text-gold-500' : 'text-gray-500'}`}
          >
            <div className={`p-2 rounded-xl transition-all ${location.pathname === link.to ? 'bg-gold-500 text-black shadow-[0_0_15px_rgba(212,175,55,0.4)]' : 'bg-white/5'}`}>
              {link.icon}
            </div>
            <span className={`text-[8px] font-bold uppercase tracking-widest ${location.pathname === link.to ? 'opacity-100' : 'opacity-60'}`}>
              {link.label}
            </span>
          </Link>
        ))}
      </div>

    </div>
  );
}

const ProtectedRoute: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  if (!DB.isAuthenticated()) return <Navigate to="/login" replace />;
  return <AdminLayout>{children}</AdminLayout>;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<PublicLayout><PublicShowcase /></PublicLayout>} />
        <Route path="/vehicle/:id" element={<PublicLayout><VehicleDetail /></PublicLayout>} />
        <Route path="/financing" element={<PublicLayout><Financing /></PublicLayout>} />
        <Route path="/sell" element={<PublicLayout><SellYourCar /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/admin/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
        <Route path="/admin/crm" element={<ProtectedRoute><CRM /></ProtectedRoute>} />
        <Route path="/admin/ads" element={<ProtectedRoute><AdCreator /></ProtectedRoute>} />
        <Route path="/admin/marketing" element={<ProtectedRoute><Marketing /></ProtectedRoute>} />
        <Route path="/admin/post-sales" element={<ProtectedRoute><PostSales /></ProtectedRoute>} />
        <Route path="/admin/training" element={<ProtectedRoute><TrainingArea /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
