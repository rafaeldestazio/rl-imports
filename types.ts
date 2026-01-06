
export enum CRMStatus {
  NEW = 'Novo',
  CONTACTED = 'Contatado',
  INTERESTED = 'Interessado',
  SCHEDULED = 'Agendado',
  TEST_DRIVE = 'Test Drive',
  NEGOTIATION = 'Negociação',
  CLOSED = 'Fechado',
  LOST = 'Perdido'
}

export enum Thermometer {
  WEAK = 'Fraco',
  MEDIUM = 'Médio',
  STRONG = 'Forte'
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  version: string;
  year: number;
  price: number;
  km: number;
  description: string;
  images: string[];
  status: 'active' | 'inactive';
  views: number;
  clicks: number;
  thermometer: Thermometer;
  createdAt: string;
  tags: string[];
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  carId?: string;
  status: CRMStatus;
  notes: string;
  createdAt: string;
}

export interface PostSaleTask {
  id: string;
  leadId: string;
  vehicleId: string;
  steps: {
    label: string;
    completed: boolean;
    date?: string;
  }[];
}

export interface ModuleSettings {
  id: string;
  name: string;
  active: boolean;
  icon: string;
}

export interface TrainingContent {
  id: string;
  title: string;
  type: 'text' | 'video';
  content: string;
  category: string;
}
