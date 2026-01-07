
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { DB } from '../db';
import { Vehicle } from '../types';
import { Search, Filter, Fuel, Gauge, Calendar as CalIcon, ArrowRight, MessageCircle } from 'lucide-react';

const PublicShowcase: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVehicles = async () => {
      setLoading(true);
      try {
        const data = await DB.getVehicles();
        setVehicles(data.filter(v => v.status === 'active'));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadVehicles();
  }, []);

  const filtered = vehicles.filter(v => 
    `${v.brand} ${v.model}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pb-20 bg-luxury">
      {/* Hero Section - Ultra Luxury */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop" 
            alt="RL Imports Luxury Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury via-transparent to-luxury" />
        </div>
        
        <div className="relative text-center px-4 max-w-5xl z-10 flex flex-col items-center">
          <div className="fade-in mb-8">
            <span className="bg-gold-500/10 border border-gold-500/20 text-gold-500 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-[0.5em] backdrop-blur-md">
              The Art of Performance
            </span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-serif font-bold mb-6 leading-none tracking-tight fade-in" style={{ animationDelay: '0.2s' }}>
            RL <span className="gold-gradient">IMPORTS</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-2xl mb-12 max-w-2xl font-light tracking-wide fade-in" style={{ animationDelay: '0.4s' }}>
            Elevando o padrão automotivo com exclusividade, sofisticação e procedência absoluta.
          </p>
          
          <div className="w-full max-w-3xl glass-card p-2 rounded-[2.5rem] flex flex-col md:flex-row gap-2 fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="flex-1 flex items-center px-8 gap-4 bg-black/40 rounded-[2rem] border border-white/5">
              <Search className="text-gold-500" size={24} />
              <input 
                type="text" 
                placeholder="Qual obra de arte você procura hoje?" 
                className="bg-transparent border-none focus:ring-0 text-white w-full py-6 text-base placeholder:text-gray-600"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="bg-gold-500 text-black px-12 py-6 rounded-[2rem] font-bold hover:bg-gold-400 transition-all flex items-center justify-center gap-3 shadow-[0_10px_40px_rgba(212,175,55,0.4)] group active:scale-95">
              Explorar <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Floating elements for "World Class" feel */}
        <div className="absolute bottom-10 left-10 hidden lg:block animate-float">
          <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center text-black font-bold">911</div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Destaque</p>
              <p className="font-serif font-bold">Porsche Carrera S</p>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom Grid */}
      <div className="max-w-7xl mx-auto px-4 mt-32" id="inventory">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="max-w-xl">
            <div className="flex items-center gap-4 text-gold-500 mb-4">
              <div className="h-px w-12 bg-gold-500" />
              <span className="text-xs font-bold uppercase tracking-[0.4em]">Curated Collection</span>
            </div>
            <h2 className="text-5xl font-serif font-bold text-white mb-4">Nosso Showroom</h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Cada exemplar em nosso estoque é rigorosamente selecionado, passando por uma inspeção de 150 pontos para garantir o estado de zero km.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="p-4 bg-white/5 border border-white/10 rounded-2xl text-gold-500 hover:bg-gold-500/10 transition-all">
              <Filter size={24} />
            </button>
            <div className="bg-white/5 px-8 py-4 rounded-2xl border border-white/5 flex items-center gap-3">
              <span className="text-gold-500 font-bold text-xl">{loading ? '...' : filtered.length}</span>
              <span className="text-gray-500 text-sm font-bold uppercase tracking-widest">Exemplares</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1,2,3].map(i => (
              <div key={i} className="aspect-[4/5] bg-white/5 rounded-[3rem] animate-pulse-slow"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filtered.map((car, idx) => (
              <Link 
                key={car.id} 
                to={`/vehicle/${car.id}`} 
                className="group relative bg-luxuryGray rounded-[3rem] overflow-hidden border border-white/5 hover:border-gold-500/40 transition-all duration-700 hover:-translate-y-4 shadow-2xl flex flex-col"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img 
                    src={car.images[0] || 'https://via.placeholder.com/800x1000'} 
                    alt={car.model} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury via-transparent to-transparent opacity-80" />
                  
                  {/* Status Badges */}
                  <div className="absolute top-8 right-8 flex flex-col gap-3">
                    {(car.tags || []).slice(0, 1).map(tag => (
                      <span key={tag} className="bg-gold-500 text-black text-[10px] font-bold px-6 py-2 rounded-full uppercase tracking-widest shadow-xl">
                        {tag}
                      </span>
                    ))}
                    <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-6 py-2 rounded-full uppercase tracking-widest border border-white/10">
                      {car.year}
                    </span>
                  </div>

                  {/* Info Overlay */}
                  <div className="absolute bottom-10 left-10 right-10">
                    <p className="text-gold-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-2">{car.brand}</p>
                    <h4 className="text-3xl font-serif font-bold text-white mb-6 group-hover:text-gold-500 transition-colors leading-tight">
                      {car.model}
                    </h4>
                    
                    <div className="flex justify-between items-center pt-8 border-t border-white/10">
                      <div className="text-2xl font-bold text-white">
                        <span className="text-gold-500 text-sm align-top mr-1">R$</span>
                        {car.price.toLocaleString('pt-BR')}
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Gauge size={16} className="text-gold-500" />
                        <span className="text-xs font-bold">{car.km.toLocaleString()} KM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Luxury Footer Section CTA */}
      <section className="max-w-7xl mx-auto px-4 mt-40">
        <div className="glass-card rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden group">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl group-hover:bg-gold-500/20 transition-all duration-1000" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Deseja vender seu exclusivo?</h2>
            <p className="text-gray-400 text-xl mb-12 leading-relaxed">
              Valorizamos veículos de procedência com as melhores condições de mercado. Receba uma proposta em tempo real.
            </p>
            <Link 
              to="/sell" 
              className="inline-flex items-center gap-4 bg-white text-black px-12 py-6 rounded-[2.5rem] font-bold text-lg hover:bg-gold-500 transition-all hover:scale-105 active:scale-95"
            >
              Venda Agora <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp for High Conversion */}
      <a 
        href="https://wa.me/5511999999999" 
        className="fixed bottom-10 right-10 z-[120] bg-green-600 text-white p-5 rounded-full shadow-[0_10px_40px_rgba(22,163,74,0.4)] hover:scale-110 active:scale-90 transition-all animate-bounce"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
};

export default PublicShowcase;
