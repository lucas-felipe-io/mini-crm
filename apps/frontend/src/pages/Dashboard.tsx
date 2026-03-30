import { useQuery } from '@tanstack/react-query';
import { getAppointments, getPatients, type Appointment, type Patient } from '../api';
import { Users, Clock, CheckCircle2, LayoutDashboard, Activity, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { data: patients = [] } = useQuery<Patient[]>({ queryKey: ['patients'], queryFn: getPatients });
  const { data: appointments = [] } = useQuery<Appointment[]>({ queryKey: ['appointments'], queryFn: getAppointments });

  const pending = appointments.filter(a => a.status === 'AGUARDANDO').length;
  const inProgress = appointments.filter(a => a.status === 'EM_ATENDIMENTO').length;
  const finished = appointments.filter(a => a.status === 'FINALIZADO').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <LayoutDashboard className="w-7 h-7 text-emerald-600" />
            Minha Dash
          </h1>
          <p className="text-slate-500 mt-1">Resumo das atividades da clínica hoje.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* Card Pacientes */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500">
            <Users className="w-32 h-32" />
          </div>
          <p className="text-slate-500 text-sm font-medium mb-1">Pacientes Base</p>
          <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">{patients.length}</h2>
        </div>

        {/* Card Aguardando */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-b-4 border-b-amber-400 group hover:-translate-y-1 transition-transform">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 rounded-lg text-amber-500"><Clock className="w-5 h-5" /></div>
            <p className="text-slate-600 text-sm font-medium">Aguardando</p>
          </div>
          <h2 className="text-4xl font-extrabold text-slate-800 mt-2 tracking-tight">{pending}</h2>
        </div>

        {/* Card Em Atendimento */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-b-4 border-b-blue-500 group hover:-translate-y-1 transition-transform">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><Activity className="w-5 h-5" /></div>
            <p className="text-slate-600 text-sm font-medium">Em atendimento</p>
          </div>
          <h2 className="text-4xl font-extrabold text-slate-800 mt-2 tracking-tight">{inProgress}</h2>
        </div>

        {/* Card Finalizados */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 border-b-4 border-b-emerald-500 group hover:-translate-y-1 transition-transform">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600"><CheckCircle2 className="w-5 h-5" /></div>
            <p className="text-slate-600 text-sm font-medium">Finalizados</p>
          </div>
          <h2 className="text-4xl font-extrabold text-slate-800 mt-2 tracking-tight">{finished}</h2>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800">Recentes Destaques</h2>
          <Link to="/appointments" className="text-sm text-emerald-600 font-semibold hover:text-emerald-700 flex items-center transition">
            Ver Fila <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
        <div className="p-0">
          {appointments.length === 0 ? (
            <p className="text-slate-500 p-8 text-center bg-white font-medium">Cenário tranquilo! Não há atendimentos no momento.</p>
          ) : (
            <div className="divide-y divide-slate-100 bg-white">
              {appointments.slice(0, 5).map(appt => (
                <div key={appt.id} className="p-5 px-6 flex justify-between items-center hover:bg-slate-50/80 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-10 rounded-full ${appt.status === 'AGUARDANDO' ? 'bg-amber-400' : appt.status === 'EM_ATENDIMENTO' ? 'bg-blue-500' : 'bg-emerald-500'}`}></div>
                    <div>
                      <p className="font-semibold text-slate-800">{appt.patient?.name}</p>
                      <p className="text-sm text-slate-500 truncate max-w-sm mt-0.5">{appt.description}</p>
                    </div>
                  </div>
                  <div>
                    <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-full border ${appt.status === 'AGUARDANDO' ? 'bg-amber-50 text-amber-700 border-amber-200' : appt.status === 'EM_ATENDIMENTO' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}>
                      {appt.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
