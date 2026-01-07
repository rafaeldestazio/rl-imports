
import React, { useState } from 'react';
import { DB } from '../db';
import { CRMStatus, Lead } from '../types';
import { ShieldCheck, CreditCard, User, Mail, Phone, Car, Wallet, Clock, Send, CheckCircle } from 'lucide-react';

const Financing: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cpf: '',
    vehicle: '',
    downPayment: '',
    installments: '48',
    monthlyIncome: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Correctly await the async getLeads call
    const existingLeads = await DB.getLeads();
    const newLead: Partial<Lead> = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      status: CRMStatus.NEW,
      notes: `SOLICITAÇÃO DE FINANCIAMENTO:
      Veículo: ${formData.vehicle}
      CPF: ${formData.cpf}
      Entrada: R$ ${formData.downPayment}
      Parcelas: ${formData.installments}x
      Renda: R$ ${formData.monthlyIncome}`,
      createdAt: new Date().toISOString()
    };
    
    // Correctly await the plural saveLeads method
    await DB.saveLeads([newLead, ...existingLeads]);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(212,175,55,0.3)] animate-bounce">
          <CheckCircle size={40} className="text-black" />
        </div>
        <h1 className="text-4xl font-serif font-bold text-white mb-4">Solicitação Enviada com Sucesso!</h1>
        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
          Nossa equipe de consultores financeiros já recebeu seus dados e fará uma análise criteriosa junto aos nossos bancos parceiros. Em breve entraremos em contato.
        </p>
        <button 
          onClick={() => window.location.href = '#/'}
          className="bg-gold-500 text-black px-10 py-4 rounded-xl font-bold hover:bg-gold-400 transition-all shadow-xl"
        >
          Voltar para a Loja
        </button>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Header section */}
      <section className="relative py-20 overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative text-center">
          <h2 className="text-gold-500 font-serif text-sm mb-4 tracking-[0.3em] uppercase">Soluções Financeiras Premium</h2>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">Simulador de Financiamento</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Trabalhamos com as melhores taxas do mercado para que você conquiste sua RL Imports com as condições mais exclusivas do país.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 -mt-10 relative z-10">
        <form onSubmit={handleSubmit} className="bg-luxuryGray p-8 md:p-12 rounded-[2.5rem] border border-gold-500/20 shadow-2xl space-y-12">
          
          {/* Section 1: Personal Data */}
          <div>
            <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-4">
               <div className="p-3 bg-gold-500/10 text-gold-500 rounded-xl">
                 <User size={24} />
               </div>
               <h3 className="text-2xl font-serif font-bold text-white">Dados Pessoais</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Nome Completo</label>
                <input 
                  required
                  type="text" 
                  placeholder="Seu nome como no documento"
                  className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email</label>
                <input 
                  required
                  type="email" 
                  placeholder="email@exemplo.com"
                  className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Telefone / WhatsApp</label>
                <input 
                  required
                  type="tel" 
                  placeholder="(11) 99999-9999"
                  className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">CPF</label>
                <input 
                  required
                  type="text" 
                  placeholder="000.000.000-00"
                  className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all"
                  value={formData.cpf}
                  onChange={e => setFormData({...formData, cpf: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* Section 2: Vehicle & Finance Details */}
          <div>
            <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-4">
               <div className="p-3 bg-gold-500/10 text-gold-500 rounded-xl">
                 <CreditCard size={24} />
               </div>
               <h3 className="text-2xl font-serif font-bold text-white">Dados do Financiamento</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <Car size={14} /> Veículo de Interesse
                </label>
                <input 
                  required
                  type="text" 
                  placeholder="Ex: BMW M4 Competition"
                  className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all"
                  value={formData.vehicle}
                  onChange={e => setFormData({...formData, vehicle: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <Wallet size={14} /> Valor de Entrada (R$)
                </label>
                <input 
                  required
                  type="number" 
                  placeholder="R$ 50.000"
                  className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-gold-500 font-bold outline-none focus:border-gold-500 transition-all"
                  value={formData.downPayment}
                  onChange={e => setFormData({...formData, downPayment: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <Clock size={14} /> Número de Parcelas
                </label>
                <select 
                  className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-gold-500 transition-all appearance-none"
                  value={formData.installments}
                  onChange={e => setFormData({...formData, installments: e.target.value})}
                >
                  <option value="12">12 Parcelas</option>
                  <option value="24">24 Parcelas</option>
                  <option value="36">36 Parcelas</option>
                  <option value="48">48 Parcelas</option>
                  <option value="60">60 Parcelas</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <Wallet size={14} /> Renda Mensal Aproximada (R$)
                </label>
                <input 
                  required
                  type="number" 
                  placeholder="R$ 10.000"
                  className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-gold-500 outline-none transition-all"
                  value={formData.monthlyIncome}
                  onChange={e => setFormData({...formData, monthlyIncome: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button 
              type="submit"
              className="w-full bg-gold-500 text-black py-5 rounded-2xl font-bold text-xl hover:bg-gold-400 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(212,175,55,0.2)] group"
            >
              Enviar para Análise Premium <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
            <p className="text-center text-xs text-gray-500 mt-6 flex items-center justify-center gap-2">
              <ShieldCheck size={14} className="text-gold-500" /> Seus dados estão protegidos pela LGPD e criptografia de ponta a ponta.
            </p>
          </div>
        </form>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
           <div className="text-center space-y-4">
              <div className="w-14 h-14 bg-white/5 border border-gold-500/30 rounded-full flex items-center justify-center mx-auto text-gold-500">
                <Clock size={24} />
              </div>
              <h4 className="font-serif font-bold text-white text-xl">Aprovação Rápida</h4>
              <p className="text-gray-500 text-sm">Análise de crédito concluída em até 2 horas úteis após o envio dos dados.</p>
           </div>
           <div className="text-center space-y-4">
              <div className="w-14 h-14 bg-white/5 border border-gold-500/30 rounded-full flex items-center justify-center mx-auto text-gold-500">
                <CreditCard size={24} />
              </div>
              <h4 className="font-serif font-bold text-white text-xl">Taxas Exclusivas</h4>
              <p className="text-gray-500 text-sm">Parcerias diretas com os maiores bancos premium do país com juros reduzidos.</p>
           </div>
           <div className="text-center space-y-4">
              <div className="w-14 h-14 bg-white/5 border border-gold-500/30 rounded-full flex items-center justify-center mx-auto text-gold-500">
                <ShieldCheck size={24} />
              </div>
              <h4 className="font-serif font-bold text-white text-xl">Total Transparência</h4>
              <p className="text-gray-500 text-sm">Sem taxas ocultas. Você recebe o detalhamento completo do seu financiamento.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Financing;
