import React, { useState } from 'react';
import { initialProofAssets } from '../data/proofAssets';
import { AssetStatus } from '../types';
import { CheckCircle2, Circle, AlertCircle, FileImage } from 'lucide-react';

export default function ProofAssets() {
  const [assets, setAssets] = useState(initialProofAssets);

  const setStatus = (id: string, status: AssetStatus) => {
    setAssets(assets.map(a => a.id === id ? { ...a, status } : a));
  };

  const getStatusIcon = (status: AssetStatus) => {
    switch (status) {
      case 'Final Exists': return <CheckCircle2 className="w-5 h-5 text-pasture-green" />;
      case 'Draft Exists': return <FileImage className="w-5 h-5 text-lumber-tan" />;
      case 'Blocked': return <AlertCircle className="w-5 h-5 text-rust" />;
      case 'Needed':
      default: return <Circle className="w-5 h-5 text-hardware-gray" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-pasture-green">Proof Assets</h2>
        <p className="text-sm text-charcoal/70">Required visual proof before launch.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {assets.map((asset) => (
          <div key={asset.id} className="bg-white p-4 rounded-lg shadow-sm border border-charcoal/10 flex flex-col">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                {getStatusIcon(asset.status)}
                <h3 className="font-semibold text-charcoal">{asset.name}</h3>
              </div>
            </div>
            
            
            <div className="space-y-4 mb-4 flex-1">
              <div>
                <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-0.5">Purpose</p>
                <p className="text-sm text-charcoal/80">{asset.purpose}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-0.5">View Angle</p>
                  <p className="text-xs text-charcoal/80">{asset.viewAngle}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-0.5">File Name</p>
                  <p className="text-xs font-mono text-charcoal/80">{asset.fileName}</p>
                </div>
              </div>
              
              <div>
                <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-0.5">Acceptance Criteria</p>
                <p className="text-xs text-charcoal/70 bg-cream/50 p-2 rounded border border-charcoal/5">{asset.acceptanceCriteria}</p>
              </div>

              {asset.requiredDimensions.length > 0 && (
                <div>
                  <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-1">Required Dimensions</p>
                  <ul className="list-disc pl-4 text-xs text-charcoal/70 space-y-0.5">
                    {asset.requiredDimensions.map((dim, i) => (
                      <li key={i}>{dim}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div>
                <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-1">Required Labels</p>
                <div className="flex flex-wrap gap-1">
                  {asset.requiredLabels.map((label, i) => (
                    <span key={i} className="px-2 py-0.5 bg-cream text-charcoal text-xs rounded border border-charcoal/10">
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              {asset.commonMistakes.length > 0 && (
                <div className="bg-rust/5 p-2 rounded border border-rust/10">
                  <p className="text-[10px] font-bold uppercase text-rust mb-1">Common Mistakes</p>
                  <ul className="list-disc pl-4 text-xs text-rust/80 space-y-0.5">
                    {asset.commonMistakes.map((mistake, i) => (
                      <li key={i}>{mistake}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-auto border-t border-charcoal/10 pt-3 flex gap-2">
              <select
                value={asset.status}
                onChange={(e) => setStatus(asset.id, e.target.value as AssetStatus)}
                className="w-full text-sm p-1.5 rounded border border-charcoal/20 bg-cream/50 focus:outline-none focus:border-pasture-green focus:ring-1 focus:ring-pasture-green"
              >
                <option value="Needed">Needed</option>
                <option value="Draft Exists">Draft Exists</option>
                <option value="Final Exists">Final Exists</option>
                <option value="Blocked">Blocked</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
