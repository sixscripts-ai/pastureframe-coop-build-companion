import React from 'react';
import { manuscriptData } from '../data/manuscript';
import { FileText, Image as ImageIcon, AlertTriangle } from 'lucide-react';

export default function ManuscriptViewer() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center print:hidden">
        <div>
          <h2 className="text-2xl font-bold text-pasture-green">PDF Manuscript Outline</h2>
          <p className="text-sm text-charcoal/70">Buyer-facing PDF pages content and layout specifications.</p>
        </div>
      </div>

      <div className="space-y-8">
        {manuscriptData.map((page) => (
          <div key={page.id} className="bg-white rounded-lg shadow-sm border border-charcoal/10 overflow-hidden break-inside-avoid">
            {/* Header */}
            <div className="bg-cream/50 px-6 py-4 border-b border-charcoal/10 flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-charcoal/50 uppercase tracking-wider block mb-1">Page {page.pageNumber}</span>
                <h3 className="text-xl font-bold text-charcoal">{page.title}</h3>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono text-charcoal/60 bg-white px-2 py-1 rounded border border-charcoal/10">
                  {page.fileName}
                </span>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Copy and Checklists */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-pasture-green mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" /> Main Copy
                  </h4>
                  <p className="text-sm text-charcoal/80 whitespace-pre-line leading-relaxed">
                    {page.mainCopy}
                  </p>
                </div>
                
                {page.checklistItems.length > 0 && (
                  <div>
                    <h4 className="text-sm font-bold text-pasture-green mb-2">Checklist Items</h4>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-charcoal/80">
                      {page.checklistItems.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Diagrams and Safety */}
              <div className="space-y-6">
                <div className="bg-cream/30 p-4 rounded border border-charcoal/5">
                  <h4 className="text-sm font-bold text-lumber-tan mb-2 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" /> Required Diagram
                  </h4>
                  <p className="text-sm text-charcoal/80 mb-3">{page.diagramNeeded}</p>
                  {page.captionText && (
                    <div className="text-xs italic text-charcoal/60 border-t border-charcoal/10 pt-2">
                      <strong>Caption:</strong> "{page.captionText}"
                    </div>
                  )}
                </div>

                {page.safetyNote && (
                  <div className="bg-rust/5 p-4 rounded border border-rust/10 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-rust shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-rust mb-1">Safety Note</h4>
                      <p className="text-sm text-charcoal/80">{page.safetyNote}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
