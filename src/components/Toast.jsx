import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../state/store.jsx';

export default function Toast() {
  const { toasts } = useStore();
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map(t => <div key={t.id} className="toast"><CheckCircle2 size={18} /> {t.message}</div>)}
    </div>
  );
}
