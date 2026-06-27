import React, { useState } from 'react';
import { initialBlockers } from '../data/blockers';
import { BlockerStatus } from '../types';
import { AlertOctagon, CheckCircle2, Clock, HelpCircle } from 'lucide-react';

export default function Blockers() {
  const [blockers, setBlockers] = useState(initialBlockers);

  const setStatus = (id: string, status: BlockerStatus) => {
    setBlockers(blockers.map(b => b.id === id ? { ...b, status } : b));
  };

  const getStatusIcon = (status: BlockerStatus) => {
    switch (status) {
      case 'Cleared': return <CheckCircle2 className="w-5 h-5 text-pasture-green" />;
      case 'In Progress': return <Clock className="w-5 h-5 text-lumber-tan" />;
      case 'Blocked': return <AlertOctagon className="w-5 h-5 text-rust" />;
      case 'Needed':
      default: return <HelpCircle className="w-5 h-5 text-hardware-gray" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-pasture-green">Launch Blockers</h2>
        <p className="text-sm text-charcoal/70">All must be Cleared before publishing.</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-charcoal/10 divide-y divide-charcoal/10">
        {blockers.map((blocker) => (
          <div key={blocker.id} className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {getStatusIcon(blocker.status)}
              <span className={`font-medium ${blocker.status === 'Cleared' ? 'text-charcoal/50 line-through' : 'text-charcoal'}`}>
                {blocker.description}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <select
                value={blocker.status}
                onChange={(e) => setStatus(blocker.id, e.target.value as BlockerStatus)}
                className={`text-sm p-1.5 rounded border ${blocker.status === 'Cleared' ? 'bg-pasture-green/10 border-pasture-green/30 text-pasture-green' : 'border-charcoal/20 bg-cream/50'} focus:outline-none`}
              >
                <option value="Needed">Needed</option>
                <option value="In Progress">In Progress</option>
                <option value="Blocked">Blocked</option>
                <option value="Cleared">Cleared</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
