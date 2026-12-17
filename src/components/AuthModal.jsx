import React, { useState, useEffect } from 'react';
import { 
  X, 
  Phone, 
  KeyRound, 
  ShieldCheck, 
  UserCheck, 
  Crown, 
  ArrowRight, 
  Clock, 
  RefreshCw, 
  AlertCircle,
  CheckCircle2,
  Info
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export default function AuthModal() {
  const { showAuthModal, setShowAuthModal, sendOtp, verifyOtp, activeOtpSession } = useAuth();
  const { lang, t } = useLanguage();
  const { showToast } = useData();

  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('INPUT'); // 'INPUT' | 'VERIFY'
  const [errorMsg, setErrorMsg] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [simulatedDeliveryNotice, setSimulatedDeliveryNotice] = useState(null);
  const [attemptsRemaining, setAttemptsRemaining] = useState(3);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Resend cooldown timer ticker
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

  if (!showAuthModal) return null;

  const handleSendOtp = (valToSend) => {
    setErrorMsg('');
    const target = (valToSend !== undefined ? valToSend : identifier).trim();

    if (!target) {
      setErrorMsg(t.valPhoneRequired);
      return;
    }

    setIsSubmitting(true);
    const res = sendOtp(target);
    setIsSubmitting(false);

    if (res.success) {
      setStep('VERIFY');
      setResendCooldown(60);
      setAttemptsRemaining(res.attemptsLeft || 3);
      setSimulatedDeliveryNotice({
        phone: res.targetId,
        otp: res.otp,
        name: res.name,
        isCommittee: res.isCommittee
      });
      // In development simulation, pre-populate for user convenience, but keep it editable
      setOtp(res.otp);
    } else {
      if (res.errorKey === 'authRateLimit') {
        setErrorMsg(`${t.authRateLimit} (${res.secondsWait || 60}s)`);
      } else {
        setErrorMsg(res.message || t.authOtpInvalid);
      }
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!otp || otp.trim().length === 0) {
      setErrorMsg(t.authEnterOtp);
      return;
    }

    setIsSubmitting(true);
    const res = verifyOtp(identifier, otp.trim());
    setIsSubmitting(false);

    if (res.success) {
      showToast(
        res.user.role === 'COMMITTEE'
          ? (lang === 'gu' 
              ? `જય શ્રી કૃષ્ણ, ${res.user.name}! કારોબારી સભ્ય તરીકે લોગિન સફળ.`
              : `Welcome, ${res.user.name}! Logged in as Committee Member (Full Access).`)
          : (lang === 'gu'
              ? `જય શ્રી કૃષ્ણ, ${res.user.name}! સભ્ય તરીકે લોગિન સફળ.`
              : `Welcome, ${res.user.name}! Logged in as Community Member (Self-Service).`)
      );

      handleClose();
    } else {
      if (res.attemptsLeft !== undefined) {
        setAttemptsRemaining(res.attemptsLeft);
      }
      setErrorMsg(t[res.errorKey] || res.message || t.authOtpInvalid);
    }
  };

  const handleQuickDemo = (demoNumber) => {
    setIdentifier(demoNumber);
    handleSendOtp(demoNumber);
  };

  const handleClose = () => {
    setShowAuthModal(false);
    setStep('INPUT');
    setIdentifier('');
    setOtp('');
    setErrorMsg('');
    setSimulatedDeliveryNotice(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border-2 border-amber-400">
        {/* Header with Temple Emblem */}
        <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-950 text-amber-200 p-5 flex items-center justify-between border-b border-amber-500/40">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Shree Kashi Vishwanath Mahadev"
              className="w-12 h-12 rounded-full border-2 border-amber-400 shadow object-cover"
            />
            <div className="text-left">
              <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider block font-gujarati">
                ॥ શ્રી કાશીવિશ્વનાથ મહાદેવ ॥
              </span>
              <h3 className="text-base font-extrabold text-white">
                {t.authModalTitle}
              </h3>
              <span className="text-[10px] text-amber-200">
                OTP Verification & Authorization
              </span>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-stone-300 hover:text-white p-1 rounded-lg hover:bg-red-900/60 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {step === 'INPUT' ? (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <span className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                  {t.authEnterPhone}
                </span>
                <p className="text-xs text-stone-500">
                  {t.authModalSubtitle}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex rounded-xl border-2 border-stone-300 focus-within:border-red-700 overflow-hidden">
                  <span className="bg-stone-100 text-stone-700 px-3.5 py-2.5 font-mono text-sm font-bold flex items-center border-r border-stone-300">
                    +91
                  </span>
                  <input
                    type="text"
                    placeholder="98250 12345"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className="flex-1 px-3 py-2 text-base font-mono font-bold tracking-wider focus:outline-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSendOtp();
                    }}
                  />
                </div>
                {errorMsg && (
                  <div className="p-2.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleSendOtp()}
                disabled={isSubmitting}
                className="w-full py-3.5 bg-gradient-to-r from-red-800 via-red-900 to-amber-900 text-amber-200 font-bold text-sm rounded-xl shadow-lg border border-amber-400 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{isSubmitting ? t.authSendingOtp : t.authSendOtpBtn}</span>
                <ArrowRight className="w-4 h-4 text-amber-300" />
              </button>

              {/* Quick Demo Logins for Pair Programming & Testing */}
              <div className="pt-3 border-t border-stone-200 space-y-2">
                <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wide block text-center">
                  {t.authQuickDemoTitle}
                </span>

                <button
                  type="button"
                  onClick={() => handleQuickDemo('9825012345')}
                  className="w-full p-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-left transition-colors cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Crown className="w-4 h-4 text-amber-700" />
                    <div>
                      <strong className="text-xs text-stone-900 block">
                        {t.authDemoCommittee}
                      </strong>
                      <span className="text-[10px] text-amber-800 font-mono">
                        Phone: 98250 12345 • Committee Panel Access
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded">
                    Committee
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemo('9825000001')}
                  className="w-full p-2.5 rounded-xl bg-stone-50 hover:bg-stone-100 border border-stone-200 text-left transition-colors cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-emerald-700" />
                    <div>
                      <strong className="text-xs text-stone-900 block">
                        {t.authDemoMember}
                      </strong>
                      <span className="text-[10px] text-stone-500 font-mono">
                        Phone: 98250 00001 • Own Household Vasti Patrak Edit
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    Member
                  </span>
                </button>
              </div>
            </div>
          ) : (
            /* OTP Verification Step */
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              {/* Simulated SMS Notification Card */}
              {simulatedDeliveryNotice && (
                <div className="bg-gradient-to-r from-emerald-50 via-amber-50 to-emerald-50 p-3.5 rounded-2xl border-2 border-amber-300 text-center space-y-1">
                  <span className="text-[11px] font-bold text-emerald-900 uppercase tracking-wider block">
                    ✨ Secure OTP Generated (5 Min Expiry)
                  </span>
                  <p className="text-xs text-stone-700">
                    {t.authOtpSentTo}: <strong>+91 {simulatedDeliveryNotice.phone}</strong> ({simulatedDeliveryNotice.name})
                  </p>
                  <div className="pt-1">
                    <span className="text-xs text-stone-500 block">Verification Code:</span>
                    <span className="text-2xl font-mono font-black text-red-900 tracking-widest bg-white px-4 py-1 rounded-lg border border-amber-400 inline-block mt-0.5 shadow-sm">
                      {simulatedDeliveryNotice.otp}
                    </span>
                  </div>
                  <div className="pt-1 text-[10px] text-stone-500 flex items-center justify-center gap-3">
                    <span className="flex items-center gap-1 text-emerald-700">
                      <Clock className="w-3 h-3" />
                      <span>Valid for 5 mins</span>
                    </span>
                    <span className="text-stone-400">•</span>
                    <span className="text-amber-800 font-bold">
                      {t.authOtpAttemptsLeft}: {attemptsRemaining}
                    </span>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide text-center">
                  {t.authEnterOtp}
                </label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="• • • •"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                  className="w-full text-center text-3xl font-mono font-bold tracking-[0.5em] py-3 rounded-xl border-2 border-stone-300 focus:border-red-700 focus:outline-none"
                  autoFocus
                />

                {errorMsg && (
                  <div className="p-2.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-gradient-to-r from-red-800 via-red-900 to-amber-900 text-amber-200 font-bold text-sm rounded-xl shadow-lg border border-amber-400 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <KeyRound className="w-4 h-4 text-amber-300" />
                <span>{isSubmitting ? t.authVerifying : t.authVerifyOtpBtn}</span>
              </button>

              <div className="flex items-center justify-between pt-2 text-xs">
                <button
                  type="button"
                  onClick={() => setStep('INPUT')}
                  className="text-stone-500 hover:text-stone-800 underline cursor-pointer"
                >
                  ← Change Number
                </button>

                {resendCooldown > 0 ? (
                  <span className="text-stone-400 font-mono text-[11px] flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{t.authResendCooldown} {resendCooldown}s</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSendOtp()}
                    className="text-red-900 font-bold hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>{t.authResendOtp}</span>
                  </button>
                )}
              </div>

              {/* Gateway Setup Note */}
              <div className="mt-3 p-2 bg-stone-50 rounded-lg border border-stone-200 text-[10px] text-stone-500 flex items-start gap-1.5">
                <Info className="w-3.5 h-3.5 shrink-0 text-stone-400 mt-0.5" />
                <span>
                  <strong>Production Gateway Note:</strong> In production, connect Twilio, Fast2SMS, or Firebase Phone Auth via server environment variables. Current dev simulation runs high-security local session verification with 5-minute expiry and attempt limits.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
