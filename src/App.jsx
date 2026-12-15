import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { auth, db, isAdminEmail } from './firebase';
import InvitationView from './components/InvitationView';
import AuthView from './components/AuthView';
import FeedView from './components/FeedView';
import RsvpFormModal from './components/RsvpFormModal';

export default function App() {
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState('invitation'); // 'invitation' | 'feed' | 'auth'
  const [guests, setGuests] = useState([]);
  const [showRsvpModal, setShowRsvpModal] = useState(false);

  const isAdmin = isAdminEmail(user?.email);

  // Observa login apenas para contas de Administrador
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser && screen === 'auth') {
        setScreen('feed');
      }
    });
    return () => unsub();
  }, [screen]);

  // Carrega a lista de convidados em tempo real para todos (sem exigir login)
  useEffect(() => {
    const q = query(collection(db, 'guests'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          uid: d.id,
          ...d.data(),
        }));
        setGuests(list);
      },
      (err) => {
        console.error('Erro ao carregar lista:', err);
      }
    );
    return () => unsub();
  }, []);

  const handleConfirmFromInvitation = () => {
    setScreen('feed');
    setShowRsvpModal(true);
  };

  const handleViewListFromInvitation = () => {
    setScreen('feed');
    setShowRsvpModal(false);
  };

  return (
    <>
      {screen === 'invitation' && (
        <InvitationView
          onConfirmClick={handleConfirmFromInvitation}
          onViewListClick={handleViewListFromInvitation}
          onAdminClick={() => setScreen(isAdmin ? 'feed' : 'auth')}
          isAdmin={isAdmin}
        />
      )}

      {screen === 'auth' && !user && (
        <AuthView onBack={() => setScreen('feed')} />
      )}

      {(screen === 'feed' || (screen === 'auth' && user)) && (
        <FeedView
          user={user}
          isAdmin={isAdmin}
          guests={guests}
          onOpenRsvp={() => setShowRsvpModal(true)}
          onGoInvitation={() => setScreen('invitation')}
          onAdminLogin={() => setScreen('auth')}
        />
      )}

      {showRsvpModal && (
        <RsvpFormModal
          onClose={() => setShowRsvpModal(false)}
          onSaved={() => setShowRsvpModal(false)}
        />
      )}
    </>
  );
}
