import React, { useState } from 'react';
import { initialCutList } from '../data/cutList';

export default function CutList() {
  const [cuts, setCuts] = useState(initialCutList);

  const toggleCut = (id: string) => {
    setCuts(cuts.map(c => c.id === id ? { ...c, cut: !c.cut } : c));
  };

  const toggleInstalled = (id: string) => {
    setCuts(cuts.map(c => c.id === id ? { ...c, installed: !c.installed } : c));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-pasture-green">Cut List</h2>
        <p className="text-sm text-charcoal/70">Verify lengths and field fits during prototype build.</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-charcoal/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-lumber-tan text-white">
              <tr>
                <th className="p-3 font-semibold w-12 text-center">Cut</th>
                <th className="p-3 font-semibold w-12 text-center">Fit</th>
                <th className="p-3 font-semibold">Part</th>
                <th className="p-3 font-semibold">Material</th>
                <th className="p-3 font-semibold">Qty</th>
                <th className="p-3 font-semibold">Length</th>
                <th className="p-3 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/10">
              {cuts.map((item) => (
                <tr key={item.id} className="hover:bg-cream/30 transition-colors">
                  <td className="p-3 text-center align-middle">
                    <input
                      type="checkbox"
                      checked={item.cut}
                      onChange={() => toggleCut(item.id)}
                      className="w-4 h-4 rounded border-charcoal/30 text-rust focus:ring-rust cursor-pointer accent-rust"
                    />
                  </td>
                  <td className="p-3 text-center align-middle">
                    <input
                      type="checkbox"
                      checked={item.installed}
                      onChange={() => toggleInstalled(item.id)}
                      className="w-4 h-4 rounded border-charcoal/30 text-pasture-green focus:ring-pasture-green cursor-pointer accent-pasture-green"
                    />
                  </td>
                  <td className="p-3">
                    <span className="font-medium text-charcoal">{item.part}</span>
                    <span className="block text-xs text-charcoal/50 mt-0.5">{item.section}</span>
                  </td>
                  <td className="p-3 text-charcoal/80">{item.nominalMaterial}</td>
                  <td className="p-3 font-mono text-xs">{item.quantity}</td>
                  <td className="p-3 font-mono text-xs font-semibold">{item.cutLength}</td>
                  <td className="p-3">
                    {item.fieldFitNote && (
                      <span className="inline-block px-2 py-0.5 bg-rust/10 text-rust text-[10px] uppercase font-bold rounded mr-2">
                        {item.fieldFitNote}
                      </span>
                    )}
                    <span className="text-xs text-charcoal/70">{item.notes}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
