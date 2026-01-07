
import React, { useState, useEffect, useRef } from 'react';
import { DB } from '../../db';
import { Vehicle, Thermometer } from '../../types';
import { 
  Plus, Search, Edit2, Trash2, Eye, Car, X, Camera, ChevronRight, Loader2, Sparkles
} from 'lucide-react';

const Inventory: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [newCar, setNewCar] = useState<Partial<Vehicle>>({
    brand: '', model: '', version: '', year: 2024, price: 0, km: 0, description: '', images: [], tags: []
  });

  const loadVehicles = async () => {
    try {
      const data = await DB.getVehicles();
      setVehicles(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 1200;
          const MAX_HEIGHT = 900;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.6);
          resolve(dataUrl);
        };
      };
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const fileList = Array.from(files) as File[];
    const compressedImages: string[] = [];

    try {
      for (const file of fileList) {
        const compressed = await compressImage(file);
        compressedImages.push(compressed);
      }
      setNewCar(prev => ({
        ...prev,
        images: [...(prev.images || []), ...compressedImages].slice(0, 15)
      }));
    } catch (err) {
      alert("Erro ao processar imagens.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSave = async () => {
    if (!newCar.brand || !newCar.model || (newCar.images?.length || 0) === 0) {
      alert("Preencha Marca, Modelo e adicione ao menos 1 foto.");
      return;
    }

    setIsSaving(true);
    try {
      const vehicleToSave: Vehicle = {
        id: newCar.id || window.crypto.randomUUID(),
        brand: newCar.brand!,
        model: newCar.model!,
        version: newCar.version || '',
        year: Number(newCar.year) || 2024,
        price: Number(newCar.price) || 0,
        km: Number(newCar.km) || 0,
        description: newCar.description || '',
        images: newCar.images || [],
        status: newCar.status || 'active',
        views: newCar.views || 0,
        clicks: newCar.clicks || 0,
        thermometer: newCar.thermometer || Thermometer.MEDIUM,
        createdAt: newCar.createdAt || new Date().toISOString(),
        tags: newCar.tags || []
      };

      await DB.saveVehicle(vehicleToSave);
      await loadVehicles();
      setIsModalOpen(false);
      setNewCar({ brand: '', model: '', version: '', year: 2024, price: 0, km: 0, description: '', images: [], tags: [] });
    } catch (error: any) {
      alert(`Erro: ${error.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const filtered = vehicles.filter(v => 
    `${v.brand} ${v.model}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 fade-in">
      {/* List Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="relative w-full md:w-[450px]">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <input 
            type="text" 
            placeholder="Pesquisar por marca, modelo ou ano..." 
            className="w-full bg-luxuryGray border border-white/5 rounded-3xl py-6 pl-16 pr-6 focus:border-gold-500 outline-none transition-all placeholder:text-gray-600"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => {
            setNewCar({ brand: '', model: '', version: '', year: 2024, price: 0, km: 0, description: '', images: [], tags: [] });
            setIsModalOpen(true);
          }}
          className="w-full md:w-auto bg-gold-500 text-black px-12 py-6 rounded-3xl font-bold flex items-center justify-center gap-3 hover:bg-gold-400 shadow-xl shadow-gold-500/20 active:scale-95 transition-all"
        >
          <Plus size={24} /> Publicar Carro
        </button>
      </div>

      {/* Professional Data Table */}
      <div className="glass-card rounded-[3rem] border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-black/40 text-gray-500 text-[10px] uppercase tracking-[0.4em]">
                <th className="px-10 py-8">Identificação</th>
                <th className="px-10 py-8">Especificações</th>
                <th className="px-10 py-8">Valorização</th>
                <th className="px-10 py-8 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map(car => (
                <tr key={car.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-6">
                      <div className="w-24 h-16 rounded-2xl overflow-hidden border border-white/10 shrink-0 shadow-lg">
                        <img src={car.images[0] || 'https://via.placeholder.com/200'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>
                      <div>
                        <p className="font-bold text-white text-lg group-hover:text-gold-500 transition-colors">{car.brand} {car.model}</p>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{car.version}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-8">
                       <div>
                         <p className="text-white font-bold">{car.year}</p>
                         <p className="text-[10px] text-gray-600 uppercase font-bold">Ano</p>
                       </div>
                       <div>
                         <p className="text-white font-bold">{car.km.toLocaleString()} KM</p>
                         <p className="text-[10px] text-gray-600 uppercase font-bold">Rodagem</p>
                       </div>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <p className="font-bold text-gold-500 text-xl tracking-tight">R$ {car.price.toLocaleString('pt-BR')}</p>
                    <div className="flex items-center gap-2 mt-1">
                       <span className={`w-1.5 h-1.5 rounded-full ${car.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`} />
                       <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{car.status === 'active' ? 'Ativo' : 'Pausado'}</span>
                    </div>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <div className="flex justify-end gap-3">
                      <button onClick={() => { setNewCar(car); setIsModalOpen(true); }} className="p-4 text-gray-500 hover:text-gold-500 bg-white/5 rounded-2xl hover:bg-gold-500/10 transition-all"><Edit2 size={20}/></button>
                      <button onClick={async () => { if(confirm("Remover veículo?")) { await DB.deleteVehicle(car.id); loadVehicles(); } }} className="p-4 text-gray-500 hover:text-red-500 bg-white/5 rounded-2xl hover:bg-red-500/10 transition-all"><Trash2 size={20}/></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-10 py-32 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <Car className="text-gray-800" size={64} />
                      <p className="text-gray-600 font-serif text-xl italic">Nenhum veículo encontrado no momento.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Luxury Editor Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-luxuryGray w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-[4rem] border border-gold-500/20 p-12 md:p-20 shadow-[0_0_100px_rgba(212,175,55,0.1)] relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-10 right-10 p-4 text-gray-500 hover:text-white transition-colors bg-white/5 rounded-full"><X size={32} /></button>
            
            <div className="mb-16">
              <div className="flex items-center gap-4 text-gold-500 mb-2">
                <Sparkles size={24} />
                <span className="text-xs font-bold uppercase tracking-[0.5em]">Curadoria Digital</span>
              </div>
              <h2 className="text-5xl font-serif font-bold text-white leading-tight">
                {newCar.id ? 'Editar Exemplar' : 'Publicar Novo Exemplar'}
              </h2>
            </div>

            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-7 space-y-12">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gold-500/60 uppercase tracking-widest ml-2">Marca</label>
                    <input className="w-full bg-black border border-white/10 rounded-3xl px-8 py-5 text-white outline-none focus:border-gold-500 text-lg transition-all" placeholder="Ex: Porsche" value={newCar.brand} onChange={e => setNewCar({...newCar, brand: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gold-500/60 uppercase tracking-widest ml-2">Modelo</label>
                    <input className="w-full bg-black border border-white/10 rounded-3xl px-8 py-5 text-white outline-none focus:border-gold-500 text-lg transition-all" placeholder="Ex: 911 Carrera S" value={newCar.model} onChange={e => setNewCar({...newCar, model: e.target.value})} />
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="text-xs font-bold text-gold-500/60 uppercase tracking-widest ml-2">Versão / Detalhes</label>
                    <input className="w-full bg-black border border-white/10 rounded-3xl px-8 py-5 text-white outline-none focus:border-gold-500 transition-all" placeholder="Ex: Pack Carbon / Rodas RS Spyder" value={newCar.version} onChange={e => setNewCar({...newCar, version: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gold-500/60 uppercase tracking-widest ml-2">Ano Fabricação</label>
                    <input type="number" className="w-full bg-black border border-white/10 rounded-3xl px-8 py-5 text-white outline-none focus:border-gold-500" value={newCar.year} onChange={e => setNewCar({...newCar, year: Number(e.target.value)})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gold-500/60 uppercase tracking-widest ml-2">KM Atual</label>
                    <input type="number" className="w-full bg-black border border-white/10 rounded-3xl px-8 py-5 text-white outline-none focus:border-gold-500" value={newCar.km} onChange={e => setNewCar({...newCar, km: Number(e.target.value)})} />
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="text-xs font-bold text-gold-500/60 uppercase tracking-widest ml-2">Valor de Venda (R$)</label>
                    <input type="number" className="w-full bg-black border border-gold-500/30 rounded-3xl px-8 py-6 text-gold-500 font-bold outline-none text-3xl tracking-tight transition-all" value={newCar.price || ''} onChange={e => setNewCar({...newCar, price: Number(e.target.value)})} />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gold-500/60 uppercase tracking-widest ml-2">Narrativa Técnica</label>
                  <textarea rows={6} className="w-full bg-black border border-white/10 rounded-[2.5rem] px-10 py-8 text-white outline-none focus:border-gold-500 leading-relaxed transition-all" placeholder="Descreva a alma deste veículo..." value={newCar.description} onChange={e => setNewCar({...newCar, description: e.target.value})} />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-10">
                <div className="space-y-6">
                  <label className="text-xs font-bold text-gold-500/60 uppercase tracking-widest ml-2">Galeria de Imagens</label>
                  <div 
                    onClick={() => !isUploading && fileInputRef.current?.click()}
                    className={`border-2 border-dashed ${isUploading ? 'border-gold-500 animate-pulse' : 'border-gold-500/20'} rounded-[3rem] p-16 flex flex-col items-center justify-center cursor-pointer hover:bg-gold-500/5 transition-all bg-black/40 group overflow-hidden relative`}
                  >
                    <input type="file" multiple accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
                    <Camera size={48} className="text-gold-500 mb-6 group-hover:scale-110 transition-transform" />
                    <p className="text-white font-bold text-xl">{isUploading ? 'Otimizando...' : 'Adicionar Fotos'}</p>
                    <p className="text-xs text-gray-500 mt-2">Arraste ou clique para selecionar</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {newCar.images?.map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 group shadow-lg">
                      <img src={img} className="w-full h-full object-cover" />
                      <button onClick={() => setNewCar(prev => ({ ...prev, images: prev.images?.filter((_, i) => i !== idx) }))} className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity font-bold uppercase text-[10px] tracking-widest">Remover</button>
                    </div>
                  ))}
                  {(!newCar.images || newCar.images.length === 0) && (
                    <div className="col-span-3 h-32 flex items-center justify-center border border-white/5 rounded-3xl text-gray-700 font-serif italic">Nenhuma foto adicionada.</div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-20 pt-16 border-t border-white/5 flex flex-col sm:flex-row gap-6">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-6 text-gray-500 font-bold border border-white/5 rounded-3xl hover:text-white transition-all text-lg">Descartar</button>
              <button 
                onClick={handleSave} 
                disabled={isSaving || isUploading}
                className="flex-[2] bg-gold-500 text-black py-6 rounded-3xl font-bold text-2xl hover:bg-gold-400 transition-all flex items-center justify-center gap-4 shadow-2xl shadow-gold-500/20 disabled:opacity-50"
              >
                {isSaving ? <Loader2 className="animate-spin" /> : <><Sparkles size={24}/> Publicar Agora <ChevronRight size={24} /></>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
