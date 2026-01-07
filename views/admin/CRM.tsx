
import React, { useState, useEffect } from 'react';
import { DB } from '../../db';
import { Lead, CRMStatus } from '../../types';
import { Search, UserPlus, Phone, Mail, MoreVertical, MessageCircle, Calendar } from 'lucide-react';

const CRM: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const statuses = Object.values(CRMStatus);

  useEffect(() => {
    // Correctly await the async getLeads call
    const loadLeads = async () => {
      const data = await DB.getLeads();
      setLeads(data);
    };
    loadLeads();
  }, []);

  const updateStatus = async (id: string, newStatus: CRMStatus) => {
    const updated = leads.map(l => l.id === id ? { ...l, status: newStatus } : l);
    setLeads(updated);
    // Correctly await the plural saveLeads method
    await DB.saveLeads(updated);
  };

  const getLeadsByStatus = (status: CRMStatus) => 
    leads.filter(l => l.status === status && (l.name.toLowerCase().includes(searchTerm.toLowerCase()) || l.phone.includes(searchTerm)));

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-center">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Buscar leads por nome ou telefone..." 
            className="w-full bg-luxuryGray border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:border-gold-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          className="bg-gold-500 text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gold-400 transition-all"
          onClick={async () => {
            const nl: Lead = {
              id: Math.random().toString(),
              name: 'Novo Cliente',
              phone: '(11) 9' + Math.floor(Math.random()*90000000+10000000),
              email: 'cliente@email.com',
              status: CRMStatus.NEW,
              notes: '',
              createdAt: new Date().toISOString()
            };
            const updated = [nl, ...leads];
            setLeads(updated);
            // Correctly await the plural saveLeads method
            await DB.saveLeads(updated);
          }}
        >
          <UserPlus size={20} /> Novo Lead
        </button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-6 h-[calc(100vh-280px)] min-w-max pb-4">
          {statuses.map(status => (
            <div key={status} className="w-80 flex flex-col bg-black/30 rounded-3xl border border-white/5 p-4">
              <div className="flex justify-between items-center mb-4 px-2">
                <h3 className="font-bold text-gray-300 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${status === CRMStatus.NEW ? 'bg-blue-500' : status === CRMStatus.CLOSED ? 'bg-green-500' : 'bg-gold-500'}`} />
                  {status}
                </h3>
                <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full text-gray-500">{getLeadsByStatus(status).length}</span>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {getLeadsByStatus(status).map(lead => (
                  <div key={lead.id} className="bg-luxuryGray p-4 rounded-2xl border border-white/5 hover:border-gold-500/30 transition-all group">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold text-white group-hover:text-gold-500 transition-colors">{lead.name}</h4>
                      <button className="text-gray-600 hover:text-white"><MoreVertical size={16}/></button>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Phone size={12} className="text-gold-500" /> {lead.phone}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <MessageCircle size={12} className="text-green-500" /> WhatsApp Pendente
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <select 
                        value={lead.status}
                        onChange={(e) => updateStatus(lead.id, e.target.value as CRMStatus)}
                        className="flex-1 bg-black/50 border border-white/10 rounded-lg text-[10px] py-1 text-gray-400 outline-none"
                      >
                        {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <button className="p-2 bg-gold-500/10 text-gold-500 rounded-lg hover:bg-gold-500 hover:text-black transition-all">
                        <Calendar size={14} />
                      </button>
                    </div>
                  </div>
                ))}
                
                {getLeadsByStatus(status).length === 0 && (
                   <div className="h-20 border-2 border-dashed border-white/5 rounded-2xl flex items-center justify-center text-gray-700 text-xs">
                     Sem leads nesta etapa
                   </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CRM;
