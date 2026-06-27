import React, { useState } from 'react';
import { initialMaterials } from '../data/materials';

export default function Materials() {
  const [materials, setMaterials] = useState(initialMaterials);

  const togglePurchased = (id: string) => {
    setMaterials(materials.map(m => m.id === id ? { ...m, purchased: !m.purchased } : m));
  };

  const toggleInstalled = (id: string) => {
    setMaterials(materials.map(m => m.id === id ? { ...m, installed: !m.installed } : m));
  };

  const updateNotes = (id: string, notes: string) => {
    setMaterials(materials.map(m => m.id === id ? { ...m, notes } : m));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-pasture-green">Materials Checklist</h2>
        <p className="text-sm text-charcoal/70">Strict material requirements for prototype build.</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-charcoal/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-pasture-green text-cream">
              <tr>
                <th className="p-3 font-semibold w-12 text-center">Got</th>
                <th className="p-3 font-semibold w-12 text-center">Use</th>
                <th className="p-3 font-semibold">Item</th>
                <th className="p-3 font-semibold">Qty</th>
                <th className="p-3 font-semibold">Spec</th>
                <th className="p-3 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/10">
              {materials.map((item) => (
                <tr key={item.id} className="hover:bg-cream/30 transition-colors">
                  <td className="p-3 text-center align-middle">
                    <input
                      type="checkbox"
                      checked={item.purchased}
                      onChange={() => togglePurchased(item.id)}
                      className="w-4 h-4 rounded border-charcoal/30 text-lumber-tan focus:ring-lumber-tan cursor-pointer accent-lumber-tan"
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
                    <span className="font-medium text-charcoal">{item.name}</span>
                    <span className="block text-xs text-charcoal/50 mt-0.5">{item.category}</span>
                  </td>
                  <td className="p-3 font-mono text-xs">{item.quantity}</td>
                  <td className="p-3 text-charcoal/80">{item.spec}</td>
                  <td className="p-3">
                    <input
                      type="text"
                      value={item.notes}
                      onChange={(e) => updateNotes(item.id, e.target.value)}
                      placeholder="Notes..."
                      className="w-full text-xs p-1.5 rounded border border-transparent hover:border-charcoal/20 focus:border-lumber-tan focus:outline-none bg-transparent focus:bg-cream"
                    />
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
