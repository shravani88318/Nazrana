import React, { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { X } from 'lucide-react';
import { auth, googleProvider } from '../lib/firebase';

type AuthMode = 'login' | 'register' | 'reset';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ open, onClose, onSuccess }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  if (!open) return null;

  const handleGoogleSignIn = async () => {
    setBusy(true);
    setErrorMsg('');
    setInfoMsg('');
    try {
      await signInWithPopup(auth, googleProvider);
      onSuccess?.();
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign in with Google.';
      setErrorMsg(msg);
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErrorMsg('');
    setInfoMsg('');
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        onSuccess?.();
        onClose();
      } else if (mode === 'register') {
        if (!name.trim() || !mobile.trim()) {
          setErrorMsg('Please enter your full name and mobile number.');
          setBusy(false);
          return;
        }
        localStorage.setItem('aurelia_pending_mobile', mobile.trim());
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(cred.user, { displayName: name.trim() });
        await sendEmailVerification(cred.user);
        setInfoMsg(
          'Account created! We sent a verification link to your email so you can place orders and earn loyalty points.'
        );
        onSuccess?.();
      } else {
        await sendPasswordResetEmail(auth, email.trim());
        setInfoMsg('Password reset link sent to your email address.');
      }
    } catch (err) {
      const raw = err instanceof Error ? err.message : String(err);
      if (raw.includes('operation-not-allowed')) {
        setErrorMsg(
          'Email/Password sign-in is not yet enabled in Firebase Console (Authentication -> Sign-in method). You can sign in immediately using Google below.'
        );
      } else if (raw.includes('invalid-credential') || raw.includes('wrong-password')) {
        setErrorMsg('Invalid email or password. Please try again or reset your password.');
      } else if (raw.includes('email-already-in-use')) {
        setErrorMsg('An account with this email already exists. Please sign in instead.');
      } else {
        setErrorMsg(raw);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1B18]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="bg-white border border-[#E6DFD5] rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#755B49] font-medium">
              NAZRANA Membership · नज़राना
            </p>
            <h2 id="auth-modal-title" className="font-display text-3xl text-[#403027] mt-0.5">
              {mode === 'login'
                ? 'Welcome Back'
                : mode === 'register'
                  ? 'Create Your Account'
                  : 'Reset Password'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="p-1.5 rounded-lg text-[#6B625B] hover:text-[#1E1B18] hover:bg-[#F2EDE6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={handleGoogleSignIn}
          className="w-full py-2.5 px-4 bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-sm font-medium text-[#1E1B18] hover:bg-[#F2EDE6] transition-colors flex items-center justify-center gap-2.5 mb-5"
        >
          <span className="w-4 h-4 rounded-full bg-[#1E1B18] text-[#FAF8F5] text-[10px] font-bold flex items-center justify-center">
            G
          </span>
          <span>Continue with Google</span>
        </button>

        <div className="relative flex items-center justify-center mb-5">
          <div className="border-t border-[#E6DFD5] w-full" />
          <span className="bg-white px-3 text-xs text-[#6B625B] whitespace-nowrap">
            or with email
          </span>
          <div className="border-t border-[#E6DFD5] w-full" />
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-lg bg-[#F7EFEF] border border-[#D8B8B8] text-xs text-[#8E3B46] leading-relaxed">
            {errorMsg}
          </div>
        )}

        {infoMsg && (
          <div className="mb-4 p-3 rounded-lg bg-[#EEF3EE] border border-[#C6D6C6] text-xs text-[#2E4D31] leading-relaxed">
            {infoMsg}
          </div>
        )}

        <form onSubmit={handleEmailSubmit} className="space-y-3.5">
          {mode === 'register' && (
            <>
              <div>
                <label htmlFor="auth-name" className="block text-xs font-medium text-[#1E1B18] mb-1">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Clara Bennett"
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                />
              </div>
              <div>
                <label htmlFor="auth-mobile" className="block text-xs font-medium text-[#1E1B18] mb-1">
                  Mobile Number
                </label>
                <input
                  id="auth-mobile"
                  type="tel"
                  required
                  maxLength={24}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+1 (555) 234-8910"
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
                />
              </div>
            </>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-medium text-[#1E1B18] mb-1">
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
            />
          </div>

          {mode !== 'reset' && (
            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-medium text-[#1E1B18] mb-1"
              >
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9C7A47]"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full py-2.5 px-4 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] disabled:opacity-50 transition-colors"
          >
            {busy
              ? 'Please wait...'
              : mode === 'login'
                ? 'Sign In'
                : mode === 'register'
                  ? 'Register & Claim 100 Bonus Points'
                  : 'Send Reset Link'}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-[#E6DFD5] flex items-center justify-between text-xs text-[#6B625B]">
          {mode === 'login' ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setErrorMsg('');
                  setInfoMsg('');
                }}
                className="hover:text-[#1E1B18] underline underline-offset-4"
              >
                New customer? Register
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('reset');
                  setErrorMsg('');
                  setInfoMsg('');
                }}
                className="hover:text-[#1E1B18] underline underline-offset-4"
              >
                Forgot password?
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg('');
                setInfoMsg('');
              }}
              className="hover:text-[#1E1B18] underline underline-offset-4"
            >
              Already have an account? Sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
