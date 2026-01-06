
import React, { useState, useEffect } from 'react';
import { DB } from '../../db';
import { MODULES } from '../../constants';
import { Settings, Shield, CreditCard, Layout, Bell, Database } from 'lucide-react';

const SettingsPage: React.FC = () => {
  const [activeModules, setActiveModules] = useState<any[]>([]);

  useEffect(() => {
    setActiveModules(DB.getModules());
  }, []);

  const toggleModule = (id: string) => {
    const updated = activeModules.map(m => m.id === id ? { ...m, active: !m.active } : m);
    setActiveModules(updated);
    DB.saveModules(updated);
  };

  const resetDB = () => {
    if (confirm('Deseja resetar todos os dados para o padrão de fábrica?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl space-y-12">
      <section>
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Layout className="text-gold-500" /> Módulos Ativos</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {MODULES.map(module => (
            <div key={module.id} className="bg-luxuryGray p-6 rounded-2xl border border-white/5 flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-black rounded-xl text-gold-500 border border-white/5 group-hover:border-gold-500/50 transition-all">
                  {module.icon}
                </div>
                <div>
                  <h4 className="font-bold text-white">{module.name}</h4>
                  <p className="text-xs text-gray-500">Funcionalidade ativada no painel</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={activeModules.find(m => m.id === module.id)?.active}
                  onChange={() => toggleModule(module.id)}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gold-500"></div>
              </label>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-luxuryGray p-8 rounded-3xl border border-white/5">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><CreditCard className="text-gold-500" /> Plano & Assinatura</h3>
        <div className="flex items-center justify-between p-6 bg-gold-500/5 border border-gold-500/20 rounded-2xl mb-6">
          <div>
            <p className="text-gold-500 font-bold text-lg">Plano Premium</p>
            <p className="text-sm text-gray-400">Válido até 12/2025</p>
          </div>
          <button className="px-6 py-2 bg-gold-500 text-black font-bold rounded-lg">Gerenciar Cobrança</button>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
           <div className="p-4 border border-white/5 rounded-xl">
             <p className="text-xs text-gray-500 mb-1">Veículos</p>
             <p className="font-bold">Ilimitado</p>
           </div>
           <div className="p-4 border border-white/5 rounded-xl">
             <p className="text-xs text-gray-500 mb-1">Cota de IA</p>
             <p className="font-bold">500 / mês</p>
           </div>
           <div className="p-4 border border-white/5 rounded-xl">
             <p className="text-xs text-gray-500 mb-1">Suporte</p>
             <p className="font-bold">VIP 24h</p>
           </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Database className="text-red-500" /> Manutenção do Sistema</h3>
        <button 
          onClick={resetDB}
          className="w-full py-4 border border-red-500/30 text-red-500 rounded-2xl hover:bg-red-500/10 transition-all font-bold"
        >
          Resetar Banco de Dados Local
        </button>
      </section>
    </div>
  );
};

export default SettingsPage;
