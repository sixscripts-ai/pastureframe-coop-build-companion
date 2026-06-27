import { Blocker } from '../types';

export const initialBlockers: Blocker[] = [
  { id: "b1", description: "Proof asset: top view: Dimensioned top-view drawing or CAD screenshot exists", status: "Needed" },
  { id: "b2", description: "Proof asset: side view: Dimensioned side-view drawing or CAD screenshot exists", status: "Needed" },
  { id: "b3", description: "Proof asset: exploded frame: Exploded frame diagram exists", status: "Needed" },
  { id: "b4", description: "Proof asset: wheel/skid detail: Wheel/skid/tow detail exists", status: "Needed" },
  { id: "b5", description: "Proof asset: nest/roost layout: Interior layer layout exists", status: "Needed" },
  { id: "b6", description: "Claim control: No built/field-tested claim unless prototype photos exist", status: "Blocked" },
  { id: "b7", description: "Plan consistency: PDF, cut list, materials list, and images all use 48 in lower run height", status: "Needed" },
  { id: "b8", description: "Material correction: Post quantity corrected to 9 4x4 posts everywhere", status: "Needed" },
  { id: "b9", description: "Digital clarity: Main image says DIGITAL PLANS and NO PHYSICAL COOP SHIPPED", status: "Needed" },
  { id: "b10", description: "Safety disclaimers: DIY, local conditions, weather, towing, predator limits all stated", status: "Needed" },
  { id: "b11", description: "File test: Etsy upload files open, download, and print correctly", status: "Needed" },
  { id: "b12", description: "Human approval: Ashton reviews final product PDF and listing images", status: "Needed" },
];
