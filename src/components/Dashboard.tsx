import React from 'react';
import { initialBlockers } from '../data/blockers';
import { initialProofAssets } from '../data/proofAssets';
import { initialBuildSteps } from '../data/steps';
import { coopSpecData } from '../data/coopSpec';
import ConsistencyWarnings from './ConsistencyWarnings';

export default function Dashboard() {
  const completedSteps = initialBuildSteps.filter(s => s.completed).length;
  const totalSteps = initialBuildSteps.length;
  const stepsPercent = Math.round((completedSteps / totalSteps) * 100);

  const neededBlockers = initialBlockers.filter(b => b.status !== 'Cleared').length;
  
  const completedAssets = initialProofAssets.filter(a => a.status === 'Final Exists').length;
  const totalAssets = initialProofAssets.length;
  const assetsPercent = Math.round((completedAssets / totalAssets) * 100);

  const isReady = neededBlockers === 0 && completedAssets === totalAssets && completedSteps === totalSteps;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-pasture-green">Project Dashboard</h2>
          <p className="text-sm text-charcoal/70">{coopSpecData.footprint} Mobile Coop Plan</p>
        </div>
        <div className={`px-4 py-2 rounded-md font-bold text-sm ${isReady ? 'bg-pasture-green text-cream' : 'bg-rust text-cream'}`}>
          STATUS: {isReady ? 'READY TO PUBLISH' : 'NOT READY'}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-charcoal/10">
          <h3 className="font-semibold text-charcoal mb-2">Build Steps</h3>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-3xl font-bold text-pasture-green">{stepsPercent}%</span>
            <span className="text-sm text-charcoal/60 mb-1">completed</span>
          </div>
          <div className="w-full bg-cream rounded-full h-2">
            <div className="bg-pasture-green h-2 rounded-full" style={{ width: `${stepsPercent}%` }}></div>
          </div>
          <p className="text-xs text-charcoal/60 mt-2">{completedSteps} of {totalSteps} steps</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-charcoal/10">
          <h3 className="font-semibold text-charcoal mb-2">Proof Assets</h3>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-3xl font-bold text-lumber-tan">{assetsPercent}%</span>
            <span className="text-sm text-charcoal/60 mb-1">completed</span>
          </div>
          <div className="w-full bg-cream rounded-full h-2">
            <div className="bg-lumber-tan h-2 rounded-full" style={{ width: `${assetsPercent}%` }}></div>
          </div>
          <p className="text-xs text-charcoal/60 mt-2">{completedAssets} of {totalAssets} assets</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-charcoal/10">
          <h3 className="font-semibold text-charcoal mb-2">Blockers</h3>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-3xl font-bold text-rust">{neededBlockers}</span>
            <span className="text-sm text-charcoal/60 mb-1">remaining</span>
          </div>
          <div className="w-full bg-cream rounded-full h-2 flex gap-1">
            {initialBlockers.map((b, i) => (
              <div key={b.id} className={`flex-1 h-2 rounded-full ${b.status === 'Cleared' ? 'bg-pasture-green' : 'bg-rust'}`}></div>
            ))}
          </div>
          <p className="text-xs text-charcoal/60 mt-2">Clear all before launch</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-charcoal/10">
        <h3 className="font-semibold text-charcoal mb-4">Specs Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="block text-xs text-charcoal/60 font-semibold uppercase tracking-wider">Footprint</span>
            <span className="text-charcoal font-medium">{coopSpecData.footprint}</span>
          </div>
          <div>
            <span className="block text-xs text-charcoal/60 font-semibold uppercase tracking-wider">Run Height</span>
            <span className="text-charcoal font-medium">{coopSpecData.lowerRunHeight}</span>
          </div>
          <div>
            <span className="block text-xs text-charcoal/60 font-semibold uppercase tracking-wider">Upper Coop</span>
            <span className="text-charcoal font-medium">{coopSpecData.upperCoop}</span>
          </div>
          <div>
            <span className="block text-xs text-charcoal/60 font-semibold uppercase tracking-wider">Post Count</span>
            <span className="text-charcoal font-medium">{coopSpecData.postCount}</span>
          </div>
        </div>
      </div>

      <ConsistencyWarnings />
    </div>
  );
}
