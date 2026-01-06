
import React, { useState, useEffect } from 'react';
import { DB } from '../../db';
import { 
  Users, Car, Eye, MousePointer2, TrendingUp, Clock, 
  MapPin, Calendar, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, LineChart, Line, Cell
} from 'recharts';

const Dashboard: React.FC = () => {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);

  useEffect(() => {
    setVehicles(DB.getVehicles());
    setLeads(DB.getLeads());
  }, []);

  const stats = [
    { label: 'Total Estoque', value: vehicles.length, icon: <Car />, trend: '+2' },
    { label: 'Novos Leads', value: leads.length, icon: <Users />, trend: '+12%' },
    { label: 'Visualizações', value: vehicles.reduce((acc, v) => acc + v.views, 0), icon: <Eye />, trend: '+45%' },
    { label: 'Cliques WhatsApp', value: vehicles.reduce((acc, v) => acc + v.clicks, 0), icon: <MousePointer2 />, trend: '+8%' },
  ];

  const chartData = [
    { name: 'Seg', views: 400, leads: 24 },
    { name: 'Ter', views: 300, leads: 13 },
    { name: 'Qua', views: 200, leads: 98 },
    { name: 'Qui', views: 278, leads: 39 },
    { name: 'Sex', views: 189, leads: 48 },
    { name: 'Sáb', views: 239, leads: 38 },
    { name: 'Dom', views: 349, leads: 43 },
  ];

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-luxuryGray p-6 rounded-2xl border border-white/5 hover:border-gold-500/20 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-gold-500/10 text-gold-500 rounded-xl">
                {stat.icon}
              </div>
              <span className={`text-sm font-bold flex items-center gap-1 ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                {stat.trend} {stat.trend.startsWith('+') ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-luxuryGray p-8 rounded-3xl border border-white/5">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2"><TrendingUp className="text-gold-500" /> Performance Semanal</h3>
            <select className="bg-black border border-white/10 rounded-lg px-3 py-1 text-sm text-gray-400">
              <option>Últimos 7 dias</option>
              <option>Último mês</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #d4af37', borderRadius: '12px' }}
                  itemStyle={{ color: '#d4af37' }}
                />
                <Line type="monotone" dataKey="views" stroke="#d4af37" strokeWidth={3} dot={{ fill: '#d4af37', r: 6 }} />
                <Line type="monotone" dataKey="leads" stroke="#ffffff" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales Thermometer List */}
        <div className="bg-luxuryGray p-8 rounded-3xl border border-white/5 overflow-hidden">
          <h3 className="text-xl font-bold text-white mb-6">Termômetro de Vendas</h3>
          <div className="space-y-6">
            {vehicles.slice(0, 5).map((v, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-black border border-white/10 overflow-hidden shrink-0">
                  <img src={v.images[0]} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate">{v.model}</p>
                  <p className="text-xs text-gray-500">{v.year}</p>
                </div>
                <div className="text-right">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                    v.thermometer === 'Forte' ? 'bg-green-500/10 text-green-500' : 
                    v.thermometer === 'Médio' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-red-500/10 text-red-500'
                  }`}>
                    {v.thermometer}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-luxuryGray p-6 rounded-2xl border border-white/5 flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl"><Clock /></div>
          <div>
            <p className="text-xs text-gray-500">Tempo Médio Venda</p>
            <p className="font-bold text-white">14 dias</p>
          </div>
        </div>
        <div className="bg-luxuryGray p-6 rounded-2xl border border-white/5 flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl"><MapPin /></div>
          <div>
            <p className="text-xs text-gray-500">Cidade Top Leads</p>
            <p className="font-bold text-white">São Paulo</p>
          </div>
        </div>
        <div className="bg-luxuryGray p-6 rounded-2xl border border-white/5 flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl"><Calendar /></div>
          <div>
            <p className="text-xs text-gray-500">Pico de Acesso</p>
            <p className="font-bold text-white">Seg, 20h</p>
          </div>
        </div>
        <div className="bg-luxuryGray p-6 rounded-2xl border border-white/5 flex items-center gap-4">
          <div className="p-3 bg-pink-500/10 text-pink-500 rounded-xl"><TrendingUp /></div>
          <div>
            <p className="text-xs text-gray-500">Conversão Geral</p>
            <p className="font-bold text-white">3.2%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
