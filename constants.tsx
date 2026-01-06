
import React from 'react';
import { 
  LayoutDashboard, Car, Users, Megaphone, Settings, 
  MessageSquare, GraduationCap, FileCheck, QrCode, 
  BarChart3, Calendar, ShieldCheck, Thermometer as ThermoIcon
} from 'lucide-react';

export const COLORS = {
  gold: '#d4af37',
  black: '#0a0a0a',
  luxuryGray: '#1a1a1a'
};

export const MODULES = [
  { id: 'pricing', name: 'Valorizador Inteligente', icon: <BarChart3 className="w-5 h-5" /> },
  { id: 'financing', name: 'Simulador Financeiro', icon: <ShieldCheck className="w-5 h-5" /> },
  { id: 'ads', name: 'Criador de Anúncios', icon: <Megaphone className="w-5 h-5" /> },
  { id: 'ia-desc', name: 'IA Descritor', icon: <MessageSquare className="w-5 h-5" /> },
  { id: 'crm', name: 'CRM Automotivo', icon: <Users className="w-5 h-5" /> },
  { id: 'marketing', name: 'Calendário Marketing', icon: <Calendar className="w-5 h-5" /> },
  { id: 'chatbot', name: 'Chatbot IA', icon: <MessageSquare className="w-5 h-5" /> },
  { id: 'training', name: 'Área de Treinamento', icon: <GraduationCap className="w-5 h-5" /> },
  { id: 'post-sales', name: 'Pós-Venda', icon: <FileCheck className="w-5 h-5" /> },
  { id: 'qrcode', name: 'QR Code Generator', icon: <QrCode className="w-5 h-5" /> }
];

export const INITIAL_VEHICLES = [
  {
    id: '1',
    brand: 'BMW',
    model: 'M4 Competition',
    version: 'Pack Carbon',
    year: 2024,
    price: 749900,
    km: 0,
    description: 'Veículo 0km pronta entrega. O melhor da engenharia alemã.',
    images: ['https://picsum.photos/seed/bmw1/800/600', 'https://picsum.photos/seed/bmw2/800/600'],
    status: 'active',
    views: 1250,
    clicks: 89,
    thermometer: 'Forte',
    createdAt: new Date().toISOString(),
    tags: ['Estrela do Estoque', 'Alta Demanda']
  },
  {
    id: '2',
    brand: 'Porsche',
    model: '911 Carrera',
    version: 'S',
    year: 2023,
    price: 980000,
    km: 5400,
    description: 'Impecável. Único dono.',
    images: ['https://picsum.photos/seed/porsche1/800/600'],
    status: 'active',
    views: 850,
    clicks: 42,
    thermometer: 'Médio',
    createdAt: new Date().toISOString(),
    tags: ['Preço Justo']
  }
];
