import React from 'react';
import { initialBuildLogs } from '../data/buildLog';

export default function BuildLog() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-pasture-green">Build Log</h2>
          <p className="text-sm text-charcoal/70">Documenting prototype decisions and issues.</p>
        </div>
        <button className="bg-lumber-tan hover:bg-rust text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors">
          + Add Entry
        </button>
      </div>

      <div className="space-y-4">
        {initialBuildLogs.map((log) => (
          <div key={log.id} className="bg-white p-5 rounded-lg shadow-sm border border-charcoal/10">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-xs font-bold text-charcoal/50 uppercase tracking-wider">{log.date}</span>
                <h3 className="font-semibold text-charcoal mt-1">{log.step}</h3>
              </div>
              {log.followUpNeeded && (
                <span className="px-2 py-1 bg-rust/10 text-rust text-xs font-bold rounded">Follow Up</span>
              )}
            </div>
            <p className="text-sm text-charcoal/80 mb-3">{log.note}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-2 bg-cream rounded border border-charcoal/5">
                <span className="block font-semibold text-charcoal/60 mb-1">Issue Found</span>
                <span className="text-charcoal">{log.issueFound}</span>
              </div>
              <div className="p-2 bg-cream rounded border border-charcoal/5">
                <span className="block font-semibold text-charcoal/60 mb-1">Decision Made</span>
                <span className="text-charcoal">{log.decisionMade}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
