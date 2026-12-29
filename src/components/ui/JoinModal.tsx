import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { PRICING_TIERS } from '../../data/gymData';

interface JoinModalProps {
  open: boolean;
  initialPlan?: string;
  contextLabel?: string;
  onClose: () => void;
}

export function JoinModal({ open, initialPlan = 'PRO', contextLabel, onClose }: JoinModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [plan, setPlan] = useState(initialPlan);
  const [goal, setGoal] = useState('Strength & Conditioning');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setPlan(initialPlan);
    setSubmitted(false);
    setError('');
  }, [initialPlan, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const digits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="join-modal-title"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/82 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[92svh] w-full max-w-lg overflow-y-auto border border-white/12 bg-[#0F0F12] p-5 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close membership dialog"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center text-white/60 transition-colors hover:text-[#C8FF00]"
            >
              <X className="h-5 w-5" />
            </button>

            {!submitted ? (
              <>
                <p className="text-xs tracking-[0.08em] text-[#C8FF00]">
                  {contextLabel || 'Membership & Private Tour'}
                </p>
                <h2
                  id="join-modal-title"
                  className="font-display-cond mt-2 text-4xl uppercase text-[#F4F4F0] sm:text-5xl"
                >
                  Start Your Training
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#9A9AA2]">
                  Book a complimentary floor walkthrough and movement screen at Iron Cult.
                  No obligation, no sales pressure.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="member-name" className="mb-1.5 block text-xs text-[#9A9AA2]">
                      Full Name
                    </label>
                    <input
                      id="member-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Kapoor"
                      className="w-full border border-white/12 bg-[#16161A] px-3.5 py-3 text-sm text-[#F4F4F0] placeholder:text-white/30 focus:border-[#C8FF00] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="member-email" className="mb-1.5 block text-xs text-[#9A9AA2]">
                        Email Address
                      </label>
                      <input
                        id="member-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full border border-white/12 bg-[#16161A] px-3.5 py-3 text-sm text-[#F4F4F0] placeholder:text-white/30 focus:border-[#C8FF00] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="member-phone" className="mb-1.5 block text-xs text-[#9A9AA2]">
                        Mobile Number (IN)
                      </label>
                      <input
                        id="member-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full border border-white/12 bg-[#16161A] px-3.5 py-3 text-sm text-[#F4F4F0] placeholder:text-white/30 focus:border-[#C8FF00] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="member-plan" className="mb-1.5 block text-xs text-[#9A9AA2]">
                        Membership Plan
                      </label>
                      <select
                        id="member-plan"
                        value={plan}
                        onChange={(e) => setPlan(e.target.value)}
                        className="w-full border border-white/12 bg-[#16161A] px-3.5 py-3 text-sm text-[#F4F4F0] focus:border-[#C8FF00] focus:outline-none"
                      >
                        {PRICING_TIERS.map((tier) => (
                          <option key={tier.id} value={tier.name}>
                            {tier.name} — ₹{tier.monthlyPrice.toLocaleString('en-IN')}/mo
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="member-goal" className="mb-1.5 block text-xs text-[#9A9AA2]">
                        Primary Goal
                      </label>
                      <select
                        id="member-goal"
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="w-full border border-white/12 bg-[#16161A] px-3.5 py-3 text-sm text-[#F4F4F0] focus:border-[#C8FF00] focus:outline-none"
                      >
                        <option value="Strength & Conditioning">Strength & Conditioning</option>
                        <option value="Weight Loss & Transformation">Weight Loss & Fat Loss</option>
                        <option value="Muscle Building">Muscle Building</option>
                        <option value="Personal Training">1-on-1 Personal Training</option>
                        <option value="Functional Fitness">Functional Fitness</option>
                      </select>
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-400">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-2 flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#C8FF00] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#080808] transition-colors hover:bg-[#d8ff40]"
                  >
                    <span>Confirm Free Walkthrough</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#C8FF00] text-[#080808]">
                  <Check className="h-6 w-6" strokeWidth={2.5} />
                </div>
                <h3 className="font-display-cond mt-5 text-4xl uppercase text-[#F4F4F0]">
                  You Are On The Floor List
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#9A9AA2]">
                  Thanks, <span className="text-[#F4F4F0]">{name}</span>. Our coaching desk has
                  reserved your enquiry for the <span className="text-[#C8FF00]">{plan}</span> plan
                  ({goal}) and will reach out to <span className="text-[#F4F4F0]">{phone}</span>{' '}
                  within 2 hours.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-7 inline-flex min-h-[44px] items-center justify-center border border-white/20 px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#F4F4F0] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
                >
                  Return To Site
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
