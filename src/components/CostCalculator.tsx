import React, { useState, useMemo } from 'react';
import { initialMaterials } from '../data/materials';
import { CostItem } from '../types';
import { Calculator, Download, Printer, AlertTriangle } from 'lucide-react';

export default function CostCalculator() {
  const [items, setItems] = useState<CostItem[]>(
    initialMaterials.map((m) => {
      // Extract numeric value from string (e.g. "1 roll" -> 1, "2" -> 2)
      const numMatch = m.quantity.match(/[\d.]+/);
      const numericQuantity = numMatch ? parseFloat(numMatch[0]) : 1;
      return {
        id: m.id,
        name: m.name,
        category: m.category,
        spec: m.spec,
        originalQuantity: m.quantity,
        numericQuantity,
        unitPrice: 0,
        notes: '',
      };
    })
  );

  const [wasteFactor, setWasteFactor] = useState<number>(10); // 10%
  const [salesTax, setSalesTax] = useState<number>(7); // 7%

  const handleItemChange = (id: string, field: keyof CostItem, value: any) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const totals = useMemo(() => {
    const rawSubtotal = items.reduce((sum, item) => sum + (item.numericQuantity * (item.unitPrice || 0)), 0);
    const wasteAmount = rawSubtotal * (wasteFactor / 100);
    const subtotalWithWaste = rawSubtotal + wasteAmount;
    const taxAmount = subtotalWithWaste * (salesTax / 100);
    const total = subtotalWithWaste + taxAmount;
    
    return {
      rawSubtotal,
      wasteAmount,
      subtotalWithWaste,
      taxAmount,
      total,
    };
  }, [items, wasteFactor, salesTax]);

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const headers = ['Category', 'Item', 'Spec', 'Quantity', 'Unit Price', 'Subtotal', 'Notes'];
    const rows = items.map(item => [
      item.category,
      item.name,
      item.spec,
      item.numericQuantity.toString(),
      (item.unitPrice || 0).toFixed(2),
      (item.numericQuantity * (item.unitPrice || 0)).toFixed(2),
      item.notes.replace(/,/g, '') // strip commas for CSV
    ]);

    const summaryRows = [
      ['', '', '', '', 'Raw Subtotal', totals.rawSubtotal.toFixed(2), ''],
      ['', '', '', '', `Waste (${wasteFactor}%)`, totals.wasteAmount.toFixed(2), ''],
      ['', '', '', '', `Tax (${salesTax}%)`, totals.taxAmount.toFixed(2), ''],
      ['', '', '', '', 'Grand Total', totals.total.toFixed(2), '']
    ];

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(',')),
      ...summaryRows.map(r => r.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'pastureframe-coop-costs.csv';
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start print:hidden">
        <div>
          <h2 className="text-2xl font-bold text-pasture-green flex items-center gap-2">
            <Calculator className="w-6 h-6" /> Materials Cost Calculator
          </h2>
          <p className="text-sm text-charcoal/70 mt-1">Estimate the build cost using the strict materials list.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-charcoal hover:bg-black text-white px-3 py-1.5 rounded-md text-sm font-semibold transition-colors"
          >
            <Download className="w-4 h-4" /> CSV
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-charcoal hover:bg-black text-white px-3 py-1.5 rounded-md text-sm font-semibold transition-colors"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
        </div>
      </div>

      <div className="bg-rust/5 p-4 rounded-lg border border-rust/10 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-rust shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-bold text-rust mb-1">Disclaimer</h4>
          <p className="text-sm text-charcoal/80">Costs vary by region, supplier, grade, and availability. This is an estimator, not a quote.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:hidden">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-charcoal/10 flex items-center justify-between">
          <div>
            <label className="block text-xs font-bold uppercase text-charcoal/50 mb-1">Waste Factor (%)</label>
            <p className="text-xs text-charcoal/60">Extra for mistakes and cuts.</p>
          </div>
          <input
            type="number"
            min="0"
            max="100"
            value={wasteFactor}
            onChange={(e) => setWasteFactor(Number(e.target.value))}
            className="w-24 text-right p-2 rounded border border-charcoal/20 bg-cream/50 focus:outline-none focus:border-pasture-green"
          />
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-charcoal/10 flex items-center justify-between">
          <div>
            <label className="block text-xs font-bold uppercase text-charcoal/50 mb-1">Sales Tax (%)</label>
            <p className="text-xs text-charcoal/60">Local material sales tax.</p>
          </div>
          <input
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={salesTax}
            onChange={(e) => setSalesTax(Number(e.target.value))}
            className="w-24 text-right p-2 rounded border border-charcoal/20 bg-cream/50 focus:outline-none focus:border-pasture-green"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-charcoal/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-charcoal text-cream">
              <tr>
                <th className="p-3 font-semibold">Item & Spec</th>
                <th className="p-3 font-semibold w-24 text-right">Qty</th>
                <th className="p-3 font-semibold w-32 text-right">Unit Price ($)</th>
                <th className="p-3 font-semibold w-32 text-right">Subtotal ($)</th>
                <th className="p-3 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/10">
              {items.map((item) => {
                const subtotal = item.numericQuantity * (item.unitPrice || 0);
                return (
                  <tr key={item.id} className="hover:bg-cream/30 transition-colors">
                    <td className="p-3">
                      <span className="font-medium text-charcoal block">{item.name}</span>
                      <span className="text-xs text-charcoal/60">{item.spec}</span>
                    </td>
                    <td className="p-3 text-right">
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={item.numericQuantity}
                        onChange={(e) => handleItemChange(item.id, 'numericQuantity', Number(e.target.value))}
                        className="w-full text-right p-1.5 rounded border border-charcoal/20 bg-cream/50 focus:outline-none focus:border-pasture-green print:border-none print:bg-transparent"
                      />
                      <span className="block text-[10px] text-charcoal/40 mt-1">orig: {item.originalQuantity}</span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="relative">
                        <span className="absolute left-2 top-1.5 text-charcoal/50">$</span>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={item.unitPrice || ''}
                          onChange={(e) => handleItemChange(item.id, 'unitPrice', parseFloat(e.target.value))}
                          className="w-full text-right p-1.5 pl-6 rounded border border-charcoal/20 bg-cream/50 focus:outline-none focus:border-pasture-green print:border-none print:bg-transparent"
                          placeholder="0.00"
                        />
                      </div>
                    </td>
                    <td className="p-3 text-right font-mono font-medium text-charcoal">
                      ${subtotal.toFixed(2)}
                    </td>
                    <td className="p-3">
                      <input
                        type="text"
                        value={item.notes}
                        onChange={(e) => handleItemChange(item.id, 'notes', e.target.value)}
                        placeholder="Supplier, link, etc..."
                        className="w-full text-xs p-1.5 rounded border border-transparent hover:border-charcoal/20 focus:border-pasture-green focus:outline-none bg-transparent focus:bg-cream print:border-none"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-cream border-t-2 border-charcoal/10 font-medium">
              <tr>
                <td colSpan={3} className="p-3 text-right text-charcoal/60">Raw Subtotal:</td>
                <td className="p-3 text-right font-mono">${totals.rawSubtotal.toFixed(2)}</td>
                <td></td>
              </tr>
              <tr>
                <td colSpan={3} className="p-3 text-right text-charcoal/60">Waste Factor ({wasteFactor}%):</td>
                <td className="p-3 text-right font-mono">${totals.wasteAmount.toFixed(2)}</td>
                <td></td>
              </tr>
              <tr>
                <td colSpan={3} className="p-3 text-right text-charcoal/60">Sales Tax ({salesTax}%):</td>
                <td className="p-3 text-right font-mono">${totals.taxAmount.toFixed(2)}</td>
                <td></td>
              </tr>
              <tr className="bg-pasture-green text-cream font-bold text-lg">
                <td colSpan={3} className="p-4 text-right">Estimated Total:</td>
                <td className="p-4 text-right font-mono">${totals.total.toFixed(2)}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
