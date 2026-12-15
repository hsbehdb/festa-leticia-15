import React, { useEffect, useState } from 'react';
import { deleteDoc, doc, getDoc, serverTimestamp, updateDoc } from 'firebase/firestore';
import {
  X,
  Send,
  Copy,
  Check,
  Trash2,
  Phone,
  Mail,
  Users,
  MessageSquare,
  AlertTriangle,
} from 'lucide-react';
import { db } from '../firebase';

export default function AdminGuestModal({ guest, onClose }) {
  const [privateInfo, setPrivateInfo] = useState(null);
  const [loadingPrivate, setLoadingPrivate] = useState(true);
  const [copied, setCopied] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchPrivate = async () => {
      try {
        const snap = await getDoc(doc(db, 'guests', guest.uid, 'private', 'info'));
        setPrivateInfo(snap.exists() ? snap.data() : {});
      } catch (err) {
        console.error('Erro ao buscar dados privados:', err);
        setPrivateInfo({});
      } finally {
        setLoadingPrivate(false);
      }
    };
    fetchPrivate();
  }, [guest.uid]);

  const buildConfirmationText = () => {
    const companionsText =
      guest.companions && guest.companions.length > 0
        ? `Acompanhantes registrados: ${guest.companions
            .map((c) => `${c.name} (${c.type})`)
            .join(', ')}. `
        : 'Presença individual registrada. ';

    return `Olá, ${guest.name}! ✨ Sua presença nos 15 anos da Leticia está oficialmente confirmada! ${companionsText}Esperamos vocês no dia 06/02/2027 às 20h no Salão Petit Chateau (Paraisópolis - MG). 💜🏮`;
  };

  const handleSendWhatsApp = async () => {
    const rawDigits = (privateInfo?.whatsapp || '').replace(/\D/g, '');
    const phone = rawDigits.startsWith('55') ? rawDigits : `55${rawDigits}`;
    const text = encodeURIComponent(buildConfirmationText());

    window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener,noreferrer');

    try {
      await updateDoc(doc(db, 'guests', guest.uid), {
        confirmationSent: true,
        confirmationSentAt: serverTimestamp(),
      });
    } catch (err) {
      console.error('Erro ao atualizar status:', err);
    }
  };

  const handleCopyMessage = async () => {
    await navigator.clipboard.writeText(buildConfirmationText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDeleteGuest = async () => {
    setProcessing(true);
    try {
      await deleteDoc(doc(db, 'guests', guest.uid, 'private', 'info'));
      await deleteDoc(doc(db, 'guests', guest.uid));
      onClose();
    } catch (err) {
      console.error('Erro ao remover convidado:', err);
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-lg glass-card rounded-3xl p-6 sm:p-7 relative my-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-mist hover:text-gold"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-gold font-bold text-lg">
            {guest.name?.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h3 className="text-xl font-bold text-pearl">{guest.name}</h3>
            <span
              className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded-full mt-1 ${
                guest.confirmationSent
                  ? 'bg-[#4ADE80]/15 text-[#4ADE80] border border-[#4ADE80]/30'
                  : 'bg-gold/15 text-gold border border-gold/30'
              }`}
            >
              {guest.confirmationSent ? 'Confirmação Enviada ✓' : 'Aguardando confirmação'}
            </span>
          </div>
        </div>

        <div className="space-y-3 bg-night-950/60 border border-gold/20 rounded-2xl p-4 mb-5 text-sm">
          {loadingPrivate ? (
            <p className="text-mist text-xs">Carregando contato privado...</p>
          ) : (
            <>
              <div className="flex items-center gap-2.5 text-pearl">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>{privateInfo?.whatsapp || 'Não informado'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-mist">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span className="truncate">{privateInfo?.email || 'Não informado'}</span>
              </div>
              {privateInfo?.dietaryNotes && (
                <div className="pt-2 border-t border-gold/15 text-xs text-mist">
                  <strong className="text-pearl">Restrição / Obs:</strong>{' '}
                  {privateInfo.dietaryNotes}
                </div>
              )}
            </>
          )}

          <div className="pt-2 border-t border-gold/15">
            <div className="flex items-center gap-2 text-xs font-semibold text-gold mb-1.5">
              <Users className="w-3.5 h-3.5" />
              Acompanhantes ({guest.companions?.length || 0}) — Total: {guest.totalPeople || 1}{' '}
              pessoa(s)
            </div>
            {guest.companions?.length > 0 ? (
              <ul className="space-y-1 text-xs text-pearl pl-5 list-disc">
                {guest.companions.map((c, i) => (
                  <li key={i}>
                    {c.name} <span className="text-mist">({c.type})</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-mist">Presença individual</p>
            )}
          </div>

          {guest.message && (
            <div className="pt-2 border-t border-gold/15">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-gold mb-1">
                <MessageSquare className="w-3.5 h-3.5" /> Recado
              </div>
              <p className="text-xs italic text-mist">“{guest.message}”</p>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <button
            onClick={handleSendWhatsApp}
            disabled={loadingPrivate || !privateInfo?.whatsapp}
            className="w-full inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-night-950 font-semibold py-3 rounded-xl transition-all disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            Enviar Confirmação via WhatsApp
          </button>

          <button
            onClick={handleCopyMessage}
            className="w-full inline-flex items-center justify-center gap-2 bg-night-950/70 hover:bg-night-950 border border-gold/30 text-pearl text-sm font-medium py-2.5 rounded-xl transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-[#4ADE80]" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Mensagem copiada!' : 'Copiar mensagem de confirmação'}
          </button>

          {!confirmDelete ? (
            <button
              onClick={() => setConfirmDelete(true)}
              className="w-full inline-flex items-center justify-center gap-2 text-[#F87171] hover:bg-[#F87171]/10 border border-[#F87171]/30 text-sm font-medium py-2.5 rounded-xl transition-all mt-2"
            >
              <Trash2 className="w-4 h-4" />
              Remover Convidado
            </button>
          ) : (
            <div className="bg-[#F87171]/10 border border-[#F87171]/40 rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-start gap-2 text-xs text-[#F87171]">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Tem certeza que deseja remover <strong>{guest.name}</strong> e seus acompanhantes
                  da lista? Esta ação não pode ser desfeita.
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="flex-1 py-2 rounded-lg text-xs font-medium bg-night-950 text-mist hover:text-pearl"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleDeleteGuest}
                  disabled={processing}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold bg-[#F87171] text-night-950 hover:opacity-90"
                >
                  {processing ? 'Removendo...' : 'Sim, remover'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
