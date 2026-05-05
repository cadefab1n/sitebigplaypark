import React, { useEffect, useState } from "react";
import { Link, Routes, Route, NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Calendar, Users, MessageSquare, Settings, LogOut, PieChart, Loader2 } from "lucide-react";
import { auth, db } from "../lib/firebase";
import { signOut } from "firebase/auth";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { Booking, Lead } from "../types";

export default function Admin() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100 pt-20">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200">
        <div className="p-6">
          <nav className="space-y-1">
            <AdminNavLink to="/admin" icon={<LayoutDashboard className="w-5 h-5" />} label="Dashboard" end />
            <AdminNavLink to="/admin/reservas" icon={<Calendar className="w-5 h-5" />} label="Reservas" />
            <AdminNavLink to="/admin/leads" icon={<MessageSquare className="w-5 h-5" />} label="Leads" />
            <AdminNavLink to="/admin/clientes" icon={<Users className="w-5 h-5" />} label="Clientes" />
            <AdminNavLink to="/admin/relatorios" icon={<PieChart className="w-5 h-5" />} label="Relatórios" />
            <AdminNavLink to="/admin/configuracoes" icon={<Settings className="w-5 h-5" />} label="Configurações" />
          </nav>
        </div>
        <div className="absolute bottom-0 w-64 p-6 border-t border-gray-200">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 text-red-500 font-medium hover:bg-red-50 w-full p-3 rounded-xl transition-colors"
          >
            <LogOut className="w-5 h-5" /> Sair
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-10">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="reservas" element={<AdminBookings />} />
          <Route path="leads" element={<AdminLeads />} />
          <Route path="*" element={<Placeholder title="Em breve" />} />
        </Routes>
      </main>
    </div>
  );
}

function AdminNavLink({ to, icon, label, end = false }: { to: string; icon: React.ReactNode; label: string; end?: boolean }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-3 p-3 rounded-xl transition-all font-medium ${
          isActive ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-gray-500 hover:bg-gray-50 hover:text-primary"
        }`
      }
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}

function Dashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const qb = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
    const unsubB = onSnapshot(qb, (snap) => {
      setBookings(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking)));
      setLoading(false);
    });

    const ql = query(collection(db, "leads"), orderBy("createdAt", "desc"));
    const unsubL = onSnapshot(ql, (snap) => {
      setLeads(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lead)));
    });

    return () => {
      unsubB();
      unsubL();
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-display font-bold text-dark mb-8">Bem-vindo, Administrador</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Reservas" value={bookings.length.toString()} sub="Histórico total" />
        <StatCard title="Leads Novos" value={leads.length.toString()} sub="Contatos pendentes" />
        <StatCard title="Faturamento Est." value={`R$ ${bookings.reduce((acc, b) => acc + (b.totalPrice || 0), 0)}`} sub="Estimativa" />
        <StatCard title="Pequenos Clientes" value={bookings.length.toString()} sub="Aniversariantes" />
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">Reservas Recentes</h3>
          <Link to="/admin/reservas" className="text-primary text-sm font-bold">Ver todas</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-sm font-caps border-b border-gray-100">
                <th className="pb-4">Criança</th>
                <th className="pb-4">Pacote</th>
                <th className="pb-4">Data</th>
                <th className="pb-4">Status</th>
                <th className="pb-4">WhatsApp</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {bookings.slice(0, 5).map((booking) => (
                <tr key={booking.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 font-medium">{booking.childName}</td>
                  <td className="py-4">{booking.packageId}</td>
                  <td className="py-4">{new Date(booking.date).toLocaleDateString('pt-BR')}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <a href={`https://wa.me/${booking.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="text-primary font-bold">Contato</a>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-400">Nenhuma reserva encontrada.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, sub }: { title: string; value: string; sub: string }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50">
      <p className="text-sm text-gray-400 font-caps mb-1">{title}</p>
      <h4 className="text-2xl font-bold mb-1">{value}</h4>
      <p className="text-xs text-secondary font-medium tracking-wide">{sub}</p>
    </div>
  );
}

function AdminBookings() {
  return <Placeholder title="Gestão de Reservas" />;
}

function AdminLeads() {
  return <Placeholder title="Gestão de Leads / CRM" />;
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
      <h3 className="text-2xl font-bold text-gray-200">{title}</h3>
    </div>
  );
}
