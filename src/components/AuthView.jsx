import React, { useState } from 'react';
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { ArrowLeft, Mail, Lock, User, Sparkles } from 'lucide-react';
import { auth, googleProvider } from '../firebase';

export default function AuthView({ onBack }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setError('Não foi possível entrar com o Google. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegister) {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (name.trim()) {
          await updateProfile(cred.user, { displayName: name.trim() });
        }
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('Este e-mail já possui conta. Faça login.');
      } else if (err.code === 'auth/weak-password') {
        setError('A senha precisa ter pelo menos 6 caracteres.');
      } else {
        setError('E-mail ou senha inválidos. Verifique os dados.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md glass-card rounded-3xl p-7 sm:p-9 shadow-2xl">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs text-mist hover:text-gold mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao convite
        </button>

        <div className="text-center mb-7">
          <p className="text-xs uppercase tracking-[0.25em] text-gold/80">15 Anos • Leticia</p>
          <h2 className="text-2xl font-bold text-pearl mt-1">
            {isRegister ? 'Criar sua conta' : 'Acesse para confirmar'}
          </h2>
          <p className="text-sm text-mist mt-1">
            Entre para confirmar sua presença e ver a lista de convidados.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 bg-pearl text-night-950 font-semibold py-3 px-4 rounded-xl hover:bg-white transition-all disabled:opacity-60"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.29v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.1z"
            />
            <path
              fill="#EA4335"
              d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76z"
            />
          </svg>
          Entrar com Google
        </button>

        <div className="flex items-center gap-3 my-6">
          <span className="h-px flex-1 bg-gold/20" />
          <span className="text-xs text-mist uppercase tracking-wider">ou com e-mail</span>
          <span className="h-px flex-1 bg-gold/20" />
        </div>

        <form onSubmit={handleEmailSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs text-mist mb-1.5">Seu nome</label>
              <div className="relative">
                <User className="w-4 h-4 text-gold/70 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Maria Clara"
                  className="w-full bg-night-950/70 border border-gold/25 rounded-xl pl-10 pr-4 py-3 text-sm text-pearl placeholder:text-mist/40 focus:outline-none focus:border-gold"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs text-mist mb-1.5">E-mail</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gold/70 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@email.com"
                className="w-full bg-night-950/70 border border-gold/25 rounded-xl pl-10 pr-4 py-3 text-sm text-pearl placeholder:text-mist/40 focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-mist mb-1.5">Senha</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gold/70 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                className="w-full bg-night-950/70 border border-gold/25 rounded-xl pl-10 pr-4 py-3 text-sm text-pearl placeholder:text-mist/40 focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-[#F87171] bg-[#F87171]/10 border border-[#F87171]/30 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-night-950 font-semibold py-3 rounded-xl transition-all disabled:opacity-60"
          >
            <Sparkles className="w-4 h-4" />
            {loading ? 'Aguarde...' : isRegister ? 'Criar Conta' : 'Entrar'}
          </button>
        </form>

        <p className="text-center text-xs text-mist mt-6">
          {isRegister ? 'Já tem conta?' : 'Primeira vez aqui?'}{' '}
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            className="text-gold hover:underline font-medium"
          >
            {isRegister ? 'Fazer login' : 'Criar conta'}
          </button>
        </p>
      </div>
    </div>
  );
}
