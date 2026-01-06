
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { DB } from '../db';
import { Vehicle } from '../types';
import { Search, Filter, Fuel, Gauge, Calendar as CalIcon } from 'lucide-react';

const PublicShowcase: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setVehicles(DB.getVehicles().filter(v => v.status === 'active'));
  }, []);

  const filtered = vehicles.filter(v => 
    `${v.brand} ${v.model}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2070&auto=format&fit=crop" 
          alt="RL Imports Luxury Car" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105 animate-[pulse_15s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury via-transparent to-luxury" />
        
        <div className="relative text-center px-4 max-w-4xl z-10">
          <div className="flex justify-center mb-6">
            <span className="bg-gold-500/10 border border-gold-500/20 text-gold-500 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.4em] backdrop-blur-sm">
              Premium Automotive Group
            </span>
          </div>
          <h2 className="text-gold-500 font-serif text-xl mb-4 tracking-widest uppercase">Elegância em Movimento</h2>
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 leading-tight drop-shadow-2xl">
            Encontre seu próximo<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-700">veículo exclusivo</span>
          </h1>
          
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto bg-white/5 p-2 rounded-[2rem] backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex-1 flex items-center px-6 gap-3 bg-black/40 rounded-2xl border border-white/5">
              <Search className="text-gold-500" size={20} />
              <input 
                type="text" 
                placeholder="Qual marca ou modelo você procura?" 
                className="bg-transparent border-none focus:ring-0 text-white w-full py-5 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="bg-gold-500 text-black px-10 py-5 rounded-2xl font-bold hover:bg-gold-400 transition-all flex items-center justify-center gap-2 shadow-[0_10px_20px_rgba(212,175,55,0.3)] group">
              Filtrar Estoque <Filter size={18} className="group-hover:rotate-180 transition-transform duration-500" />
            </button>
          </div>
        </div>
      </section>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 mt-20">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 text-gold-500 mb-2">
              <div className="h-px w-8 bg-gold-500" />
              <span className="text-xs font-bold uppercase tracking-widest">Showroom</span>
            </div>
            <h2 className="text-4xl font-serif font-bold text-white">Destaques da RL Imports</h2>
            <p className="text-gray-500 mt-2">Curadoria exclusiva de veículos com procedência garantida</p>
          </div>
          <div className="bg-white/5 px-6 py-3 rounded-2xl border border-white/5 text-gray-400 text-sm font-medium">
            Mostrando <span className="text-gold-500 font-bold">{filtered.length}</span> exemplares únicos
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map(car => (
            <Link key={car.id} to={`/vehicle/${car.id}`} className="group relative bg-luxuryGray rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-3 shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={car.images[0]} 
                  alt={car.model} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury via-transparent to-transparent opacity-60" />
                <div className="absolute top-6 right-6 flex flex-col gap-2">
                   {car.tags.map(tag => (
                     <span key={tag} className="bg-gold-500 text-black text-[9px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                       {tag}
                     </span>
                   ))}
                </div>
                <div className="absolute bottom-6 left-6">
                   <span className="text-gold-500 font-bold uppercase tracking-[0.2em] text-[10px]">{car.brand}</span>
                   <h4 className="text-2xl font-serif font-bold text-white group-hover:text-gold-500 transition-colors">{car.model}</h4>
                </div>
              </div>

              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <div className="text-3xl font-bold text-white">
                    <span className="text-gold-500 text-sm align-top mr-1">R$</span>
                    {car.price.toLocaleString('pt-BR')}
                  </div>
                  <div className="w-10 h-10 rounded-full border border-gold-500/20 flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-black transition-all">
                    <CalIcon size={18} />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-6 text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                  <div className="flex flex-col items-center gap-2 bg-black/30 p-3 rounded-2xl border border-white/5">
                    <CalIcon size={14} className="text-gold-500/50" />
                    <span>{car.year}</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 bg-black/30 p-3 rounded-2xl border border-white/5">
                    <Gauge size={14} className="text-gold-500/50" />
                    <span>{car.km.toLocaleString()} KM</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 bg-black/30 p-3 rounded-2xl border border-white/5">
                    <Fuel size={14} className="text-gold-500/50" />
                    <span>AUT</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PublicShowcase;
