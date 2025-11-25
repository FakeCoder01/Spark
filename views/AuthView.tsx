
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthStep, Language } from '../types';
import { translations } from '../translations';
import { Mail, Lock, User, ArrowRight, ArrowLeft, KeyRound, CheckCircle2, Globe } from 'lucide-react';

interface AuthViewProps {
  onLogin: () => void;
  lang: Language;
  setLang: (l: Language) => void;
}

const AuthView: React.FC<AuthViewProps> = ({ onLogin, lang, setLang }) => {
  const [step, setStep] = useState<AuthStep>(AuthStep.LOGIN);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);

  const t = translations[lang];

  // Helper for inputs
  const InputField = ({ icon: Icon, type, placeholder, value, onChange }: any) => (
    <div className="relative mb-4">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Icon className="text-gray-500" size={20} />
      </div>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-surface border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary transition-colors placeholder-gray-500"
      />
    </div>
  );

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // Auto focus next
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const variants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
             <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-pulse-slow"></div>
             <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] animate-pulse-slow"></div>
        </div>

        {/* Language Toggle */}
        <div className="absolute top-6 right-6 z-50">
            <button 
                onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-400 hover:text-white transition-colors"
            >
                <Globe size={14} />
                {lang === 'en' ? 'EN' : 'RU'}
            </button>
        </div>

        <div className="w-full max-w-md z-10">
            <div className="text-center mb-10">
                <div className="w-20 h-20 bg-gradient-to-tr from-primary to-secondary rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-primary/30 rotate-3">
                    <span className="text-4xl">🔥</span>
                </div>
                <h1 className="text-4xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                    SPARK
                </h1>
            </div>

            <AnimatePresence mode="wait">
                {/* LOGIN SCREEN */}
                {step === AuthStep.LOGIN && (
                    <motion.div key="login" variants={variants} initial="initial" animate="animate" exit="exit">
                        <h2 className="text-2xl font-bold text-white mb-2">{t.welcomeBack}</h2>
                        <p className="text-gray-400 mb-8">{t.loginSubtitle}</p>

                        <InputField 
                            icon={Mail} type="email" placeholder={t.email} 
                            value={email} onChange={(e: any) => setEmail(e.target.value)} 
                        />
                        <InputField 
                            icon={Lock} type="password" placeholder={t.password} 
                            value={password} onChange={(e: any) => setPassword(e.target.value)} 
                        />

                        <div className="flex justify-end mb-6">
                            <button 
                                onClick={() => setStep(AuthStep.FORGOT_PASSWORD)}
                                className="text-sm text-primary hover:text-primary/80 font-medium"
                            >
                                {t.forgotPassword}
                            </button>
                        </div>

                        <button 
                            onClick={onLogin}
                            className="w-full py-4 bg-primary rounded-xl text-white font-bold text-lg shadow-lg shadow-primary/25 hover:scale-[1.02] transition-transform mb-6"
                        >
                            {t.login}
                        </button>

                        <p className="text-center text-gray-400 text-sm">
                            {t.noAccount} <button onClick={() => setStep(AuthStep.REGISTER)} className="text-white font-bold hover:underline">{t.register}</button>
                        </p>
                    </motion.div>
                )}

                {/* REGISTER SCREEN */}
                {step === AuthStep.REGISTER && (
                    <motion.div key="register" variants={variants} initial="initial" animate="animate" exit="exit">
                        <h2 className="text-2xl font-bold text-white mb-2">{t.createAccount}</h2>
                        <p className="text-gray-400 mb-8">{t.registerSubtitle}</p>

                        <InputField icon={User} type="text" placeholder={t.name} />
                        <InputField icon={Mail} type="email" placeholder={t.email} />
                        <InputField icon={Lock} type="password" placeholder={t.password} />
                        <InputField icon={User} type="number" placeholder={t.age} />

                        <div className="flex items-start gap-2 mb-6">
                            <input type="checkbox" className="mt-1 accent-primary" />
                            <p className="text-xs text-gray-500 leading-tight">I certify that I am at least 18 years old and allow NSFW content if I choose premium features.</p>
                        </div>

                        <button 
                            onClick={() => setStep(AuthStep.OTP_VERIFY)} // Go to OTP after register
                            className="w-full py-4 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-bold text-lg shadow-lg hover:scale-[1.02] transition-transform mb-6"
                        >
                            {t.register}
                        </button>

                        <p className="text-center text-gray-400 text-sm">
                            {t.hasAccount} <button onClick={() => setStep(AuthStep.LOGIN)} className="text-white font-bold hover:underline">{t.login}</button>
                        </p>
                    </motion.div>
                )}

                {/* FORGOT PASSWORD */}
                {step === AuthStep.FORGOT_PASSWORD && (
                    <motion.div key="forgot" variants={variants} initial="initial" animate="animate" exit="exit">
                        <button onClick={() => setStep(AuthStep.LOGIN)} className="mb-6 text-gray-400 hover:text-white flex items-center gap-2"><ArrowLeft size={16}/> Back</button>
                        <h2 className="text-2xl font-bold text-white mb-2">{t.forgotPassword}</h2>
                        <p className="text-gray-400 mb-8">Enter your email and we'll send you a code to reset your password.</p>

                        <InputField icon={Mail} type="email" placeholder={t.email} value={email} onChange={(e: any) => setEmail(e.target.value)} />

                        <button 
                            onClick={() => setStep(AuthStep.OTP_VERIFY)}
                            className="w-full py-4 bg-surface border border-white/20 rounded-xl text-white font-bold hover:bg-white/5 transition-colors"
                        >
                            {t.sendCode}
                        </button>
                    </motion.div>
                )}

                {/* OTP VERIFY */}
                {step === AuthStep.OTP_VERIFY && (
                    <motion.div key="otp" variants={variants} initial="initial" animate="animate" exit="exit">
                         <h2 className="text-2xl font-bold text-white mb-2">{t.verifyEmail}</h2>
                         <p className="text-gray-400 mb-8">{t.enterOtp}</p>

                         <div className="flex gap-4 justify-center mb-8">
                             {otp.map((digit, idx) => (
                                 <input
                                    key={idx}
                                    id={`otp-${idx}`}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                                    className="w-14 h-16 bg-surface border border-white/10 rounded-xl text-center text-2xl font-bold text-white focus:border-primary outline-none"
                                 />
                             ))}
                         </div>

                         <button 
                            onClick={() => {
                                // Logic: If coming from Register -> Login, If Forgot -> Reset
                                // For mock, let's assume if password is empty we are in forgot flow
                                if (password) onLogin();
                                else setStep(AuthStep.RESET_PASSWORD);
                            }}
                            className="w-full py-4 bg-primary rounded-xl text-white font-bold shadow-lg hover:opacity-90 transition-opacity"
                        >
                            {t.verify}
                        </button>
                    </motion.div>
                )}

                {/* RESET PASSWORD */}
                {step === AuthStep.RESET_PASSWORD && (
                    <motion.div key="reset" variants={variants} initial="initial" animate="animate" exit="exit">
                        <h2 className="text-2xl font-bold text-white mb-2">{t.resetPassword}</h2>
                        <InputField icon={Lock} type="password" placeholder={t.newPassword} />
                        <InputField icon={KeyRound} type="password" placeholder={t.confirmPassword} />

                         <button 
                            onClick={() => setStep(AuthStep.LOGIN)}
                            className="w-full py-4 bg-green-500 rounded-xl text-white font-bold shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                        >
                            <CheckCircle2 /> Update Password
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    </div>
  );
};

export default AuthView;
