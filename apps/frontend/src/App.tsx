import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Appointments from './pages/Appointments';
import { LayoutDashboard, Users, CalendarCheck } from 'lucide-react';

const queryClient = new QueryClient();

function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Minha Dash', icon: LayoutDashboard },
    { path: '/patients', label: 'Pacientes', icon: Users },
    { path: '/appointments', label: 'Fila de Atendimento', icon: CalendarCheck },
  ];

  return (
    <aside className="w-64 bg-slate-900 min-h-screen text-slate-300 flex flex-col fixed left-0 top-0 shadow-2xl z-20">
      <div className="h-20 flex items-center px-6 border-b border-slate-800 bg-slate-950/50">
        <h1 className="text-2xl font-black text-white tracking-tight">Mini CRM</h1>
      </div>

      <div className="px-6 py-6">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Menu Principal</p>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-xl font-medium transition-all duration-200 group ${isActive ? 'bg-emerald-500/10 text-emerald-400 shadow-sm border border-emerald-500/20' : 'hover:bg-slate-800 hover:text-white border border-transparent'}`}
              >
                <Icon className={`w-5 h-5 mr-3 transition-colors ${isActive ? 'text-emerald-400' : 'text-slate-500 group-hover:text-emerald-400'}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-800 bg-slate-950/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-sm font-bold text-white">DR</div>
          <div>
            <p className="text-sm font-bold text-white">Dr. Lucas</p>
            <p className="text-xs text-slate-500">Clínica Médica</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 w-full flex font-sans">
      <Sidebar />
      <main className="flex-1 ml-64 min-h-screen border-l border-slate-200 shadow-inner">
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-end sticky top-0 z-10 shadow-sm">
        </header>
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/appointments" element={<Appointments />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
