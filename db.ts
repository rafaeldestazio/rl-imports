
import { createClient } from '@supabase/supabase-js';
import { Vehicle, Lead } from './types';

const SUPABASE_URL = 'https://oqzpoocehjeqyhgxnjze.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_hCt_ExqzvugusmngpzE_IA_Nre5lgTZ';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const LOCAL_VEHICLES = 'rl_vehicles_cache';

export const DB = {
  getVehicles: async (): Promise<Vehicle[]> => {
    try {
      const { data, error } = await supabase.from('vehicles').select('*').order('createdAt', { ascending: false });
      if (error) throw error;
      if (data && data.length > 0) {
        localStorage.setItem(LOCAL_VEHICLES, JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn("DB Offline, using cache");
    }
    const local = localStorage.getItem(LOCAL_VEHICLES);
    return local ? JSON.parse(local) : [];
  },

  saveVehicle: async (vehicle: Vehicle) => {
    try {
      await supabase.from('vehicles').upsert(vehicle);
    } catch (e) {
      console.error("Save error", e);
    }
  },

  deleteVehicle: async (id: string) => {
    try {
      await supabase.from('vehicles').delete().eq('id', id);
    } catch (e) {}
  },

  getLeads: async (): Promise<Lead[]> => {
    try {
      const { data } = await supabase.from('leads').select('*').order('createdAt', { ascending: false });
      return data || [];
    } catch (e) { return []; }
  },

  saveLeads: async (leads: Partial<Lead>[]) => {
    try {
      await supabase.from('leads').upsert(leads);
    } catch (e) {}
  },

  getModules: async () => [{ id: 'pricing', active: true }],
  saveModules: async (modules: any[]) => {},
  getPostSales: async () => [],
  savePostSales: async (tasks: any[]) => {},

  isAuthenticated: () => !!localStorage.getItem('rl_auth'),
  login: () => localStorage.setItem('rl_auth', 'true'),
  logout: () => localStorage.removeItem('rl_auth')
};
