import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { clearToast } from '@/features/ui/uiSlice';

export default function Toast() {
  const dispatch = useAppDispatch();
  const toast = useAppSelector((s) => s.ui.toast);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => dispatch(clearToast()), 3200);
    return () => clearTimeout(timer);
  }, [toast, dispatch]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full border border-paleGray bg-charcoal px-5 py-3 text-xs font-medium text-ivory shadow-editorial-hover"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage text-charcoal">
            {toast.type === 'info' ? <Info className="h-3 w-3" /> : <Check className="h-3 w-3" />}
          </span>
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => dispatch(clearToast())}
            aria-label="Dismiss notification"
            className="ml-1 text-ivory/60 transition hover:text-ivory"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
