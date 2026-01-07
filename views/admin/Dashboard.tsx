
import React, { useState, useEffect } from 'react';
import { DB } from '../../db';
import { 
  Users, Car, Eye, MousePointer2, TrendingUp, Clock, 
  MapPin, Calendar, ArrowUpRight, ArrowDownRight, Loader2,
  DollarSign, Zap, MessageSquare
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';

const Dashboard: React.FC = () => {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        const [vData, lData] = await Promise.all([
          DB.getVehicles(),
          DB.getLeads()
        ]);
        setVehicles(vData);
        setLeads(lData);
      } catch (error) {
        console.error("Dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  const totalValue = vehicles.reduce((acc, v) => acc + (v.price || 0), 0);

  const stats = [
    { label: 'Valor em Estoque', value: `R$ ${(totalValue / 1000000).toFixed(1)}M`, icon: <DollarSign />, trend: '+4.5%', color: 'gold' },
    { label: 'Leads Ativos', value: leads.length, icon: <Users />, trend: '+12%', color: 'blue' },
    { label: 'Taxa Conversão', value: '3.2%', icon: <Zap />, trend: '+0.8%', color: 'green' },
    { label: 'Novas Mensagens', value: '18', icon: <MessageSquare />, trend: '+24%', color: 'purple' },
  ];

  const chartData = [
    { name: 'Seg', views: 400, leads: 24 },
    { name: 'Ter', views: 300, leads: 33 },
    { name: 'Qua', views: 600, leads: 98 },
    { name: 'Qui', views: 478, leads: 39 },
    { name: 'Sex', views: 789, leads: 48 },
    { name: 'Sáb', views: 839, leads: 78 },
    { name: 'Dom', views: 949, leads: 43 },
  ];

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <Loader2 className="animate-spin text-gold-500" size={64} />
      </div>
    );
  }

  return (
    <div className="space-y-10 fade-in pb-10">
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">Visão Executiva</h2>
          <p className="text-gray-500 font-medium">Gestão em tempo real do ecossistema RL Imports.</p>
        </div>
        <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-2 rounded-2xl">
          <button className="px-6 py-2 bg-gold-500 text-black rounded-xl font-bold text-sm shadow-lg shadow-gold-500/20">Hoje</button>
          <button className="px-6 py-2 text-gray-500 font-bold text-sm hover:text-white transition-colors">Semana</button>
          <button className="px-6 py-2 text-gray-500 font-bold text-sm hover:text-white transition-colors">Mês</button>
        </div>
      </div>

      {/* Premium Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-8 rounded-[2.5rem] relative overflow-hidden group hover:border-gold-500/40 transition-all">
            <div className="flex justify-between items-start mb-6">
              <div className="p-4 bg-black/40 text-gold-500 rounded-2xl border border-gold-500/10 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <span className="text-green-500 text-xs font-bold flex items-center gap-1 bg-green-500/10 px-3 py-1 rounded-full">
                {stat.trend} <ArrowUpRight size={14}/>
              </span>
            </div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">{stat.label}</p>
            <h3 className="text-4xl font-bold text-white tracking-tight">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Advanced Charting */}
        <div className="lg:col-span-2 glass-card p-10 rounded-[3rem]">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">Tração Digital</h3>
              <p className="text-gray-500 text-sm">Crescimento de acessos e geração de leads.</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gold-500" />
                <span className="text-xs text-gray-400 font-bold uppercase">Views</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-xs text-gray-400 font-bold uppercase">Leads</span>
              </div>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#d4af37" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="name" stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #d4af37', borderRadius: '16px', color: '#fff' }}
                  itemStyle={{ color: '#d4af37' }}
                />
                <Area type="monotone" dataKey="views" stroke="#d4af37" strokeWidth={4} fillOpacity={1} fill="url(#colorViews)" />
                <Area type="monotone" dataKey="leads" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hot Vehicles List */}
        <div className="glass-card p-10 rounded-[3rem] overflow-hidden">
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-white mb-1">Top Interesse</h3>
            <p className="text-gray-500 text-sm">Veículos com maior termômetro.</p>
          </div>
          <div className="space-y-8">
            {vehicles.slice(0, 5).map((v, i) => (
              <div key={i} className="flex items-center gap-6 group cursor-pointer">
                <div className="w-20 h-14 rounded-2xl bg-black border border-white/5 overflow-hidden shrink-0 group-hover:border-gold-500/50 transition-all">
                  <img src={v.images?.[0] || 'https://via.placeholder.com/200'} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-lg font-bold text-white truncate group-hover:text-gold-500 transition-colors tracking-tight">{v.model}</p>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">{v.brand}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className={`text-[9px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest ${
                    v.thermometer === 'Forte' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 
                    v.thermometer === 'Médio' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
                  }`}>
                    {v.thermometer}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-5 bg-white/5 border border-white/5 rounded-2xl text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            Ver Relatório Completo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
