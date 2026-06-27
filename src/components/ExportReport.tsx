import React, { useRef } from 'react';
import { initialBlockers } from '../data/blockers';
import { initialProofAssets } from '../data/proofAssets';
import { initialBuildSteps } from '../data/steps';
import { coopSpecData } from '../data/coopSpec';
import { Printer } from 'lucide-react';
import ConsistencyWarnings from './ConsistencyWarnings';

export default function ExportReport() {
  const reportRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const isReady = initialBlockers.every(b => b.status === 'Cleared') && 
                  initialProofAssets.every(a => a.status === 'Final Exists') &&
                  initialBuildSteps.every(s => s.completed);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center print:hidden">
        <div>
          <h2 className="text-2xl font-bold text-pasture-green">Export Proof Report</h2>
          <p className="text-sm text-charcoal/70">Generate a printable launch readiness report.</p>
        </div>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 bg-charcoal hover:bg-black text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors"
        >
          <Printer className="w-4 h-4" />
          Print / Save PDF
        </button>
      </div>

      <div ref={reportRef} className="bg-white p-8 rounded-lg shadow-sm border border-charcoal/10 print:shadow-none print:border-none print:p-0">
        
        <div className="border-b-2 border-pasture-green pb-6 mb-6">
          <h1 className="text-3xl font-bold text-pasture-green mb-2">PastureFrame Coop Plan</h1>
          <p className="text-xl text-charcoal/80 mb-4">Launch Readiness & Proof Report</p>
          
          <div className="flex gap-4 items-center">
            <span className="font-semibold text-charcoal">Status:</span>
            <span className={`px-3 py-1 rounded text-sm font-bold ${isReady ? 'bg-pasture-green text-white' : 'bg-rust text-white'}`}>
              {isReady ? 'READY TO PUBLISH' : 'NOT READY'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold text-charcoal mb-4 border-b border-charcoal/10 pb-2">Locked Specs</h3>
            <ul className="space-y-2 text-sm text-charcoal/80">
              <li><strong className="text-charcoal">Footprint:</strong> {coopSpecData.footprint}</li>
              <li><strong className="text-charcoal">Run Height:</strong> {coopSpecData.lowerRunHeight}</li>
              <li><strong className="text-charcoal">Upper Coop:</strong> {coopSpecData.upperCoop}</li>
              <li><strong className="text-charcoal">Mobility:</strong> {coopSpecData.mobility}</li>
              <li><strong className="text-charcoal">Posts:</strong> {coopSpecData.postCount}</li>
              <li><strong className="text-charcoal">Wire:</strong> {coopSpecData.hardwareCloth}</li>
              <li><strong className="text-charcoal">Layer Capacity:</strong> {coopSpecData.layerCapacity}</li>
              <li><strong className="text-charcoal">Broiler Capacity:</strong> {coopSpecData.broilerCapacity}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-charcoal mb-4 border-b border-charcoal/10 pb-2">Listing Rules</h3>
            <ul className="space-y-2 text-sm text-charcoal/80">
              <li><strong className="text-charcoal">Sales Status:</strong> {coopSpecData.salesStatus}</li>
              <li><strong className="text-charcoal">Language:</strong> {coopSpecData.listingLanguage}</li>
            </ul>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-bold text-charcoal mb-4 border-b border-charcoal/10 pb-2">Blocker Status</h3>
          <ul className="space-y-2 text-sm">
            {initialBlockers.map(b => (
              <li key={b.id} className="flex justify-between">
                <span className={b.status === 'Cleared' ? 'text-charcoal/50 line-through' : 'text-charcoal'}>{b.description}</span>
                <span className={`font-bold ${b.status === 'Cleared' ? 'text-pasture-green' : 'text-rust'}`}>{b.status}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-8 break-inside-avoid">
          <h3 className="text-lg font-bold text-charcoal mb-4 border-b border-charcoal/10 pb-2">Proof Assets Status</h3>
          <ul className="space-y-2 text-sm">
            {initialProofAssets.map(a => (
              <li key={a.id} className="flex justify-between">
                <span className={a.status === 'Final Exists' ? 'text-pasture-green font-medium' : 'text-charcoal'}>{a.name}</span>
                <span className={`font-bold ${a.status === 'Final Exists' ? 'text-pasture-green' : (a.status === 'Needed' || a.status === 'Blocked' ? 'text-rust' : 'text-lumber-tan')}`}>{a.status}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-8">
          <ConsistencyWarnings />
        </div>

        <div className="text-center mt-12 pt-6 border-t border-charcoal/20 text-xs text-charcoal/50">
          Generated by PastureFrame Coop Build Companion &bull; {new Date().toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}
