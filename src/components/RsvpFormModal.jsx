import React, { useEffect, useState } from 'react';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { X, Plus, Trash2, CheckCircle2, Lock } from 'lucide-react';
import { db } from '../firebase';

function formatWhatsApp(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

const COMPANION_TYPES = ['Adulto', 'Criança', 'Cônjuge', 'Filho(a)', 'Familiar', 'Amigo(a)'];
const MAX_COMPANIONS = 2;

export default function RsvpFormModal({ user, existingGuest, onClose, onSaved }) {
  const [name, setName] = useState(existingGuest?.name || '');
  const [whatsapp, setWhatsapp] = useState('');
  const [companions, setCompanions] = useState(
    (existingGuest?.companions || []).slice(0, MAX_COMPANIONS)
  );
  const [message, setMessage] = useState(existingGuest?.message || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [showSuccessBox, setShowSuccessBox] = useState(false);

  useEffect(() => {
    const loadPrivate = async () => {
      if (!existingGuest) return;
      try {
        const snap = await getDoc(doc(db, 'guests', user.uid, 'private', 'info'));
        if (snap.exists()) {
          const data = snap.data();
          setWhatsapp(data.whatsapp || '');
        }
      } catch (err) {
        console.error('Erro ao carregar dados privados:', err);
      }
    };
    loadPrivate();
  }, [existingGuest, user.uid]);

  const addCompanion = () => {
    if (companions.length >= MAX_COMPANIONS) return;
    setCompanions([...companions, { name: '', type: 'Adulto' }]);
  };

  const updateCompanion = (index, field, value) => {
    const updated = companions.map((c, i) => (i === index ? { ...c, [field]: value } : c));
    setCompanions(updated);
  };

  const removeCompanion = (index) => {
    setCompanions(companions.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Digite seu nome completo para confirmar presença.');
      return;
    }

    const cleanDigits = whatsapp.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      setError('Informe um WhatsApp válido com DDD.');
      return;
    }

    const validCompanions = companions
      .filter((c) => c.name.trim() !== '')
      .slice(0, MAX_COMPANIONS)
      .map((c) => ({ name: c.name.trim(), type: c.type }));

    setSaving(true);
    try {
      const publicRef = doc(db, 'guests', user.uid);
      const privateRef = doc(db, 'guests', user.uid, 'private', 'info');

      await setDoc(
        publicRef,
        {
          uid: user.uid,
          name: name.trim(),
          companions: validCompanions,
          totalPeople: 1 + validCompanions.length,
          message: message.trim(),
          confirmationSent: existingGuest?.confirmationSent || false,
          confirmationSentAt: existingGuest?.confirmationSentAt || null,
          createdAt: existingGuest?.createdAt || serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      await setDoc(
        privateRef,
        {
          email: user.email || '',
          whatsapp: whatsapp.trim(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      setShowSuccessBox(true);
    } catch (err) {
      console.error(err);
      setError('Erro ao salvar sua confirmação. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  if (showSuccessBox) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <div className="w-full max-w-md glass-card rounded-3xl p-7 sm:p-8 text-center border border-gold/40 shadow-2xl">
          <div className="w-14 h-14 rounded-full bg-[#4ADE80]/15 border border-[#4ADE80]/40 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-[#4ADE80]" />
          </div>

          <h3 className="text-xl font-bold text-gold mb-3">
            Presença Registrada!
          </h3>

          <p className="text-sm sm:text-base text-pearl leading-relaxed mb-4">
            A organização do evento realizará a confirmação do convite e de seus respectivos
            acompanhantes. Após a confirmação, a mensagem de confirmação será enviada pelo WhatsApp
            informado acima.
          </p>

          <div className="bg-night-950/70 border border-gold/25 rounded-xl px-4 py-2.5 text-xs text-mist mb-6">
            WhatsApp informado: <strong className="text-gold">{whatsapp}</strong>
          </div>

          <button
            type="button"
            onClick={onSaved}
            className="w-full bg-gold hover:bg-gold-light text-night-950 font-semibold py-3.5 rounded-xl transition-all"
          >
            Entendi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-lg glass-card rounded-3xl p-6 sm:p-8 my-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-mist hover:text-gold transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl sm:text-2xl font-bold text-gold">
          {existingGuest ? 'Atualizar minha confirmação' : 'Confirmar Presença'}
        </h2>
        <p className="text-xs sm:text-sm text-mist mt-1 mb-6">
          Preencha seus dados e adicione quem irá com você.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-pearl mb-1.5">Nome Completo *</label>
            <input
              type="text"
              required
              autoComplete="off"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu nome e sobrenome"
              className="w-full bg-night-950/70 border border-gold/25 rounded-xl px-4 py-3 text-sm text-pearl focus:outline-none focus:border-gold"
            />
          </div>

          <div>
            <label className="flex items-center justify-between text-xs font-medium text-pearl mb-1.5">
              <span>WhatsApp com DDD *</span>
              <span className="inline-flex items-center gap-1 text-[11px] text-mist font-normal">
                <Lock className="w-3 h-3 text-gold" /> Privado (apenas anfitriã vê)
              </span>
            </label>
            <input
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(formatWhatsApp(e.target.value))}
              placeholder="(35) 99999-9999"
              className="w-full bg-night-950/70 border border-gold/25 rounded-xl px-4 py-3 text-sm text-pearl focus:outline-none focus:border-gold"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-pearl">
                Acompanhantes ({companions.length}/{MAX_COMPANIONS})
              </label>
              {companions.length < MAX_COMPANIONS ? (
                <button
                  type="button"
                  onClick={addCompanion}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-gold hover:text-gold-light"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Adicionar Acompanhante
                </button>
              ) : (
                <span className="text-[11px] text-mist/80">
                  Limite máximo atingido
                </span>
              )}
            </div>

            {companions.length === 0 ? (
              <p className="text-xs text-mist/70 bg-night-950/40 border border-dashed border-gold/20 rounded-xl px-4 py-3">
                Nenhum acompanhante adicionado (presença individual).
              </p>
            ) : (
              <div className="space-y-2.5">
                {companions.map((comp, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input
                      type="text"
                      required
                      value={comp.name}
                      onChange={(e) => updateCompanion(idx, 'name', e.target.value)}
                      placeholder="Nome do acompanhante"
                      className="flex-1 bg-night-950/70 border border-gold/25 rounded-xl px-3 py-2.5 text-sm text-pearl focus:outline-none focus:border-gold"
                    />
                    <select
                      value={comp.type}
                      onChange={(e) => updateCompanion(idx, 'type', e.target.value)}
                      className="bg-night-950 border border-gold/25 rounded-xl px-2.5 py-2.5 text-xs text-pearl focus:outline-none focus:border-gold"
                    >
                      {COMPANION_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => removeCompanion(idx)}
                      className="p-2 text-[#F87171] hover:bg-[#F87171]/15 rounded-lg transition-colors"
                      aria-label="Remover acompanhante"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-pearl mb-1.5">
              Recado especial para a Leticia (opcional)
            </label>
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Deixe uma mensagem carinhosa..."
              className="w-full bg-night-950/70 border border-gold/25 rounded-xl px-4 py-2.5 text-sm text-pearl focus:outline-none focus:border-gold resize-none"
            />
          </div>

          {error && (
            <p className="text-xs text-[#F87171] bg-[#F87171]/10 border border-[#F87171]/30 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-night-950 font-semibold py-3.5 rounded-xl transition-all disabled:opacity-60"
          >
            <CheckCircle2 className="w-4 h-4" />
            {saving
              ? 'Salvando...'
              : existingGuest
              ? 'Atualizar minha confirmação'
              : 'Confirmar Presença'}
          </button>
        </form>
      </div>
    </div>
  );
}
