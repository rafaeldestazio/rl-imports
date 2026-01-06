
import React, { useState, useEffect, useRef } from 'react';
import { DB } from '../../db';
import { Vehicle, Thermometer } from '../../types';
import { 
  Plus, Search, Edit2, Trash2, Eye, ExternalLink, 
  Sparkles, Wand2, DollarSign, Car, X, Upload, Camera, ImageIcon
} from 'lucide-react';
import { getPriceInsights, generateCarDescription } from '../../services/gemini';

const Inventory: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoadingIA, setIsLoadingIA] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [newCar, setNewCar] = useState<Partial<Vehicle>>({
    brand: '', model: '', version: '', year: 2024, price: 0, km: 0, description: '', images: [], tags: []
  });

  const [aiInsights, setAiInsights] = useState<any>(null);

  useEffect(() => {
    setVehicles(DB.getVehicles());
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setIsUploading(true);
    const newImages: string[] = [];
    const fileList = Array.from(files) as File[];

    let processedCount = 0;
    fileList.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          newImages.push(reader.result);
        }
        processedCount++;
        if (processedCount === fileList.length) {
          setNewCar(prev => ({
            ...prev,
            images: [...(prev.images || []), ...newImages].slice(0, 10) // Limite de 10 fotos
          }));
          setIsUploading(false);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setNewCar(prev => ({
      ...prev,
      images: (prev.images || []).filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    if (!newCar.brand || !newCar.model || (newCar.images?.length === 0)) {
      alert("Por favor, preencha marca, modelo e adicione pelo menos uma foto.");
      return;
    }

    const updated = [...vehicles, {
      ...newCar,
      id: Math.random().toString(36).substr(2, 9),
      status: 'active',
      views: 0,
      clicks: 0,
      thermometer: Thermometer.MEDIUM,
      createdAt: new Date().toISOString(),
      tags: newCar.tags || []
    } as Vehicle];
    
    setVehicles(updated);
    DB.saveVehicles(updated);
    setIsModalOpen(false);
    // Reset form
    setNewCar({ brand: '', model: '', version: '', year: 2024, price: 0, km: 0, description: '', images: [], tags: [] });
    setAiInsights(null);
  };

  const handleIAInsights = async () => {
    if (!newCar.brand || !newCar.model || !newCar.price) return;
    setIsLoadingIA(true);
    const insights = await getPriceInsights(newCar.brand, newCar.model, newCar.year!, newCar.price!);
    setAiInsights(insights);
    setIsLoadingIA(false);
  };

  const handleIADesc = async () => {
    if (!newCar.brand || !newCar.model) return;
    setIsLoadingIA(true);
    const desc = await generateCarDescription(newCar.brand, newCar.model, newCar.version || '', newCar.year!, newCar.km!);
    if (desc) {
      setNewCar(prev => ({ ...prev, description: desc.descricao }));
    }
    setIsLoadingIA(false);
  };

  const filtered = vehicles.filter(v => 
    `${v.brand} ${v.model}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Buscar no estoque..." 
            className="w-full bg-luxuryGray border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:border-gold-500 outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-gold-500 text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gold-400 transition-all shadow-[0_10px_20px_rgba(212,175,55,0.2)]"
        >
          <Plus size={20} /> Novo Veículo
        </button>
      </div>

      <div className="bg-luxuryGray rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-black/50 text-gray-400 text-[10px] uppercase tracking-[0.2em]">
              <th className="px-6 py-5">Veículo</th>
              <th className="px-6 py-5">Ano/KM</th>
              <th className="px-6 py-5">Preço</th>
              <th className="px-6 py-5">Métricas</th>
              <th className="px-6 py-5">Status</th>
              <th className="px-6 py-5 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map(car => (
              <tr key={car.id} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <img src={car.images[0]} className="w-20 h-14 object-cover rounded-xl border border-white/10 group-hover:border-gold-500/50 transition-all" />
                    <div>
                      <p className="font-bold text-white group-hover:text-gold-500 transition-colors">{car.brand} {car.model}</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">{car.version}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-white font-medium">{car.year}</p>
                  <p className="text-xs text-gray-500">{car.km.toLocaleString()} km</p>
                </td>
                <td className="px-6 py-4">
                  <p className="font-bold text-gold-500">R$ {car.price.toLocaleString('pt-BR')}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-4 text-gray-400">
                    <span className="flex items-center gap-1.5 text-xs bg-black/40 px-2 py-1 rounded-lg"><Eye size={14} className="text-gold-500/50"/> {car.views}</span>
                    <span className="flex items-center gap-1.5 text-xs bg-black/40 px-2 py-1 rounded-lg"><DollarSign size={14} className="text-green-500/50"/> {car.clicks}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter ${car.status === 'active' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                    {car.status === 'active' ? 'Em estoque' : 'Vendido'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="p-2 text-gray-400 hover:text-gold-500 hover:bg-gold-500/10 rounded-lg transition-all"><Edit2 size={18}/></button>
                  <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-luxuryGray w-full max-w-5xl max-h-[95vh] overflow-y-auto rounded-[2.5rem] border border-gold-500/30 p-10 shadow-[0_0_100px_rgba(212,175,55,0.1)]">
            <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
              <h2 className="text-3xl font-serif font-bold text-white flex items-center gap-4">
                <div className="p-3 bg-gold-500 text-black rounded-2xl"><Car size={28} /></div>
                Novo Veículo Premium
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-3 hover:bg-white/5 rounded-full text-gray-500 hover:text-white transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-8">
                {/* Basic Info Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Marca</label>
                    <input 
                      className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-gold-500 transition-all"
                      placeholder="Ex: Porsche"
                      value={newCar.brand}
                      onChange={e => setNewCar({...newCar, brand: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Modelo</label>
                    <input 
                      className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-gold-500 transition-all"
                      placeholder="Ex: Cayenne Coupé"
                      value={newCar.model}
                      onChange={e => setNewCar({...newCar, model: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Versão / Pacote</label>
                    <input 
                      className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-gold-500 transition-all"
                      placeholder="Ex: E-Hybrid Platinum Edition"
                      value={newCar.version}
                      onChange={e => setNewCar({...newCar, version: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Ano</label>
                      <input 
                        type="number" 
                        className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-gold-500 transition-all"
                        value={newCar.year}
                        onChange={e => setNewCar({...newCar, year: Number(e.target.value)})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">KM</label>
                      <input 
                        type="number" 
                        className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-gold-500 transition-all"
                        value={newCar.km}
                        onChange={e => setNewCar({...newCar, km: Number(e.target.value)})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1 text-gold-500">Preço Sugerido (R$)</label>
                    <input 
                      type="number" 
                      className="w-full bg-black border border-gold-500/20 rounded-2xl px-6 py-4 text-gold-500 font-bold outline-none focus:border-gold-500 transition-all text-lg"
                      placeholder="0,00"
                      value={newCar.price || ''}
                      onChange={e => setNewCar({...newCar, price: Number(e.target.value)})}
                    />
                  </div>
                </div>

                {/* Description and IA */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Descrição do Anúncio</label>
                    <button 
                      onClick={handleIADesc}
                      disabled={isLoadingIA}
                      className="text-[10px] font-bold text-gold-500 flex items-center gap-2 hover:bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/20 transition-all disabled:opacity-50"
                    >
                      <Sparkles size={12} /> {isLoadingIA ? 'Processando...' : 'Gerar com IA'}
                    </button>
                  </div>
                  <textarea 
                    rows={6}
                    value={newCar.description}
                    onChange={e => setNewCar({...newCar, description: e.target.value})}
                    className="w-full bg-black border border-white/10 rounded-[2rem] px-8 py-6 text-white outline-none focus:border-gold-500 resize-none text-sm leading-relaxed"
                    placeholder="Destaque os diferenciais, opcionais e histórico do veículo..."
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-8">
                {/* Image Upload Area */}
                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Galeria de Fotos (Max 10)</label>
                  
                  <div className="space-y-6">
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-gold-500/20 rounded-[2.5rem] p-12 flex flex-col items-center justify-center cursor-pointer hover:bg-gold-500/5 transition-all group relative overflow-hidden bg-black/20"
                    >
                      <input 
                        type="file" 
                        multiple 
                        accept="image/*" 
                        className="hidden" 
                        ref={fileInputRef}
                        onChange={handleFileChange}
                      />
                      <div className="w-20 h-20 bg-gold-500/10 text-gold-500 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(212,175,55,0.1)]">
                        {isUploading ? <Sparkles className="animate-pulse" size={32} /> : <Camera size={32} />}
                      </div>
                      <p className="text-white font-bold text-lg">Adicionar Imagens</p>
                      <p className="text-xs text-gray-500 mt-2 text-center max-w-[200px]">Arraste fotos ou clique para navegar nos seus arquivos</p>
                    </div>

                    {newCar.images && newCar.images.length > 0 && (
                      <div className="grid grid-cols-3 gap-3">
                        {newCar.images.map((img, idx) => (
                          <div key={idx} className="relative aspect-video rounded-xl overflow-hidden border border-white/10 group shadow-lg">
                            <img src={img} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <button 
                                type="button"
                                onClick={(e) => { e.stopPropagation(); removeImage(idx); }}
                                className="p-2 bg-red-500 text-white rounded-full hover:scale-110 transition-transform"
                              >
                                <X size={16} />
                              </button>
                            </div>
                            {idx === 0 && (
                              <div className="absolute top-1 left-1 bg-gold-500 text-black text-[8px] font-bold px-2 py-0.5 rounded-full uppercase">Capa</div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* IA Insights Widget */}
                <div className="space-y-4">
                  <button 
                    onClick={handleIAInsights}
                    disabled={isLoadingIA || !newCar.brand}
                    className="w-full bg-white/5 text-gold-500 border border-gold-500/30 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gold-500/10 transition-all disabled:opacity-30 group"
                  >
                    <Wand2 size={20} className="group-hover:rotate-12 transition-transform" /> 
                    {isLoadingIA ? 'Consultando Mercado...' : 'Analisar Preço com IA'}
                  </button>

                  {aiInsights && (
                    <div className="bg-gradient-to-br from-gold-500/20 to-transparent border border-gold-500/30 p-8 rounded-[2rem] text-sm animate-in slide-in-from-right-4 duration-500">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-gold-500 text-black rounded-lg"><Sparkles size={16}/></div>
                        <h4 className="font-bold text-white uppercase tracking-widest text-xs">Relatório do Valorizador</h4>
                      </div>
                      <div className="grid grid-cols-2 gap-6 mb-6">
                         <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                           <span className="text-gray-500 text-[10px] block mb-1">Preço Médio</span>
                           <span className="text-white font-bold">R$ {aiInsights.precoMedio.toLocaleString()}</span>
                         </div>
                         <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                           <span className="text-gray-500 text-[10px] block mb-1">Chance de Venda</span>
                           <span className="text-gold-500 font-bold">{aiInsights.probabilidadeVenda}%</span>
                         </div>
                      </div>
                      <p className="text-gray-300 leading-relaxed italic text-center px-4">"{aiInsights.insight}"</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-16 flex flex-col sm:flex-row gap-4 border-t border-white/5 pt-10">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-5 text-gray-500 font-bold border border-white/10 rounded-2xl hover:bg-white/5 hover:text-white transition-all order-2 sm:order-1"
              >
                Descartar
              </button>
              <button 
                onClick={handleSave}
                className="flex-[2] bg-gold-500 text-black py-5 px-12 rounded-2xl font-bold text-xl hover:bg-gold-400 transition-all shadow-[0_20px_40px_rgba(212,175,55,0.25)] flex items-center justify-center gap-3 order-1 sm:order-2"
              >
                Publicar no Estoque <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Simple internal icon for adding tags/more content if needed later
const ChevronRight = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
);

export default Inventory;
