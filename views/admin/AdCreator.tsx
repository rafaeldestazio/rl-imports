
import React, { useState, useEffect } from 'react';
import { DB } from '../../db';
import { Vehicle } from '../../types';
import { Share2, Download, Instagram, Camera, Smartphone, QrCode } from 'lucide-react';

const AdCreator: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedCar, setSelectedCar] = useState<Vehicle | null>(null);

  useEffect(() => {
    // Correctly await the async getVehicles call
    const loadData = async () => {
      const v = await DB.getVehicles();
      setVehicles(v);
      if (v.length > 0) setSelectedCar(v[0]);
    };
    loadData();
  }, []);

  if (!selectedCar) return null;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Criador Automático de Anúncios</h2>
          <p className="text-gray-400">Gere artes premium com um clique</p>
        </div>
        <div className="flex gap-4">
           <select 
            className="bg-luxuryGray border border-gold-500/30 rounded-xl px-4 py-3 text-white outline-none"
            onChange={(e) => setSelectedCar(vehicles.find(v => v.id === e.target.value) || null)}
          >
            {vehicles.map(v => <option key={v.id} value={v.id}>{v.model} ({v.year})</option>)}
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Banner 1080x1080 */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-gold-500 flex items-center gap-2 uppercase tracking-widest text-sm">
              <Instagram size={18} /> Feed (1080x1080)
            </h3>
            <button className="text-xs text-gray-500 hover:text-white flex items-center gap-1">
              <Download size={14} /> Baixar PNG
            </button>
          </div>
          <div className="aspect-square bg-black border border-white/10 rounded-2xl relative overflow-hidden flex flex-col">
             <div className="flex-1 relative">
                <img src={selectedCar.images[0]} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
                
                <div className="absolute top-4 left-4 p-2 bg-gold-500 rounded-lg font-serif font-bold text-black text-xs">
                  RL IMPORTS
                </div>
                
                <div className="absolute bottom-6 left-6 right-6">
                   <h2 className="text-gold-500 font-bold text-xs uppercase tracking-widest mb-1">{selectedCar.brand}</h2>
                   <h1 className="text-4xl font-serif font-bold text-white mb-2">{selectedCar.model}</h1>
                   <div className="flex items-center gap-4 text-xs text-gray-300">
                     <span>{selectedCar.year}</span>
                     <span>•</span>
                     <span>{selectedCar.km.toLocaleString()} KM</span>
                   </div>
                </div>
                
                <div className="absolute bottom-6 right-6 bg-white p-1 rounded-lg">
                  <div className="w-12 h-12 flex items-center justify-center text-black font-bold text-[8px] border border-black text-center leading-none">
                    QR<br/>SITE
                  </div>
                </div>
             </div>
             <div className="p-4 bg-gold-500 flex justify-between items-center">
               <span className="text-black font-bold text-xl uppercase tracking-tighter">Oferta Exclusiva</span>
               <span className="text-black font-bold text-lg">R$ {selectedCar.price.toLocaleString()}</span>
             </div>
          </div>
        </div>

        {/* Story 1080x1920 */}
        <div className="space-y-4">
           <div className="flex justify-between items-center">
            <h3 className="font-bold text-gold-500 flex items-center gap-2 uppercase tracking-widest text-sm">
              <Smartphone size={18} /> Stories (1080x1920)
            </h3>
            <button className="text-xs text-gray-500 hover:text-white flex items-center gap-1">
              <Download size={14} /> Baixar PNG
            </button>
          </div>
          <div className="aspect-[9/16] max-h-[600px] mx-auto bg-black border border-white/10 rounded-3xl relative overflow-hidden flex flex-col">
             <img src={selectedCar.images[0]} className="absolute inset-0 w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
             
             <div className="relative p-8 h-full flex flex-col justify-between items-center text-center">
                <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 inline-block">
                   <h3 className="font-serif text-gold-500 text-2xl font-bold">RL IMPORTS</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-gold-500 uppercase tracking-widest font-bold mb-2">Disponível</h4>
                    <h2 className="text-5xl font-serif font-bold text-white">{selectedCar.model}</h2>
                    <p className="text-xl text-gray-300 mt-2">{selectedCar.version}</p>
                  </div>
                  
                  <div className="bg-gold-500 text-black py-3 px-8 rounded-full font-bold text-2xl inline-block">
                    R$ {selectedCar.price.toLocaleString()}
                  </div>
                  
                  <div className="pt-8">
                    <div className="bg-white p-3 rounded-2xl inline-block mb-2">
                       <div className="w-16 h-16 border-4 border-black flex items-center justify-center font-bold text-black text-[10px]">QR CODE</div>
                    </div>
                    <p className="text-white text-xs font-bold uppercase tracking-widest">Acesse no site</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="bg-gold-500/10 border border-gold-500/20 p-8 rounded-3xl text-center">
        <h3 className="text-xl font-bold text-white mb-2">Vídeo Automático</h3>
        <p className="text-gray-400 mb-6">Criar Reels/TikTok com trilha sonora e transições de fotos</p>
        <button className="bg-gold-500 text-black px-12 py-4 rounded-xl font-bold hover:bg-gold-400 transition-all flex items-center gap-2 mx-auto">
          <Camera size={20} /> Gerar Vídeo 4K
        </button>
      </div>
    </div>
  );
};

export default AdCreator;
