
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DB } from '../db';
import { Vehicle } from '../types';
import { Phone, ChevronLeft, Calendar, Gauge, FileText, Share2, CheckCircle } from 'lucide-react';

const VehicleDetail: React.FC = () => {
  const { id } = useParams();
  const [car, setCar] = useState<Vehicle | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    // Correctly handle the async call inside useEffect
    const loadVehicle = async () => {
      const vehicles = await DB.getVehicles();
      const found = vehicles.find(v => v.id === id);
      if (found) {
        setCar(found);
        // Track view
        const updatedVehicle = { ...found, views: found.views + 1 };
        await DB.saveVehicle(updatedVehicle);
      }
    };
    loadVehicle();
  }, [id]);

  if (!car) return <div className="p-20 text-center text-gold-500">Veículo não encontrado.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-gold-500 mb-8 hover:translate-x-1 transition-transform">
        <ChevronLeft size={20} /> Voltar para o estoque
      </Link>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-[16/9] rounded-3xl overflow-hidden border border-gold-500/20 bg-luxuryGray">
            <img src={car.images[activeImage]} className="w-full h-full object-cover" alt={car.model} />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {car.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`w-24 h-24 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${activeImage === idx ? 'border-gold-500' : 'border-transparent opacity-50'}`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-2 text-gold-500 font-bold uppercase tracking-[0.2em] text-sm mb-2">
              <div className="w-8 h-px bg-gold-500" /> {car.brand}
            </div>
            <h1 className="text-5xl font-serif font-bold text-white mb-2">{car.model}</h1>
            <p className="text-xl text-gray-400">{car.version}</p>
          </div>

          <div className="flex items-center justify-between p-6 rounded-2xl bg-gold-500 text-black">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider opacity-80">Valor de Venda</p>
              <p className="text-4xl font-bold">R$ {car.price.toLocaleString('pt-BR')}</p>
            </div>
            <button className="p-3 bg-black/10 rounded-full hover:bg-black/20 transition-all">
              <Share2 size={24} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-luxuryGray border border-white/5 flex items-center gap-4">
              <Calendar className="text-gold-500" />
              <div>
                <p className="text-xs text-gray-500">Ano</p>
                <p className="font-bold">{car.year}</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-luxuryGray border border-white/5 flex items-center gap-4">
              <Gauge className="text-gold-500" />
              <div>
                <p className="text-xs text-gray-500">KM</p>
                <p className="font-bold">{car.km.toLocaleString()} km</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-luxuryGray border border-white/5 space-y-4">
            <h3 className="font-bold flex items-center gap-2">
              <FileText className="text-gold-500" size={18} /> Descrição
            </h3>
            <p className="text-gray-400 leading-relaxed whitespace-pre-wrap">
              {car.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a 
              href={`https://wa.me/5511999999999?text=Olá, tenho interesse no ${car.model} ${car.year}`}
              target="_blank"
              className="flex-1 bg-green-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-all"
            >
              <Phone size={20} /> Conversar no WhatsApp
            </a>
            <button className="flex-1 border border-gold-500 text-gold-500 py-4 rounded-xl font-bold hover:bg-gold-500/10 transition-all flex items-center justify-center gap-2">
               Agendar Test Drive
            </button>
          </div>

          <div className="bg-gold-500/5 border border-gold-500/20 p-6 rounded-2xl">
            <h4 className="font-bold mb-4 flex items-center gap-2"><CheckCircle className="text-gold-500" size={18} /> Itens e Condições</h4>
            <div className="grid grid-cols-2 gap-y-3 gap-x-8 text-sm text-gray-400">
               <span>• Blindagem Nível III-A</span>
               <span>• Rodas Aro 21"</span>
               <span>• Interior Terracota</span>
               <span>• Teto Solar Panorâmico</span>
               <span>• Som Burmester</span>
               <span>• IPVA 2024 Pago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;
