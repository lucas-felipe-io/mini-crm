import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import api, { getAppointments, getPatients, createAppointment, updateAppointmentStatus, type Appointment, type Patient } from '../api';
import { CalendarPlus, CalendarCheck, Clock, CheckCircle2, PlayCircle, Edit3, Trash2, X, Plus } from 'lucide-react';

export default function Appointments() {
  const queryClient = useQueryClient();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [newApptDesc, setNewApptDesc] = useState('');

  const { data: patients = [] } = useQuery<Patient[]>({ queryKey: ['patients'], queryFn: getPatients });
  const { data: appointments = [], isLoading } = useQuery<Appointment[]>({ queryKey: ['appointments'], queryFn: getAppointments });

  const apptMutation = useMutation({
    mutationFn: createAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      setNewApptDesc('');
      setSelectedPatientId('');
      setIsModalOpen(false);
    },
    onError: (err: any) => alert(err?.response?.data?.error || err?.response?.data?.message || err.message || 'Erro ao registrar atendimento.')
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string, status: string }) => updateAppointmentStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['appointments'] }),
    onError: (err: any) => alert(err?.response?.data?.error || err?.response?.data?.message || err.message || 'Erro ao mudar status do atendimento.')
  });

  const deleteApptMutation = useMutation({
    mutationFn: async (id: string) => await api.delete(`/appointments/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['appointments'] }),
    onError: (err: any) => alert(err?.response?.data?.error || err?.response?.data?.message || err.message || 'Erro ao excluir atendimento.')
  });

  const editApptMutation = useMutation({
    mutationFn: async ({ id, description }: { id: string, description: string }) => await api.put(`/appointments/${id}`, { description }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['appointments'] }),
    onError: (err: any) => alert(err?.response?.data?.error || err?.response?.data?.message || err.message || 'Erro ao editar atendimento.')
  });

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'AGUARDANDO':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md bg-amber-100 text-amber-800 border border-amber-200 shadow-sm"><Clock className="w-3 h-3"/> Aguardando</span>;
      case 'EM_ATENDIMENTO':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md bg-blue-100 text-blue-800 border border-blue-200 shadow-sm"><PlayCircle className="w-3 h-3"/> Em Atendimento</span>;
      case 'FINALIZADO':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 shadow-sm"><CheckCircle2 className="w-3 h-3"/> Finalizado</span>;
      default:
        return <span>{status}</span>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      <div className="flex justify-between items-center bg-white p-5 rounded-xl shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <CalendarCheck className="w-6 h-6 text-emerald-600" />
          Fila de Atendimentos
        </h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Novo Agendamento
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
         <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-semibold text-slate-800">Histórico e Fila Atual</h2>
            <p className="text-sm text-slate-500 mt-1">Acompanhe os status em tempo real.</p>
        </div>
        
        <div className="p-6">
          {isLoading ? (
             <div className="text-center text-slate-500 py-10">Carregando fila...</div>
          ) : appointments.length === 0 ? (
             <div className="text-center text-slate-500 py-12 flex flex-col items-center">
                <div className="bg-slate-100 p-4 rounded-full mb-3">
                  <CalendarCheck className="w-8 h-8 text-slate-400" />
                </div>
                <p className="font-medium text-slate-600">Nenhum atendimento na fila.</p>
                <p className="text-sm mt-1">Clique em "Novo Agendamento" para começar.</p>
             </div>
          ) : (
            <div className="space-y-4">
              {appointments.map(appt => (
                <div key={appt.id} className="border border-slate-200 p-5 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center hover:shadow-md transition-shadow bg-white hover:border-emerald-200">
                  <div className="mb-4 sm:mb-0">
                    <p className="font-bold text-slate-800 text-lg">{appt.patient?.name}</p>
                    <p className="text-slate-600 text-sm mt-0.5 mb-3">{appt.description}</p>
                    {getStatusBadge(appt.status)}
                  </div>
                  <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                    {appt.status === 'AGUARDANDO' && (
                      <button onClick={() => statusMutation.mutate({ id: appt.id, status: 'EM_ATENDIMENTO' })} className="flex-1 sm:flex-none justify-center flex items-center gap-1.5 bg-blue-600 text-white px-3.5 py-1.5 rounded-lg text-sm hover:bg-blue-700 transition-colors font-medium shadow-sm"><PlayCircle className="w-4 h-4"/> Iniciar</button>
                    )}
                    {appt.status === 'EM_ATENDIMENTO' && (
                      <button onClick={() => statusMutation.mutate({ id: appt.id, status: 'FINALIZADO' })} className="flex-1 sm:flex-none justify-center flex items-center gap-1.5 bg-emerald-600 text-white px-3.5 py-1.5 rounded-lg text-sm hover:bg-emerald-700 transition-colors font-medium shadow-sm"><CheckCircle2 className="w-4 h-4"/> Concluir</button>
                    )}
                    <button onClick={() => {
                      const desc = prompt('Nova descrição:', appt.description);
                      if (desc) editApptMutation.mutate({ id: appt.id, description: desc });
                    }} className="flex items-center justify-center p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-50 bg-white border border-slate-200 rounded-lg transition" title="Editar">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button onClick={() => {
                      if (confirm('Excluir este atendimento? Esta ação não pode ser desfeita.')) deleteApptMutation.mutate(appt.id);
                    }} className="flex items-center justify-center p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 bg-white border border-slate-200 rounded-lg transition" title="Excluir">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <CalendarPlus className="w-5 h-5 text-emerald-500" />
                Agendar Paciente
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors p-1.5 rounded-md hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              <form onSubmit={(e) => { e.preventDefault(); apptMutation.mutate({ patientId: selectedPatientId, description: newApptDesc }); }} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">Paciente</label>
                  <select className="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all bg-white" value={selectedPatientId} onChange={e => setSelectedPatientId(e.target.value)} required>
                    <option value="" disabled>Selecione um paciente...</option>
                    {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">Descrição / Sintomas</label>
                  <textarea className="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all resize-none h-24 placeholder:text-slate-400" placeholder="Relato breve do motivo da consulta..." value={newApptDesc} onChange={e => setNewApptDesc(e.target.value)} required />
                </div>
                <div className="pt-2 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-white border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                    Cancelar
                  </button>
                  <button type="submit" disabled={apptMutation.isPending} className="flex-1 bg-emerald-600 text-white font-medium py-2.5 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm disabled:opacity-50">
                    {apptMutation.isPending ? 'Registrando...' : 'Registrar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
