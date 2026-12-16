import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Navigation,
  Users,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import LanternCanvas from './LanternCanvas';

const EVENT_DATE = new Date('2027-02-06T20:00:00-03:00').getTime();

function CoronaSunCrest() {
  return (
    <div className="relative flex items-center justify-center w-16 h-16 mx-auto mb-3">
      <div className="absolute inset-0 rounded-full bg-gold/25 blur-xl lantern-aura" />
      <svg
        viewBox="0 0 100 100"
        className="w-14 h-14 text-gold sun-crest-spin drop-shadow-[0_0_10px_rgba(251,191,36,0.65)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Raios principais de 8 pontas do reino de Corona */}
        <path
          d="M50 4 L55 26 L50 22 L45 26 Z
             M50 96 L55 74 L50 78 L45 74 Z
             M4 50 L26 45 L22 50 L26 55 Z
             M96 50 L74 45 L78 50 L74 55 Z
             M17 17 L35 29 L29 31 L29 35 Z
             M83 17 L65 29 L71 31 L71 35 Z
             M17 83 L35 71 L29 69 L29 65 Z
             M83 83 L65 71 L71 69 L71 65 Z"
          fill="currentColor"
        />
        {/* Anel externo e interno */}
        <circle cx="50" cy="50" r="21" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="50" cy="50" r="14" stroke="currentColor" strokeWidth="1.2" opacity="0.75" />
        {/* Núcleo radiante */}
        <circle cx="50" cy="50" r="7" fill="currentColor" />
      </svg>
    </div>
  );
}

export default function InvitationView({
  onConfirmClick,
  onViewListClick,
  onAdminClick,
  isAdmin,
}) {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const updateTimer = () => {
      const diff = Math.max(0, EVENT_DATE - Date.now());
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Sal%C3%A3o+Petit+Chateau,+Parais%C3%B3polis+MG';

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-10 overflow-hidden">
      <LanternCanvas />

      <main className="relative z-10 w-full max-w-2xl glass-card rounded-[2rem] p-3.5 sm:p-6 shadow-2xl">
        {/* Moldura dupla real com cantoneiras ornamentadas */}
        <div className="relative border border-gold/45 rounded-[1.5rem] px-5 py-8 sm:px-11 sm:py-12 text-center bg-gradient-to-b from-white/[0.03] to-transparent">
          {/* Cantoneiras iluminadas */}
          <span className="absolute -top-1.5 -left-1.5 w-7 h-7 border-t-2 border-l-2 border-gold rounded-tl-xl shadow-[-2px_-2px_10px_rgba(251,191,36,0.35)]" />
          <span className="absolute -top-1.5 -right-1.5 w-7 h-7 border-t-2 border-r-2 border-gold rounded-tr-xl shadow-[2px_-2px_10px_rgba(251,191,36,0.35)]" />
          <span className="absolute -bottom-1.5 -left-1.5 w-7 h-7 border-b-2 border-l-2 border-gold rounded-bl-xl shadow-[-2px_2px_10px_rgba(251,191,36,0.35)]" />
          <span className="absolute -bottom-1.5 -right-1.5 w-7 h-7 border-b-2 border-r-2 border-gold rounded-br-xl shadow-[2px_2px_10px_rgba(251,191,36,0.35)]" />

          {/* Brasão do Sol de Corona */}
          <CoronaSunCrest />

          {/* Texto poético */}
          <p className="font-poetic italic text-lg sm:text-xl text-pearl/90 leading-relaxed max-w-xl mx-auto">
            “Assim como as luzes que iluminam o céu, existem sonhos que nos guiam e nos mostram o
            caminho. Cada luz carrega um desejo, cada desejo um novo começo, e é com o coração cheio
            de gratidão que convido você para celebrar mais um capítulo da minha história.”
          </p>

          {/* Título principal com halo luminoso */}
          <div className="relative my-8">
            <div className="absolute inset-x-12 top-1/2 -translate-y-1/2 h-24 bg-gold/20 blur-3xl rounded-full pointer-events-none lantern-aura" />

            <p className="relative uppercase tracking-[0.42em] text-[11px] sm:text-xs text-gold font-semibold mb-2">
              ✦ Meus 15 Anos ✦
            </p>
            <h1 className="relative font-script text-7xl sm:text-8xl text-gold gold-glow leading-none py-1">
              Leticia
            </h1>
            <div className="relative flex items-center justify-center gap-3 mt-3">
              <span className="h-px w-16 bg-gradient-to-r from-transparent via-gold/70 to-gold" />
              <span className="w-2 h-2 rotate-45 bg-gold shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent via-gold/70 to-gold" />
            </div>
          </div>

          <p className="font-poetic italic text-base sm:text-lg text-mist max-w-lg mx-auto mb-8">
            Venha viver comigo essa noite especial, onde as luzes que guiam se transformam em
            momentos inesquecíveis!
          </p>

          {/* Cartões de Data, Horário e Local */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
            <div className="bg-night-950/55 border border-gold/25 rounded-2xl py-4 px-3 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center mb-2">
                <Calendar className="w-4 h-4 text-gold" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-mist">Data</span>
              <span className="text-sm sm:text-base font-bold text-pearl mt-0.5">06/02/2027</span>
              <span className="text-xs text-gold/85">Sábado</span>
            </div>

            <div className="bg-night-950/55 border border-gold/25 rounded-2xl py-4 px-3 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center mb-2">
                <Clock className="w-4 h-4 text-gold" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-mist">Horário</span>
              <span className="text-sm sm:text-base font-bold text-pearl mt-0.5">20h</span>
              <span className="text-xs text-gold/85">Pontualmente</span>
            </div>

            <div className="bg-night-950/55 border border-gold/25 rounded-2xl py-4 px-3 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center mb-2">
                <MapPin className="w-4 h-4 text-gold" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-mist">Local</span>
              <span className="text-sm sm:text-base font-bold text-pearl mt-0.5">
                Salão Petit Chateau
              </span>
              <span className="text-xs text-gold/85">Paraisópolis, MG</span>
            </div>
          </div>

          {/* Contagem regressiva em medalhões */}
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5 max-w-md mx-auto mb-9">
            {[
              { label: 'Dias', value: countdown.days },
              { label: 'Horas', value: countdown.hours },
              { label: 'Min', value: countdown.minutes },
              { label: 'Seg', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="relative bg-gradient-to-b from-night-900/90 to-night-950/90 border border-gold/30 rounded-2xl py-3 px-1 shadow-inner"
              >
                <span className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
                <div className="text-xl sm:text-2xl font-bold text-gold tabular-nums drop-shadow-[0_0_8px_rgba(251,191,36,0.35)]">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-mist mt-0.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Botões principais redesenhados */}
          <div className="flex flex-col items-center gap-3.5 max-w-sm mx-auto">
            <button
              onClick={onConfirmClick}
              className="btn-rapunzel-primary w-full group flex items-center justify-between px-5 py-4 rounded-2xl font-bold text-sm sm:text-base tracking-wide"
            >
              <span className="w-8 h-8 rounded-full bg-night-950/15 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-night-950" />
              </span>
              <span>Confirmar Presença</span>
              <ChevronRight className="w-5 h-5 text-night-950/80 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={onViewListClick}
              className="btn-rapunzel-secondary w-full group flex items-center justify-between px-5 py-3.5 rounded-2xl font-medium text-xs sm:text-sm"
            >
              <span className="w-8 h-8 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0">
                <Users className="w-4 h-4 text-gold" />
              </span>
              <span>Ver Lista de Confirmados</span>
              <ChevronRight className="w-4 h-4 text-gold/70 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Links auxiliares em pílulas delicadas */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-7 pt-5 border-t border-gold/20">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-pearl/90 hover:text-gold bg-night-950/60 hover:bg-night-950 border border-gold/25 px-3.5 py-2 rounded-full transition-all"
            >
              <Navigation className="w-3.5 h-3.5 text-gold" />
              Como Chegar (Maps)
            </a>

            <button
              onClick={onAdminClick}
              className="inline-flex items-center gap-1.5 text-xs text-pearl/90 hover:text-gold bg-night-950/60 hover:bg-night-950 border border-gold/25 px-3.5 py-2 rounded-full transition-all"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-gold" />
              {isAdmin ? 'Painel Admin' : 'Área da Anfitriã'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
