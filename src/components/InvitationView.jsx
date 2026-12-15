import React, { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, Heart, Sparkles, Navigation, Users, ShieldCheck } from 'lucide-react';
import LanternCanvas from './LanternCanvas';

const EVENT_DATE = new Date('2027-02-06T20:00:00-03:00').getTime();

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

      <main className="relative z-10 w-full max-w-2xl glass-card rounded-3xl p-6 sm:p-12 shadow-2xl border border-gold/30">
        <div className="relative border border-gold/35 rounded-2xl px-5 py-8 sm:px-10 sm:py-12 text-center">
          <span className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-gold rounded-tl-md" />
          <span className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-gold rounded-tr-md" />
          <span className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-gold rounded-bl-md" />
          <span className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-gold rounded-br-md" />

          <p className="font-poetic italic text-lg sm:text-xl text-mist leading-relaxed max-w-xl mx-auto">
            “Assim como as luzes que iluminam o céu, existem sonhos que nos guiam e nos mostram o
            caminho. Cada luz carrega um desejo, cada desejo um novo começo, e é com o coração cheio
            de gratidão que convido você para celebrar mais um capítulo da minha história.”
          </p>

          <div className="my-8">
            <p className="uppercase tracking-[0.35em] text-xs sm:text-sm text-gold/90 font-medium mb-2">
              Meus 15 anos
            </p>
            <h1 className="font-script text-7xl sm:text-8xl text-gold gold-glow leading-none">
              Leticia
            </h1>
            <div className="flex items-center justify-center gap-3 mt-3">
              <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold/60" />
              <Heart className="w-4 h-4 text-gold fill-gold/40" />
              <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold/60" />
            </div>
          </div>

          <p className="font-poetic italic text-base sm:text-lg text-pearl/90 max-w-lg mx-auto mb-8">
            Venha viver comigo essa noite especial, onde as luzes que guiam se transformam em
            momentos inesquecíveis!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-0 border-y border-gold/25 py-6 mb-8">
            <div className="flex flex-col items-center px-3">
              <Calendar className="w-5 h-5 text-gold mb-2" />
              <span className="text-xs uppercase tracking-widest text-mist">Data</span>
              <span className="text-sm sm:text-base font-semibold text-pearl mt-1">
                06/02/2027
              </span>
              <span className="text-xs text-mist">sábado</span>
            </div>

            <div className="flex flex-col items-center px-3 sm:border-x sm:border-gold/25">
              <Clock className="w-5 h-5 text-gold mb-2" />
              <span className="text-xs uppercase tracking-widest text-mist">Horário</span>
              <span className="text-sm sm:text-base font-semibold text-pearl mt-1">20h</span>
              <span className="text-xs text-mist">pontualmente</span>
            </div>

            <div className="flex flex-col items-center px-3">
              <MapPin className="w-5 h-5 text-gold mb-2" />
              <span className="text-xs uppercase tracking-widest text-mist">Local</span>
              <span className="text-sm sm:text-base font-semibold text-pearl mt-1">
                Salão Petit Chateau
              </span>
              <span className="text-xs text-mist">Paraisópolis, MG</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto mb-8">
            {[
              { label: 'Dias', value: countdown.days },
              { label: 'Horas', value: countdown.hours },
              { label: 'Min', value: countdown.minutes },
              { label: 'Seg', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-night-950/60 border border-gold/20 rounded-xl py-2.5 px-1"
              >
                <div className="text-xl sm:text-2xl font-bold text-gold tabular-nums">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="text-[11px] uppercase tracking-wider text-mist">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-3">
            <button
              onClick={onConfirmClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-night-950 font-semibold px-8 py-3.5 rounded-full shadow-lg shadow-gold/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4" />
              Confirmar Presença
            </button>

            <button
              onClick={onViewListClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-night-950/65 hover:bg-night-950 border border-gold/35 text-pearl text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full transition-all"
            >
              <Users className="w-4 h-4 text-gold" />
              Ver Lista de Confirmados
            </button>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-mist hover:text-gold transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                Ver rota no Google Maps
              </a>

              <span className="text-gold/30">•</span>

              <button
                onClick={onAdminClick}
                className="inline-flex items-center gap-1 text-xs text-mist/75 hover:text-gold transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-gold/80" />
                {isAdmin ? 'Painel Admin' : 'Área da Anfitriã'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
