import React from 'react';
import { coopSpecData } from '../data/coopSpec';
import { AlertTriangle, CheckCircle } from 'lucide-react';

export default function ConsistencyWarnings() {
  const warnings: string[] = [];

  const lowerRun = coopSpecData.lowerRunHeight.toLowerCase();
  if (!lowerRun.includes("48")) {
    warnings.push("Lower run height must be exactly 48 inches.");
  }
  
  const posts = coopSpecData.postCount.toLowerCase();
  if (!posts.includes("nine") && !posts.includes("9")) {
    warnings.push("Post count must specify nine 4x4 posts.");
  }
  
  const mobility = coopSpecData.mobility.toLowerCase();
  if (!mobility.includes("skid") || !mobility.includes("axle") || !mobility.includes("tow tongue")) {
    warnings.push("Mobility system must include skids + axle wheels + tow tongue.");
  }
  
  const layers = coopSpecData.layerCapacity.toLowerCase();
  if (!layers.includes("10-12") && !layers.includes("10 to 12")) {
    warnings.push("Layer capacity should be listed as about 10-12 hens.");
  }
  
  const broilers = coopSpecData.broilerCapacity.toLowerCase();
  if (!broilers.includes("30-45") && !broilers.includes("30 to 45")) {
    warnings.push("Broiler capacity should be listed as about 30-45 broilers.");
  }
  
  const language = coopSpecData.listingLanguage.toLowerCase();
  if (!language.includes("digital") || (!language.includes("plans only") && !language.includes("diy plans only"))) {
    warnings.push("Listing must clearly state 'digital plans only' and that no physical coop is shipped.");
  }

  const salesStatus = coopSpecData.salesStatus.toLowerCase();
  if (salesStatus.includes("engineered") || salesStatus.includes("stamped") || salesStatus.includes("code-approved") || salesStatus.includes("field-tested") || salesStatus.includes("prototype-built")) {
      warnings.push("Claims of being 'engineered', 'stamped', 'code-approved', 'field-tested', or 'prototype-built' found without proof context.");
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-charcoal/10 break-inside-avoid">
      <h3 className="font-semibold text-charcoal mb-4 flex items-center gap-2">
        <AlertTriangle className={`w-5 h-5 ${warnings.length > 0 ? 'text-rust' : 'text-hardware-gray'}`} /> 
        Plan Consistency Warnings
      </h3>
      {warnings.length === 0 ? (
        <div className="flex items-center gap-2 text-pasture-green text-sm font-medium bg-pasture-green/10 p-3 rounded border border-pasture-green/20">
          <CheckCircle className="w-5 h-5" />
          No consistency warnings. All locked specs are aligned.
        </div>
      ) : (
        <ul className="space-y-2">
          {warnings.map((warning, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-rust bg-rust/5 p-3 rounded border border-rust/10">
              <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{warning}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
