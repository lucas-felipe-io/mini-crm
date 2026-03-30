import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { getPatients, createPatient, type Patient } from '../api';
import { UserPlus, Users, Phone, X, Plus } from 'lucide-react';

export default function Patients() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPatientName, setNewPatientName] = useState('');
  const [newPatientPhone, setNewPatientPhone] = useState('');
  const [newPatientEmail, setNewPatientEmail] = useState('');
  const [newPatientCpf, setNewPatientCpf] = useState('');
  const [newPatientAddress, setNewPatientAddress] = useState('');
  const [newPatientBirthDate, setNewPatientBirthDate] = useState('');

  const { data: patients = [], isLoading } = useQuery<Patient[]>({ queryKey: ['patients'], queryFn: getPatients });

  const patientMutation = useMutation({
    mutationFn: createPatient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patients'] });
      setNewPatientName('');
      setNewPatientPhone('');
      setNewPatientEmail('');
      setNewPatientCpf('');
      setNewPatientAddress('');
      setNewPatientBirthDate('');
      setIsModalOpen(false);
    }
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      <div className="flex justify-between items-center bg-white p-5 rounded-xl shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Users className="w-6 h-6 text-emerald-600" />
          Gestão de Pacientes
        </h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Novo Paciente
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-lg font-semibold text-slate-800">Lista de Pacientes</h2>
          <p className="text-sm text-slate-500 mt-1">Gerencie os pacientes registrados no sistema.</p>
        </div>
        
        <div className="p-0">
          {isLoading ? (
            <div className="p-10 text-center text-slate-500">Carregando pacientes...</div>
          ) : patients.length === 0 ? (
            <div className="p-12 text-center text-slate-500 flex flex-col items-center">
              <div className="bg-slate-100 p-4 rounded-full mb-3">
                <UserPlus className="w-8 h-8 text-slate-400" />
              </div>
              <p className="font-medium text-slate-600">Nenhum paciente cadastrado</p>
              <p className="text-sm mt-1">Clique em "Novo Paciente" para começar.</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {patients.map(p => (
                <li key={p.id} className="p-5 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-sm">
                       {p.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{p.name}</p>
                      <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <Phone className="w-3.5 h-3.5" /> {p.phone}
                        {p.email && <span className="ml-2 text-slate-400 border-l border-slate-300 pl-2">{p.email}</span>}
                        {p.cpf && <span className="ml-2 text-slate-400 border-l border-slate-300 pl-2">CPF: {p.cpf}</span>}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-emerald-500" />
                Novo Paciente
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors p-1.5 rounded-md hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              <form onSubmit={(e) => { e.preventDefault(); patientMutation.mutate({ name: newPatientName, phone: newPatientPhone, email: newPatientEmail, cpf: newPatientCpf, address: newPatientAddress, birthDate: newPatientBirthDate }); }} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">Nome Completo</label>
                  <input className="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all placeholder:text-slate-400" placeholder="Ex: João da Silva" value={newPatientName} onChange={e => setNewPatientName(e.target.value)} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">Telefone / WhatsApp</label>
                  <input className="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all placeholder:text-slate-400" placeholder="Ex: (11) 90000-0000" value={newPatientPhone} onChange={e => setNewPatientPhone(e.target.value)} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">E-mail</label>
                  <input type="email" className="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all placeholder:text-slate-400" placeholder="Ex: joao@email.com" value={newPatientEmail} onChange={e => setNewPatientEmail(e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">CPF</label>
                  <input className="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all placeholder:text-slate-400" placeholder="Ex: 000.000.000-00" value={newPatientCpf} onChange={e => setNewPatientCpf(e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">Data de Nascimento</label>
                  <input type="date" className="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all placeholder:text-slate-400" value={newPatientBirthDate} onChange={e => setNewPatientBirthDate(e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">Endereço</label>
                  <input className="w-full border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all placeholder:text-slate-400" placeholder="Ex: Rua das Flores, 123" value={newPatientAddress} onChange={e => setNewPatientAddress(e.target.value)} />
                </div>
                <div className="pt-2 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-white border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                    Cancelar
                  </button>
                  <button type="submit" disabled={patientMutation.isPending} className="flex-1 bg-emerald-600 text-white font-medium py-2.5 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm disabled:opacity-50">
                    {patientMutation.isPending ? 'Salvando...' : 'Salvar Paciente'}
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
