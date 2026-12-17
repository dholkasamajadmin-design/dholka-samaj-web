import React, { useState, useEffect } from 'react';
import { 
  X, 
  Mail, 
  KeyRound, 
  ShieldCheck, 
  Clock, 
  RefreshCw, 
  AlertCircle, 
  CheckCircle2, 
  Lock,
  ArrowRight,
  Info,
  Server
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export default function AdminLoginModal() {
  const { showAdminLoginModal, setShowAdminLoginModal, sendAdminEmailOtp, verifyAdminEmailOtp } = useAuth();
  const { lang } = useLanguage();
  const { showToast, adminConfig } = useData();

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('INPUT'); // 'INPUT' | 'VERIFY'
  const [errorMsg, setErrorMsg] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [expiryCountdown, setExpiryCountdown] = useState(300); // 5 minutes (300s)
  const [attemptsRemaining, setAttemptsRemaining] = useState(3);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [simulatedNotice, setSimulatedNotice] = useState(null);

  // Resend Cooldown Timer
  useEffect(() => {
    let timer = null;
    if (resendCooldown > 0) {
      timer = setInterval(() => {
        setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [resendCooldown]);

  // 5-Minute OTP Expiry Countdown
  useEffect(() => {
    let timer = null;
    if (step === 'VERIFY' && expiryCountdown > 0) {
      timer = setInterval(() => {
        setExpiryCountdown((prev) => {
          if (prev <= 1) {
            setErrorMsg("This OTP has expired (5-minute limit exceeded). Please request a fresh OTP.");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [step, expiryCountdown]);

  if (!showAdminLoginModal) return null;

  const handleSendOtp = (e) => {
    if (e) e.preventDefault();
    setErrorMsg('');

    const targetEmail = (email || '').trim().toLowerCase();
    if (!targetEmail || !targetEmail.includes('@')) {
      setErrorMsg("Please enter a valid administrator email address.");
      return;
    }

    setIsSubmitting(true);
    const res = sendAdminEmailOtp(targetEmail);
    setIsSubmitting(false);

    if (res.success) {
      setStep('VERIFY');
      setResendCooldown(60);
      setExpiryCountdown(300);
      setAttemptsRemaining(res.attemptsLeft || 3);
      setSimulatedNotice({
        email: res.email,
        otp: res.otpCode,
        smtpConfigured: res.smtpConfigured,
        smtpNotes: res.smtpNotes
      });
      setOtp(res.otpCode || '');
    } else {
      setErrorMsg(res.message || "Failed to generate admin OTP.");
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!otp || otp.trim().length === 0) {
      setErrorMsg("Please enter the 6-digit OTP code sent to your email.");
      return;
    }

    if (expiryCountdown <= 0) {
      setErrorMsg("This OTP has expired. Please request a new OTP code.");
      return;
    }

    setIsSubmitting(true);
    const res = verifyAdminEmailOtp(email, otp.trim());
    setIsSubmitting(false);

    if (res.success) {
      showToast("Administrator authentication successful. Welcome to the Central Admin Panel!");
      setShowAdminLoginModal(false);
      setStep('INPUT');
      setOtp('');
      setErrorMsg('');
      setSimulatedNotice(null);
    } else {
      setErrorMsg(res.message || "Invalid OTP code entered.");
      if (res.attemptsLeft !== undefined) {
        setAttemptsRemaining(res.attemptsLeft);
      }
    }
  };

  const formatCountdown = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-stone-900 border-2 border-amber-500/70 rounded-3xl shadow-2xl overflow-hidden text-stone-100 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-red-950 via-stone-900 to-amber-950 p-6 border-b border-amber-500/30 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-red-600 p-0.5 shadow-lg flex items-center justify-center">
              <div className="w-full h-full bg-stone-900 rounded-[14px] flex items-center justify-center">
                <Lock className="w-6 h-6 text-amber-400" />
              </div>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 block font-mono">
                Security Level 1 • Admin Access
              </span>
              <h2 className="text-xl font-black text-white font-cinzel">
                Admin Panel Login
              </h2>
              <span className="text-xs text-stone-300 font-sans">
                Email OTP Verification
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setShowAdminLoginModal(false);
              setStep('INPUT');
              setErrorMsg('');
            }}
            className="p-1.5 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {errorMsg && (
            <div className="p-3.5 bg-red-950/80 border border-red-500/60 rounded-xl text-red-200 text-xs flex items-start gap-2.5 shadow-sm">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div className="leading-relaxed font-sans">{errorMsg}</div>
            </div>
          )}

          {step === 'INPUT' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-amber-300 uppercase tracking-wider mb-2">
                  Registered Admin Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter registered admin email"
                    className="w-full pl-11 pr-4 py-3 bg-stone-800/90 border border-stone-700 focus:border-amber-400 rounded-xl text-sm font-medium text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all font-mono"
                    required
                  />
                </div>
                <p className="text-[11px] text-stone-400 mt-2 leading-relaxed">
                  Only the single registered Samaj administrator email account has administrative privileges.
                </p>
              </div>

              <div className="p-3 bg-stone-800/50 border border-stone-700/60 rounded-xl space-y-1.5 text-xs text-stone-300">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Strict Security Protocol</span>
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-[11px] text-stone-400">
                  <li>No mobile phone number or SMS required for admin login</li>
                  <li>One-time password (OTP) sent directly to authorized email</li>
                  <li>5-minute OTP expiration & 3-attempt lockouts</li>
                  <li>No public self-registration allowed</li>
                </ul>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-black text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer border border-amber-300 disabled:opacity-50"
              >
                <span>{isSubmitting ? "Generating OTP..." : "Send Admin Email OTP"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              {/* Notice Banner */}
              <div className="p-3.5 bg-amber-950/40 border border-amber-500/40 rounded-xl text-xs space-y-1.5">
                <div className="flex items-center justify-between text-amber-300 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>OTP Expires in: {formatCountdown(expiryCountdown)}</span>
                  </span>
                  <span className="text-[11px] bg-red-950 px-2 py-0.5 rounded border border-red-500/40 font-mono text-red-200">
                    {attemptsRemaining} attempts left
                  </span>
                </div>
                <p className="text-[11px] text-stone-300">
                  6-digit verification code generated for <strong className="text-white font-mono">{email}</strong>.
                </p>
              </div>

              {/* Dev Simulation / Status Info */}
              {simulatedNotice && (
                <div className="p-3 bg-stone-800/80 border border-amber-400/40 rounded-xl text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-amber-400 flex items-center gap-1">
                      <Server className="w-3 h-3" />
                      <span>Email Service Telemetry</span>
                    </span>
                    <span className="text-[10px] bg-amber-400/20 text-amber-300 font-mono px-1.5 py-0.5 rounded border border-amber-400/30">
                      {simulatedNotice.smtpConfigured ? "SMTP Connected" : "Local Dev Verification"}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-300">
                    OTP Code: <strong className="text-amber-300 font-mono text-sm tracking-widest">{simulatedNotice.otp}</strong>
                  </p>
                  <p className="text-[10px] text-stone-400">
                    In production, SMTP server or Firebase Email Auth delivers this directly to inbox.
                  </p>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-amber-300 uppercase tracking-wider mb-2">
                  Enter 6-Digit Verification Code
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                    placeholder="Enter 6-digit OTP"
                    className="w-full pl-11 pr-4 py-3 bg-stone-800 border border-stone-700 focus:border-amber-400 rounded-xl text-center text-lg font-mono font-black tracking-widest text-white focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                    autoFocus
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setStep('INPUT');
                    setErrorMsg('');
                  }}
                  className="text-xs text-stone-400 hover:text-white underline cursor-pointer"
                >
                  Change Email
                </button>

                <button
                  type="button"
                  disabled={resendCooldown > 0}
                  onClick={() => handleSendOtp(null)}
                  className="text-xs text-amber-400 hover:text-amber-300 font-semibold disabled:text-stone-500 cursor-pointer flex items-center gap-1"
                >
                  <RefreshCw className={`w-3 h-3 ${resendCooldown > 0 ? '' : 'animate-spin'}`} />
                  <span>
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend OTP"}
                  </span>
                </button>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || expiryCountdown <= 0}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-black text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer border border-emerald-400 disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isSubmitting ? "Verifying..." : "Verify & Access Admin Panel"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
