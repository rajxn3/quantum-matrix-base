import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const FIELDS = [
  { id: 'name', label: 'FULL NAME', type: 'text', placeholder: 'YOUR NAME', icon: 'User' },
  { id: 'email', label: 'EMAIL ADDRESS', type: 'email', placeholder: 'YOUR EMAIL', icon: 'Mail' },
  { id: 'phone', label: 'PHONE NUMBER', type: 'tel', placeholder: 'YOUR PHONE', icon: 'Phone' },
];

const INITIAL_FORM = { name: '', email: '', phone: '' };
const INITIAL_ERRORS = { name: '', email: '', phone: '' };

function validate(values) {
  const errors = { name: '', email: '', phone: '' };
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'NAME IS REQUIRED';
  }
  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'VALID EMAIL REQUIRED';
  }
  if (!values.phone.trim() || !/^[\d\s\-()+]{7,}$/.test(values.phone)) {
    errors.phone = 'VALID PHONE REQUIRED';
  }
  return errors;
}

function hasErrors(errors) {
  return Object.values(errors).some(Boolean);
}

function FreeTrialForm({ onSubmit }) {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [touched, setTouched] = useState({ name: false, email: false, phone: false });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  const handleChange = useCallback((e) => {
    const { id, value } = e.currentTarget;
    setValues((prev) => ({ ...prev, [id]: value }));
    if (touched[id]) {
      const next = { ...values, [id]: value };
      const errs = validate(next);
      setErrors((prev) => ({ ...prev, [id]: errs[id] }));
    }
  }, [touched, values]);

  const handleBlur = useCallback((e) => {
    const { id } = e.currentTarget;
    setTouched((prev) => ({ ...prev, [id]: true }));
    const errs = validate(values);
    setErrors((prev) => ({ ...prev, [id]: errs[id] }));
  }, [values]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, phone: true };
    setTouched(allTouched);
    const errs = validate(values);
    setErrors(errs);
    if (hasErrors(errs)) {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1400));
    setLoading(false);
    setSuccess(true);
    if (typeof onSubmit === 'function') {
      onSubmit({ ...values });
    }
  }, [values, onSubmit]);

  const CheckCircle = Icons?.['CheckCircle'] || Icons.HelpCircle;
  const Loader2 = Icons?.['Loader2'] || Icons.HelpCircle;

  return (
    <div className="w-full flex items-center justify-center px-4 py-10">
      <motion.div
        animate={shake ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.55, ease: 'easeInOut' }}
        className="relative w-full max-w-[380px] z-20"
      >
        <div
          className="rounded-[24px] border-2 border-[#FFD600] bg-[#111111] shadow-[8px_8px_0px_0px_#FFD600] overflow-hidden"
          style={{}}
        >
          <div
            className="absolute inset-0 rounded-[24px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 px-8 pt-8 pb-10">
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="flex flex-col items-center justify-center py-10 gap-5"
                  role="status"
                  aria-live="polite"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15, type: 'spring', stiffness: 220, damping: 14 }}
                    className="flex items-center justify-center w-20 h-20 rounded-full bg-green-500 border-4 border-green-300 shadow-[0_0_24px_4px_rgba(34,197,94,0.45)]"
                  >
                    <CheckCircle className="w-10 h-10 text-white" strokeWidth={2.5} />
                  </motion.div>
                  <p className="font-['Anton'] text-[#FFD600] text-2xl tracking-widest uppercase text-center">
                    YOU&apos;RE IN!
                  </p>
                  <p className="font-['Inter'] text-white/80 text-sm text-center leading-relaxed">
                    YOUR FREE WEEK TRIAL HAS BEEN CLAIMED.<br />WE&apos;LL BE IN TOUCH SHORTLY.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Free trial sign up form"
                >
                  <div className="mb-6">
                    <h2 className="font-['Anton'] text-[#FFD600] text-[2.1rem] leading-tight tracking-widest uppercase">
                      FREE WEEK TRIAL
                    </h2>
                    <p className="font-['Inter'] font-bold text-white text-xs tracking-widest uppercase mt-2 leading-relaxed">
                      CLAIM YOUR FREE WEEK — NO COMMITMENT.
                    </p>
                  </div>

                  <div className="flex flex-col gap-5">
                    {FIELDS.map((field) => {
                      const IconComp = Icons?.[field.icon] || Icons.HelpCircle;
                      const isError = touched[field.id] && errors[field.id];
                      return (
                        <div key={field.id} className="flex flex-col gap-1">
                          <label
                            htmlFor={field.id}
                            className="font-['Inter'] text-[10px] font-bold tracking-[0.2em] uppercase text-white/50"
                          >
                            {field.label}
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">
                              <IconComp className="w-4 h-4" strokeWidth={2} />
                            </span>
                            <input
                              id={field.id}
                              type={field.type}
                              value={values[field.id]}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              placeholder={field.placeholder}
                              autoComplete={field.id === 'email' ? 'email' : field.id === 'name' ? 'name' : 'tel'}
                              aria-invalid={isError ? 'true' : 'false'}
                              aria-describedby={isError ? `${field.id}-error` : undefined}
                              className={[
                                'w-full bg-white text-black font-[\'Inter\'] text-sm font-medium',
                                'placeholder:text-black/30 placeholder:tracking-widest placeholder:uppercase',
                                'pl-9 pr-4 py-3 rounded-lg outline-none',
                                'border-b-4 border-t-0 border-l-0 border-r-0',
                                isError
                                  ? 'border-red-500 focus:border-red-500'
                                  : 'border-[#FFD600] focus:border-[#FFD600]',
                                'focus:ring-0 focus:shadow-[0_0_0_3px_rgba(255,214,0,0.35)]',
                                'transition-all duration-200',
                              ].join(' ')}
                            />
                          </div>
                          <AnimatePresence>
                            {isError && (
                              <motion.p
                                key={`${field.id}-error`}
                                id={`${field.id}-error`}
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                role="alert"
                                className="font-['Inter'] text-red-400 text-[10px] tracking-widest uppercase font-semibold"
                              >
                                {errors[field.id]}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={loading ? {} : { scale: 1.025, boxShadow: '4px 4px 0px 0px #fff' }}
                    whileTap={loading ? {} : { scale: 0.97 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className={[
                      'mt-8 w-full rounded-full bg-[#FFD600] text-black',
                      'font-[\'Anton\'] text-base tracking-[0.25em] uppercase',
                      'py-4 px-8',
                      'border-2 border-black',
                      'shadow-[4px_4px_0px_0px_#000000]',
                      'transition-colors duration-200',
                      'flex items-center justify-center gap-2',
                      loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-white cursor-pointer',
                    ].join(' ')}
                    aria-label="Submit free trial form"
                  >
                    {loading ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                          className="inline-flex"
                        >
                          <Loader2 className="w-5 h-5" strokeWidth={2.5} />
                        </motion.span>
                        SUBMITTING...
                      </>
                    ) : (
                      'CLAIM FREE WEEK'
                    )}
                  </motion.button>

                  <p className="font-['Inter'] text-white/30 text-[10px] text-center tracking-widest uppercase mt-5">
                    NO CREDIT CARD · NO COMMITMENT
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default FreeTrialForm;
