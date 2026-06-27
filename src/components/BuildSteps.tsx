import React, { useState } from 'react';
import { initialBuildSteps } from '../data/steps';

export default function BuildSteps() {
  const [steps, setSteps] = useState(initialBuildSteps);

  const toggleStep = (id: number) => {
    setSteps(steps.map(s => s.id === id ? { ...s, completed: !s.completed } : s));
  };

  const updateNotes = (id: number, notes: string) => {
    setSteps(steps.map(s => s.id === id ? { ...s, notes } : s));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-pasture-green">Build Steps Checklist</h2>
        <p className="text-sm text-charcoal/70">15-step sequence for prototype documentation.</p>
      </div>

      <div className="space-y-3">
        {steps.map((step) => (
          <div key={step.id} className={`p-4 rounded-lg border ${step.completed ? 'bg-pasture-green/5 border-pasture-green/30' : 'bg-white border-charcoal/10'} shadow-sm transition-colors`}>
            <div className="flex items-start gap-4">
              <div className="pt-1">
                <input
                  type="checkbox"
                  checked={step.completed}
                  onChange={() => toggleStep(step.id)}
                  className="w-5 h-5 rounded border-charcoal/30 text-pasture-green focus:ring-pasture-green cursor-pointer accent-pasture-green"
                />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between">
                  <span className={`font-semibold ${step.completed ? 'text-charcoal/60 line-through' : 'text-charcoal'}`}>
                    {step.id}. {step.title}
                  </span>
                </div>
                {step.completed && (
                  <textarea
                    value={step.notes}
                    onChange={(e) => updateNotes(step.id, e.target.value)}
                    placeholder="Add prototype notes or issues found..."
                    className="w-full text-sm p-2 rounded border border-charcoal/20 bg-cream/50 focus:outline-none focus:border-lumber-tan focus:ring-1 focus:ring-lumber-tan"
                    rows={2}
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
