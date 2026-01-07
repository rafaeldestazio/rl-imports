
import React, { useState, useEffect } from 'react';
import { DB } from '../../db';
import { FileCheck, CheckCircle2, Clock, Send, MessageCircle } from 'lucide-react';

const PostSales: React.FC = () => {
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    // Correctly await the async getPostSales call
    const loadPostSales = async () => {
      const data = await DB.getPostSales();
      if (data.length === 0) {
        // Mock some data if empty
        const mock = [{
          id: '1',
          customer: 'João Silva',
          car: 'BMW M4 Competition',
          steps: [
            { label: 'Coleta de assinaturas', completed: true },
            { label: 'Transferência enviada', completed: true },
            { label: 'Pagamento de taxas', completed: false },
            { label: 'Laudo aprovado', completed: false },
            { label: 'Documento emitido', completed: false },
          ]
        }];
        setTasks(mock);
        await DB.savePostSales(mock);
      } else {
        setTasks(data);
      }
    };
    loadPostSales();
  }, []);

  const toggleStep = async (taskId: string, stepIdx: number) => {
    const updated = tasks.map(t => {
      if (t.id === taskId) {
        const newSteps = [...t.steps];
        newSteps[stepIdx].completed = !newSteps[stepIdx].completed;
        return { ...t, steps: newSteps };
      }
      return t;
    });
    setTasks(updated);
    await DB.savePostSales(updated);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Gestão de Pós-Venda</h2>
        <p className="text-gray-400">Acompanhamento de documentação e entrega</p>
      </div>

      <div className="grid gap-6">
        {tasks.map(task => (
          <div key={task.id} className="bg-luxuryGray p-8 rounded-3xl border border-white/5">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{task.customer}</h3>
                <p className="text-gold-500 font-bold">{task.car}</p>
              </div>
              <div className="flex gap-2">
                <button className="bg-green-600/10 text-green-500 border border-green-500/20 px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-green-600 hover:text-white transition-all">
                  <MessageCircle size={16} /> Enviar Status WhatsApp
                </button>
                <button className="bg-white/5 text-gray-400 px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-white/10 transition-all">
                  <Clock size={16} /> Adicionar Lembrete
                </button>
              </div>
            </div>

            <div className="relative flex justify-between items-start">
               <div className="absolute top-5 left-0 right-0 h-0.5 bg-white/5" />
               {task.steps.map((step: any, idx: number) => (
                 <div key={idx} className="relative z-10 flex flex-col items-center group cursor-pointer" onClick={() => toggleStep(task.id, idx)}>
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 transition-all ${step.completed ? 'bg-gold-500 text-black' : 'bg-black border-2 border-white/10 text-gray-600'}`}>
                     {step.completed ? <CheckCircle2 size={24}/> : <span>{idx + 1}</span>}
                   </div>
                   <p className={`text-xs font-bold text-center max-w-[100px] ${step.completed ? 'text-white' : 'text-gray-500'}`}>{step.label}</p>
                 </div>
               ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostSales;
