import React, { useState, useRef } from 'react';
import { DB } from '../db';
import { CRMStatus } from '../types';
import { 
  Car, User, Mail, Phone, Gauge, Calendar, 
  DollarSign, CheckCircle, Send, ShieldCheck, 
  Sparkles, Camera, Upload, X, Image as ImageIcon
} from 'lucide-react';

const SellYourCar: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    brand: '',
    model: '',
    year: '',
    km: '',
    expectedPrice: '',
    description: ''
  });

  const [images, setImages] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setIsUploading(true);
    const newImages: string[] = [];
    // Explicitly cast to File[] to fix 'unknown' inference error in some environments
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
          setImages(prev => [...prev, ...newImages].slice(0, 8)); // Limit to 8 images
          setIsUploading(false);
        }
      };
      // Fix for Error: Argument of type 'unknown' is not assignable to parameter of type 'Blob'
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create a new lead in CRM
    const leads = DB.getLeads();
    const newLead = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      status: CRMStatus.NEW,
      notes: `VENDA DE VEÍCULO DO CLIENTE:
      Veículo: ${formData.brand} ${formData.model} (${formData.year})
      KM: ${formData.km}
      Preço Pretendido: R$ ${formData.expectedPrice}
      Descrição: ${formData.description}
      FOTOS ANEXADAS: ${images.length} fotos enviadas.`,
      createdAt: new Date().toISOString()
    };
    
    // In a real app, we'd store the image IDs or URLs. 
    // Here we simulate attachment presence in the notes for the admin.
    DB.saveLeads([newLead, ...leads]);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(212,175,55,0.3)] animate-pulse">
          <CheckCircle size={40} className="text-black" />
        </div>
        <h1 className="text-4xl font-serif font-bold text-white mb-4">Proposta Recebida!</h1>
        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
          Nossos avaliadores já foram notificados sobre o seu {formData.brand} {formData.model}. 
          Recebemos suas {images.length} fotos e em breve um de nossos specialists entrará em contato para agendar a vistoria técnica.
        </p>
        <button 
          onClick={() => window.location.href = '#/'}
          className="bg-gold-500 text-black px-10 py-4 rounded-xl font-bold hover:bg-gold-400 transition-all"
        >
          Voltar para Início
        </button>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Header section */}
      <section className="relative py-24 overflow-hidden bg-black text-center">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 relative">
          <h2 className="text-gold-500 font-serif text-sm mb-4 tracking-[0.4em] uppercase">Venda com Exclusividade</h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-white">Valorizamos seu Patrimônio</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Na RL IMPORTS, entendemos que seu carro é mais do que um meio de transporte. Oferecemos uma avaliação justa e pagamento imediato para veículos selecionados.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 -mt-12 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-luxuryGray p-8 md:p-12 rounded-[2.5rem] border border-gold-500/10 shadow-2xl space-y-10">
              
              <div>
                <h3 className="text-xl font-serif font-bold text-white mb-6 flex items-center gap-3">
                  <User className="text-gold-500" size={20} /> Informações de Contato
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Seu Nome</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Nome completo"
                      className="w-full bg-black border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Telefone / WhatsApp</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="(11) 99999-9999"
                      className="w-full bg-black border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-serif font-bold text-white mb-6 flex items-center gap-3">
                  <Car className="text-gold-500" size={20} /> Detalhes do Veículo
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Marca / Modelo</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Ex: Porsche 911 Carrera"
                      className="w-full bg-black border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all"
                      value={formData.brand}
                      onChange={e => setFormData({...formData, brand: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Ano</label>
                      <input 
                        required
                        type="number" 
                        placeholder="2024"
                        className="w-full bg-black border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all"
                        value={formData.year}
                        onChange={e => setFormData({...formData, year: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">KM</label>
                      <input 
                        required
                        type="number" 
                        placeholder="0"
                        className="w-full bg-black border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all"
                        value={formData.km}
                        onChange={e => setFormData({...formData, km: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Preço Pretendido (R$)</label>
                    <input 
                      required
                      type="number" 
                      placeholder="Valor que você deseja"
                      className="w-full bg-black border border-white/5 rounded-2xl px-6 py-4 text-gold-500 font-bold outline-none focus:border-gold-500 transition-all"
                      value={formData.expectedPrice}
                      onChange={e => setFormData({...formData, expectedPrice: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Observações / Upgrades</label>
                    <textarea 
                      rows={1}
                      placeholder="Ex: Unico dono, revisões em dia..."
                      className="w-full bg-black border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all resize-none"
                      value={formData.description}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              {/* Media Upload Section */}
              <div>
                <h3 className="text-xl font-serif font-bold text-white mb-6 flex items-center gap-3">
                  <Camera className="text-gold-500" size={20} /> Fotos do Veículo
                </h3>
                
                <div className="space-y-6">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gold-500/20 rounded-[2rem] p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-gold-500/5 transition-all group"
                  >
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*" 
                      className="hidden" 
                      ref={fileInputRef}
                      onChange={handleFileChange}
                    />
                    <div className="w-16 h-16 bg-gold-500/10 text-gold-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      {isUploading ? <Sparkles className="animate-pulse" /> : <Upload size={28} />}
                    </div>
                    <p className="text-white font-bold">Clique para enviar fotos</p>
                    <p className="text-xs text-gray-500 mt-2">Envie até 8 fotos (JPEG, PNG). Recomendamos fotos do exterior e interior.</p>
                  </div>

                  {images.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {images.map((img, idx) => (
                        <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-white/10 group">
                          <img src={img} className="w-full h-full object-cover" />
                          <button 
                            type="button"
                            onClick={(e) => { e.stopPropagation(); removeImage(idx); }}
                            className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-gold-500 text-black py-5 rounded-2xl font-bold text-xl hover:bg-gold-400 transition-all flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(212,175,55,0.15)] group"
              >
                Solicitar Avaliação <Send size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-gold-500" /> Avaliação Segura</span>
                <span className="flex items-center gap-1"><Sparkles size={14} className="text-gold-500" /> Melhor Oferta</span>
                <span className="flex items-center gap-1"><DollarSign size={14} className="text-gold-500" /> Pagamento à Vista</span>
              </div>
            </form>
          </div>

          {/* Side Info */}
          <div className="space-y-6">
            <div className="bg-luxuryGray p-8 rounded-[2rem] border border-white/5 space-y-6">
              <h4 className="text-xl font-serif font-bold text-white">Por que vender na RL Imports?</h4>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="p-2 h-fit bg-gold-500/10 text-gold-500 rounded-lg">
                    <DollarSign size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">Liquidez Imediata</h5>
                    <p className="text-xs text-gray-500 leading-relaxed">Fechamos negócio com rapidez e o dinheiro cai na conta no mesmo dia da transferência.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="p-2 h-fit bg-gold-500/10 text-gold-500 rounded-lg">
                    <Gauge size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">Processo Descomplicado</h5>
                    <p className="text-xs text-gray-500 leading-relaxed">Nossa equipe cuida de toda a burocracia documental para você não se preocupar.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-2 h-fit bg-gold-500/10 text-gold-500 rounded-lg">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">Total Segurança</h5>
                    <p className="text-xs text-gray-500 leading-relaxed">Venda em um ambiente seguro, sem exposição a riscos de anúncios particulares.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gold-500 p-8 rounded-[2rem] text-black">
               <ImageIcon size={32} className="mb-4" />
               <h4 className="text-xl font-serif font-bold mb-2">Dica de Especialista</h4>
               <p className="text-sm font-medium opacity-80 leading-relaxed">
                 Fotos de alta qualidade ajudam em uma avaliação mais precisa. Procure um lugar iluminado e limpe o veículo antes de fotografar.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellYourCar;