
import { Vehicle, Lead } from './types';
import { INITIAL_VEHICLES as SEED_VEHICLES } from './constants';

const KEYS = {
  VEHICLES: 'rl_imports_vehicles',
  LEADS: 'rl_imports_leads',
  MODULES: 'rl_imports_modules',
  POST_SALES: 'rl_imports_post_sales',
  USER: 'rl_imports_user'
};

export const DB = {
  getVehicles: (): any[] => {
    const data = localStorage.getItem(KEYS.VEHICLES);
    return data ? JSON.parse(data) : SEED_VEHICLES;
  },
  saveVehicles: (v: any[]) => localStorage.setItem(KEYS.VEHICLES, JSON.stringify(v)),
  
  getLeads: (): any[] => {
    const data = localStorage.getItem(KEYS.LEADS);
    return data ? JSON.parse(data) : [];
  },
  saveLeads: (l: any[]) => localStorage.setItem(KEYS.LEADS, JSON.stringify(l)),
  
  getModules: () => {
    const data = localStorage.getItem(KEYS.MODULES);
    if (!data) return [
      { id: 'pricing', active: true },
      { id: 'financing', active: true },
      { id: 'crm', active: true },
      { id: 'ads', active: true },
      { id: 'chatbot', active: true }
    ];
    return JSON.parse(data);
  },
  saveModules: (m: any[]) => localStorage.setItem(KEYS.MODULES, JSON.stringify(m)),

  getPostSales: (): any[] => {
    const data = localStorage.getItem(KEYS.POST_SALES);
    return data ? JSON.parse(data) : [];
  },
  savePostSales: (ps: any[]) => localStorage.setItem(KEYS.POST_SALES, JSON.stringify(ps)),

  isAuthenticated: () => !!localStorage.getItem(KEYS.USER),
  login: () => localStorage.setItem(KEYS.USER, 'admin'),
  logout: () => localStorage.removeItem(KEYS.USER)
};
