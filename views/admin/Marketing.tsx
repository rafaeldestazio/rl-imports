
import React from 'react';
import { Calendar, Sparkles, Send, Instagram, MessageSquare } from 'lucide-react';

const Marketing: React.FC = () => {
  const weeklyPlan = [
    { day: 'Segunda', type: 'Carro Popular', suggestion: 'Poste um vídeo rápido de um carro com baixo KM.' },
    { day: 'Quarta', type: 'SUV / Família', suggestion: 'Foque no porta-malas e segurança. Ideal para famílias.' },
    { day: 'Sexta', type: 'Premium / Luxo', suggestion: 'Mostre detalhes do interior e status.' },
    { day: 'Sáb/Dom', type: 'Oportunidade', suggestion: 'Anúncio de "Preço de Custo" para giro de estoque.' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Calendário de Marketing</h2>
          <p className="text-gray-400">Sugestões baseadas no seu estoque atual</p>
        </div>
        <button className="bg-gold-500 text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gold-400 transition-all">
          <Sparkles size={18} /> IA: Novo Plano Semanal
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {weeklyPlan.map((item, i) => (
          <div key={i} className="bg-luxuryGray p-6 rounded-3xl border border-white/5 hover:border-gold-500/20 transition-all">
            <h3 className="text-gold-500 font-bold mb-1">{item.day}</h3>
            <p className="text-xs text-gray-400 mb-4 uppercase tracking-widest">{item.type}</p>
            <div className="p-4 bg-black/50 rounded-2xl mb-6 text-sm text-gray-300 italic">
              "{item.suggestion}"
            </div>
            <div className="flex gap-2">
              <button className="flex-1 p-3 bg-white/5 rounded-xl hover:bg-gold-500 hover:text-black transition-all text-gray-400">
                <Instagram size={18} className="mx-auto" />
              </button>
              <button className="flex-1 p-3 bg-white/5 rounded-xl hover:bg-gold-500 hover:text-black transition-all text-gray-400">
                <MessageSquare size={18} className="mx-auto" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-indigo-600/10 border border-indigo-400/20 p-8 rounded-3xl flex items-center justify-between">
         <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-indigo-500 rounded-2xl flex items-center justify-center text-white">
              <Sparkles size={32} />
            </div>
            <div>
               <h4 className="text-xl font-bold text-white mb-1">Assistente de Conteúdo IA</h4>
               <p className="text-indigo-300">Gere legendas, hashtags e roteiros de vídeos em segundos.</p>
            </div>
         </div>
         <button className="bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-400 transition-all">
            Abrir Assistente
         </button>
      </div>
    </div>
  );
};

export default Marketing;
