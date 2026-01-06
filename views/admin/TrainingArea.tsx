
import React from 'react';
import { GraduationCap, Play, FileText, CheckCircle } from 'lucide-react';

const TrainingArea: React.FC = () => {
  const courses = [
    { title: 'Marketing de Luxo', type: 'video', duration: '15 min', status: 'completed' },
    { title: 'Gestão de Leads no CRM', type: 'text', duration: '10 min', status: 'pending' },
    { title: 'Técnicas de Negociação', type: 'video', duration: '22 min', status: 'pending' },
    { title: 'Otimização de Anúncios', type: 'video', duration: '18 min', status: 'pending' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Área de Treinamento</h2>
        <p className="text-gray-400">Capacite sua equipe para vender mais</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((c, i) => (
          <div key={i} className="bg-luxuryGray p-6 rounded-3xl border border-white/5 hover:border-gold-500/20 transition-all flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${c.type === 'video' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}`}>
                {c.type === 'video' ? <Play size={20}/> : <FileText size={20}/>}
              </div>
              {c.status === 'completed' && <CheckCircle className="text-green-500" size={20} />}
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{c.title}</h3>
            <div className="mt-auto pt-4 flex items-center justify-between">
               <span className="text-xs text-gray-500 uppercase tracking-widest">{c.duration}</span>
               <button className="text-gold-500 text-sm font-bold hover:underline">Começar</button>
            </div>
          </div>
        ))}

        <div className="bg-black/50 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center p-8 text-center cursor-pointer hover:border-gold-500/30 transition-all">
          <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 text-gray-500">
             <Plus size={24} />
          </div>
          <p className="font-bold text-gray-400">Adicionar Conteúdo</p>
          <p className="text-xs text-gray-600 mt-1">PDF, YouTube ou Texto</p>
        </div>
      </div>
    </div>
  );
};

const Plus = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

export default TrainingArea;
