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
  const [authReady, setAuthReady] = useState(false);
  const [screen, setScreen] = useState('invitation');
  const [guests, setGuests] = useState([]);
  const [showRsvpModal, setShowRsvpModal] = useState(false);

  const isAdmin = isAdminEmail(user?.email);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser && screen === 'auth') {
        setScreen('feed');
      }
    });
    return () => unsub();
  }, [screen]);

  useEffect(() => {
    if (!user) {
      setGuests([]);
      return;
    }
    const q = query(collection(db, 'guests'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setGuests(list);
    });
    return () => unsub();
  }, [user]);

  const myGuest = guests.find((g) => g.uid === user?.uid);

  const handleEnterFromInvitation = () => {
    if (user) {
      setScreen('feed');
    } else {
      setScreen('auth');
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gold text-sm">
        Carregando...
      </div>
    );
  }

  return (
    <>
      {screen === 'invitation' && (
        <InvitationView onEnterClick={handleEnterFromInvitation} />
      )}

      {screen === 'auth' && !user && (
        <AuthView onBack={() => setScreen('invitation')} />
      )}

      {(screen === 'feed' || (screen === 'auth' && user)) && user && (
        <FeedView
          user={user}
          isAdmin={isAdmin}
          guests={guests}
          myGuest={myGuest}
          onOpenRsvp={() => setShowRsvpModal(true)}
          onGoInvitation={() => setScreen('invitation')}
        />
      )}

      {showRsvpModal && user && (
        <RsvpFormModal
          user={user}
          existingGuest={myGuest}
          onClose={() => setShowRsvpModal(false)}
          onSaved={() => setShowRsvpModal(false)}
        />
      )}
    </>
  );
}
