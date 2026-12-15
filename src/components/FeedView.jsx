import React, { useMemo, useState } from 'react';
import { signOut } from 'firebase/auth';
import {
  ArrowLeft,
  Search,
  LogOut,
  UserCheck,
  ShieldCheck,
  Download,
  Printer,
  LayoutGrid,
  Table as TableIcon,
  Users,
  CheckCircle2,
  Sparkles,
  Clock,
} from 'lucide-react';
import { auth } from '../firebase';
import AdminGuestModal from './AdminGuestModal';

export default function FeedView({
  user,
  isAdmin,
  guests,
  onOpenRsvp,
  onGoInvitation,
  onAdminLogin,
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'pending' | 'confirmed'
  const [viewMode, setViewMode] = useState('feed');
  const [selectedGuest, setSelectedGuest] = useState(null);

  const filteredGuests = useMemo(() => {
    const q = search.trim().toLowerCase();
    return guests.filter((g) => {
      const matchesSearch =
        !q ||
        g.name?.toLowerCase().includes(q) ||
        g.companions?.some((c) => c.name.toLowerCase().includes(q));

      if (!matchesSearch) return false;
      if (statusFilter === 'pending') return !g.confirmationSent;
      if (statusFilter === 'confirmed') return Boolean(g.confirmationSent);
      return true;
    });
  }, [guests, search, statusFilter]);

  const stats = useMemo(() => {
    const totalPeople = guests.reduce((acc, g) => acc + (g.totalPeople || 1), 0);
    const totalConfirmedByAdmin = guests.filter((g) => g.confirmationSent).length;
    const totalPending = guests.length - totalConfirmedByAdmin;
    return {
      totalGuests: guests.length,
      totalPeople,
      totalConfirmedByAdmin,
      totalPending,
    };
  }, [guests]);

  const handleExportCSV = () => {
    const header = ['Titular', 'Total Pessoas', 'Acompanhantes', 'Status Admin', 'Recado'];
    const rows = guests.map((g) => [
      `"${(g.name || '').replace(/"/g, '""')}"`,
      g.totalPeople || 1,
      `"${(g.companions || []).map((c) => `${c.name} (${c.type})`).join('; ')}"`,
      g.confirmationSent ? 'Confirmado pela Anfitriã' : 'Esperando confirmação da anfitriã',
      `"${(g.message || '').replace(/"/g, '""')}"`,
    ]);
    const csvContent = '\uFEFF' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'lista-convidados-leticia-15anos.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const getInitials = (name = '') =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0])
      .join('')
      .toUpperCase();

  return (
    <div className="min-h-screen pb-16">
      <header className="sticky top-0 z-30 bg-night-950/85 backdrop-blur-md border-b border-gold/20 no-print">
        <div className="max-w-4xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onGoInvitation}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-pearl hover:text-gold bg-night-900/90 border border-gold/30 px-3 py-2 rounded-xl transition-all shrink-0"
              title="Voltar para a página inicial do convite"
            >
              <ArrowLeft className="w-4 h-4 text-gold" />
              <span>Convite</span>
            </button>

            <button type="button" onClick={onGoInvitation} className="text-left group">
              <h1 className="text-base sm:text-lg font-bold text-gold group-hover:text-gold-light transition-colors leading-tight">
                15 Anos • Leticia
              </h1>
              <p className="text-xs text-mist">
                {stats.totalPeople}{' '}
                {stats.totalPeople === 1 ? 'pessoa na lista' : 'pessoas na lista'}
              </p>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-gold/15 text-gold border border-gold/40 px-3 py-1.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                Modo Administrador
              </span>
            ) : (
              !user && (
                <button
                  onClick={onAdminLogin}
                  className="inline-flex items-center gap-1 text-xs text-mist hover:text-gold border border-gold/25 px-2.5 py-1.5 rounded-xl transition-colors"
                  title="Acesso exclusivo da anfitriã"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                  Admin
                </button>
              )
            )}

            <button
              onClick={onOpenRsvp}
              className="inline-flex items-center gap-1.5 bg-gold hover:bg-gold-light text-night-950 text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl transition-all"
            >
              <UserCheck className="w-4 h-4" />
              Confirmar Presença
            </button>

            {user && (
              <button
                onClick={() => signOut(auth)}
                className="p-2 text-mist hover:text-[#F87171] rounded-xl transition-colors"
                title="Sair da conta Admin"
                aria-label="Sair"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
        {isAdmin && (
          <section className="space-y-3 no-print">
            <div className="grid grid-cols-3 gap-3">
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs text-mist">Total de Pessoas</p>
                <p className="text-2xl font-bold text-gold mt-1">{stats.totalPeople}</p>
              </div>
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs text-mist">Esperando</p>
                <p className="text-2xl font-bold text-pearl mt-1">{stats.totalPending}</p>
              </div>
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs text-mist">Confirmadas</p>
                <p className="text-2xl font-bold text-[#4ADE80] mt-1">
                  {stats.totalConfirmedByAdmin}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: `Todas (${stats.totalGuests})` },
                { id: 'pending', label: `Esperando (${stats.totalPending})` },
                { id: 'confirmed', label: `Confirmadas (${stats.totalConfirmedByAdmin})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
                    statusFilter === tab.id
                      ? 'bg-gold text-night-950 border-gold font-semibold'
                      : 'glass-card text-mist hover:text-pearl border-gold/25'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex bg-night-950/70 border border-gold/25 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('feed')}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
                    viewMode === 'feed' ? 'bg-gold text-night-950' : 'text-mist hover:text-pearl'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" /> Feed
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
                    viewMode === 'table' ? 'bg-gold text-night-950' : 'text-mist hover:text-pearl'
                  }`}
                >
                  <TableIcon className="w-3.5 h-3.5" /> Tabela
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportCSV}
                  className="inline-flex items-center gap-1.5 text-xs font-medium glass-card hover:border-gold/60 px-3 py-2 rounded-xl text-pearl transition-all"
                >
                  <Download className="w-3.5 h-3.5 text-gold" /> Exportar CSV
                </button>
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 text-xs font-medium glass-card hover:border-gold/60 px-3 py-2 rounded-xl text-pearl transition-all"
                >
                  <Printer className="w-3.5 h-3.5 text-gold" /> Imprimir Portaria (PDF)
                </button>
              </div>
            </div>
          </section>
        )}

        <div className="relative no-print">
          <Search className="w-4 h-4 text-gold/70 absolute left-4 top-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar convidado ou acompanhante..."
            className="w-full glass-card rounded-2xl pl-11 pr-4 py-3 text-sm text-pearl placeholder:text-mist/50 focus:outline-none focus:border-gold"
          />
        </div>

        <div className="hidden print-only mb-4">
          <h2 className="text-xl font-bold">Lista de Portaria — 15 Anos da Leticia</h2>
          <p className="text-sm">Total de pessoas na lista: {stats.totalPeople}</p>
        </div>

        {filteredGuests.length === 0 ? (
          <div className="glass-card rounded-3xl p-10 text-center">
            <Sparkles className="w-8 h-8 text-gold mx-auto mb-3 opacity-80" />
            <p className="text-pearl font-medium">Nenhum convidado encontrado.</p>
            <p className="text-xs text-mist mt-1">
              Seja o primeiro a confirmar presença clicando no botão acima.
            </p>
          </div>
        ) : viewMode === 'feed' ? (
          <div className="space-y-4">
            {filteredGuests.map((guest) => (
              <article
                key={guest.uid}
                onClick={() => isAdmin && setSelectedGuest(guest)}
                className={`glass-card rounded-2xl p-5 transition-all ${
                  isAdmin
                    ? 'cursor-pointer hover:border-gold/70 hover:shadow-lg hover:shadow-gold/10'
                    : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-gold font-bold text-sm shrink-0">
                      {getInitials(guest.name)}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-pearl leading-tight">
                        {guest.name}
                      </h3>
                      <span className="text-xs text-mist">
                        {guest.totalPeople || 1}{' '}
                        {(guest.totalPeople || 1) === 1 ? 'pessoa' : 'pessoas'}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full shrink-0 ${
                      guest.confirmationSent
                        ? 'bg-[#4ADE80]/15 text-[#4ADE80] border border-[#4ADE80]/30'
                        : 'bg-gold/15 text-gold border border-gold/30'
                    }`}
                  >
                    {guest.confirmationSent ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" /> Confirmado pela anfitriã
                      </>
                    ) : (
                      <>
                        <Clock className="w-3 h-3" /> Esperando confirmação da anfitriã
                      </>
                    )}
                  </span>
                </div>

                <div className="mt-4 pl-0 sm:pl-14">
                  {guest.companions && guest.companions.length > 0 ? (
                    <div>
                      <p className="text-xs text-mist mb-2 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-gold" />
                        Acompanhantes ({guest.companions.length}):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {guest.companions.map((comp, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 text-xs bg-lavender/20 border border-gold/25 text-pearl px-3 py-1 rounded-full"
                          >
                            {comp.name}
                            <span className="text-[10px] text-mist">• {comp.type}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-mist/75 italic">Presença individual</p>
                  )}

                  {guest.message && (
                    <p className="mt-3 pt-3 border-t border-gold/15 text-xs sm:text-sm text-mist italic">
                      “{guest.message}”
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-gold/20 text-gold">
                <tr>
                  <th className="p-4">Convidado</th>
                  <th className="p-4">Acompanhantes</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/10">
                {filteredGuests.map((g) => (
                  <tr
                    key={g.uid}
                    onClick={() => isAdmin && setSelectedGuest(g)}
                    className="hover:bg-gold/5 cursor-pointer"
                  >
                    <td className="p-4 font-medium text-pearl">{g.name}</td>
                    <td className="p-4 text-mist">
                      {g.companions?.length
                        ? g.companions.map((c) => `${c.name} (${c.type})`).join(', ')
                        : 'Individual'}
                    </td>
                    <td className="p-4 text-pearl">{g.totalPeople || 1}</td>
                    <td className="p-4">
                      {g.confirmationSent ? (
                        <span className="text-[#4ADE80]">Confirmada ✓</span>
                      ) : (
                        <span className="text-gold">Esperando</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {isAdmin && selectedGuest && (
        <AdminGuestModal guest={selectedGuest} onClose={() => setSelectedGuest(null)} />
      )}
    </div>
  );
}
