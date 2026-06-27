import React from 'react';
import { storyboardData } from '../data/storyboard';
import { LayoutTemplate, AlertTriangle, Wand2, Type, Image as ImageIcon } from 'lucide-react';

export default function StoryboardViewer() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center print:hidden">
        <div>
          <h2 className="text-2xl font-bold text-pasture-green">Etsy Listing Storyboard</h2>
          <p className="text-sm text-charcoal/70">10-image storyboard planning for the product listing.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {storyboardData.map((img) => (
          <div key={img.id} className="bg-white rounded-lg shadow-sm border border-charcoal/10 overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-pasture-green px-4 py-3 text-white flex justify-between items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider block mb-0.5 text-cream/70">Image {img.imageNumber} / 10</span>
                <h3 className="font-bold">{img.title}</h3>
              </div>
            </div>

            <div className="p-4 space-y-4 flex-1">
              {/* Objective & Layout */}
              <div>
                <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-1">Objective</p>
                <p className="text-sm text-charcoal/80 mb-3">{img.objective}</p>
                
                <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-1">Layout</p>
                <div className="flex items-start gap-2 bg-cream/30 p-2 rounded border border-charcoal/5">
                  <LayoutTemplate className="w-4 h-4 text-lumber-tan shrink-0 mt-0.5" />
                  <p className="text-xs text-charcoal/80">{img.layout}</p>
                </div>
              </div>

              {/* Text Overlay & Asset */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-1 flex items-center gap-1">
                    <Type className="w-3 h-3" /> Text Overlay
                  </p>
                  <p className="text-xs font-semibold text-charcoal whitespace-pre-line leading-relaxed">
                    "{img.textOverlay}"
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-1 flex items-center gap-1">
                    <ImageIcon className="w-3 h-3" /> Source Asset
                  </p>
                  <p className="text-xs text-charcoal/70">
                    {img.requiredSourceAsset}
                  </p>
                </div>
              </div>

              {/* Prompts */}
              <div className="border-t border-charcoal/10 pt-3">
                <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-1">Canva Prompt</p>
                <p className="text-xs text-charcoal/70 mb-2">{img.canvaPrompt}</p>

                {img.aiPrompt !== "N/A" && img.aiPrompt !== "N/A - Must use exact CAD/drawings." && (
                  <div>
                    <p className="text-[10px] font-bold uppercase text-charcoal/50 mb-1 flex items-center gap-1">
                      <Wand2 className="w-3 h-3 text-pasture-green" /> AI Generation Prompt
                    </p>
                    <p className="text-xs italic text-charcoal/70 bg-pasture-green/5 p-2 rounded border border-pasture-green/10">
                      {img.aiPrompt}
                    </p>
                  </div>
                )}
              </div>

              {/* Compliance Warning */}
              <div className="mt-auto border-t border-rust/20 pt-3">
                <div className="flex items-start gap-2 bg-rust/5 p-2 rounded border border-rust/10">
                  <AlertTriangle className="w-4 h-4 text-rust shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase text-rust mb-0.5">Compliance Warning</p>
                    <p className="text-xs text-charcoal/80 font-medium">{img.complianceWarning}</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
