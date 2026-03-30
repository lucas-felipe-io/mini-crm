import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3333',
});

export interface Patient {
  id: string;
  name: string;
  phone: string;
  email?: string;
  cpf?: string;
  address?: string;
  birthDate?: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  description: string;
  status: 'AGUARDANDO' | 'EM_ATENDIMENTO' | 'FINALIZADO';
  createdAt: string;
  updatedAt: string;
  patient?: Patient;
}

export const getPatients = async (): Promise<Patient[]> => {
  const { data } = await api.get('/patients');
  return data;
};

export const createPatient = async (payload: { name: string; phone: string; email?: string; cpf?: string; address?: string; birthDate?: string }): Promise<Patient> => {
  const { data } = await api.post('/patients', payload);
  return data;
};

export const getAppointments = async (): Promise<Appointment[]> => {
  const { data } = await api.get('/appointments');
  return data;
};

export const createAppointment = async (payload: { patientId: string; description: string }): Promise<Appointment> => {
  const { data } = await api.post('/appointments', payload);
  return data;
};

export const updateAppointmentStatus = async (id: string, status: string): Promise<Appointment> => {
  const { data } = await api.patch(`/appointments/${id}/status`, { status });
  return data;
};

export default api;
