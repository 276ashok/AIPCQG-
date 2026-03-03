import React from 'react';
import { CheckCircle2, X, AlertTriangle } from 'lucide-react';
import { EngineStatus } from '../../types';

export const StatusChip = ({ status }: { status: EngineStatus }) => {
  const configs: Record<EngineStatus, { color: string; icon: any }> = {
    PASS: { color: 'bg-emerald-500', icon: CheckCircle2 },
    FAIL: { color: 'bg-red-500', icon: X },
    ATTENTION: { color: 'bg-amber-500', icon: AlertTriangle },
  };
  const config = configs[status];
  return (
    <div className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold text-white ${config.color}`}>
      <config.icon size={10} />
      {status}
    </div>
  );
};
