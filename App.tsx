
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { DB } from './db';
import { 
  LayoutDashboard, Car, Users, Megaphone, Settings, 
  MessageSquare, GraduationCap, FileCheck, QrCode, 
  Menu, X, LogOut, ChevronRight, Phone, Instagram, Facebook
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
    <div className="flex h-screen bg-luxury overflow-hidden">
      {/* Sidebar */}
      <aside className={`${collapsed ? 'w-20' : 'w-64'} transition-all duration-300 bg-luxury border-r border-gold-500/20 flex flex-col`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center font-serif text-black font-bold text-xl">RL</div>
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

      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Painel Administrativo</h1>
            <p className="text-gray-400">Bem-vindo de volta, RL Imports</p>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/" className="px-4 py-2 text-sm border border-gold-500 text-gold-500 rounded-lg hover:bg-gold-500 hover:text-black transition-all">Ver Site Público</Link>
            <div className="w-10 h-10 rounded-full bg-gold-500/20 border border-gold-500 flex items-center justify-center text-gold-500 font-bold">RL</div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

const PublicLayout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  return (
    <div className="min-h-screen bg-luxury text-gray-100 font-sans">
      <nav className="sticky top-0 z-50 bg-luxury/80 backdrop-blur-md border-b border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
             <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center font-serif text-black font-bold text-xl group-hover:scale-105 transition-transform">RL</div>
             <span className="font-serif text-gold-500 font-bold text-2xl tracking-widest">IMPORTS</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="hover:text-gold-500 transition-colors">Estoque</Link>
            <Link to="/financing" className="hover:text-gold-500 transition-colors">Financiamento</Link>
            <Link to="/sell" className="hover:text-gold-500 transition-colors">Venda seu Carro</Link>
            <Link to="/about" className="hover:text-gold-500 transition-colors">Sobre</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/login" className="hidden sm:block text-gold-500 px-4 py-2 rounded-lg border border-gold-500 hover:bg-gold-500 hover:text-black transition-all">Lojista</Link>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className="bg-gold-500 text-black px-6 py-2.5 rounded-lg font-bold hover:bg-gold-600 transition-all flex items-center gap-2">
              <Phone size={18} /> (11) 99999-9999
            </a>
          </div>
        </div>
      </nav>
      <main>{children}</main>
      <footer className="bg-black border-t border-gold-500/10 py-12 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <h3 className="font-serif text-gold-500 text-2xl mb-4 tracking-widest uppercase">RL IMPORTS</h3>
            <p className="text-gray-400 max-w-md">Especialistas em veículos premium e exclusivos. Qualidade, procedência e sofisticação para clientes exigentes em todo o Brasil.</p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 bg-white/5 rounded-lg text-gold-500 hover:bg-gold-500 hover:text-black transition-all"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-lg text-gold-500 hover:bg-gold-500 hover:text-black transition-all"><Facebook size={20} /></a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white uppercase tracking-widest text-xs">Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-gold-500">Nossos Veículos</Link></li>
              <li><Link to="/financing" className="hover:text-gold-500">Análise de Crédito</Link></li>
              <li><Link to="/sell" className="hover:text-gold-500">Venda seu Premium</Link></li>
              <li><Link to="/about" className="hover:text-gold-500">Quem Somos</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white uppercase tracking-widest text-xs">Onde Estamos</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Av. Europa, 1200 - Jardins<br/>
              São Paulo, SP - Brasil<br/>
              CEP: 01449-001
            </p>
          </div>
        </div>
      </footer>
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
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout><PublicShowcase /></PublicLayout>} />
        <Route path="/vehicle/:id" element={<PublicLayout><VehicleDetail /></PublicLayout>} />
        <Route path="/financing" element={<PublicLayout><Financing /></PublicLayout>} />
        <Route path="/sell" element={<PublicLayout><SellYourCar /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/login" element={<Login />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/admin/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
        <Route path="/admin/crm" element={<ProtectedRoute><CRM /></ProtectedRoute>} />
        <Route path="/admin/ads" element={<ProtectedRoute><AdCreator /></ProtectedRoute>} />
        <Route path="/admin/marketing" element={<ProtectedRoute><Marketing /></ProtectedRoute>} />
        <Route path="/admin/post-sales" element={<ProtectedRoute><PostSales /></ProtectedRoute>} />
        <Route path="/admin/training" element={<ProtectedRoute><TrainingArea /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

        {/* Catch All */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
