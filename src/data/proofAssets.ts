import { ProofAsset } from '../types';

export const initialProofAssets: ProofAsset[] = [
  {
    "id": "pa1",
    "name": "Top view",
    "status": "Draft Exists",
    "purpose": "Shows 10 x 10 footprint, 4 x 10 coop zone, post lines, skids, tow tongue, wheel/axle line",
    "requiredLabels": [
      "120 in width",
      "120 in length",
      "48 in coop depth",
      "72 in open front run",
      "9 posts",
      "axle line",
      "tow/front end"
    ],
    "viewAngle": "See drawing requirements",
    "requiredDimensions": [],
    "acceptanceCriteria": "Scale clear; all critical dimensions visible; no conflict with cut list.",
    "fileName": "proof_02_top_view",
    "commonMistakes": [
      "Using AI-generated proof instead of real drawing/photo",
      "Mismatch with 48 in lower run or nine-post spec"
    ],
    "notes": "Needs final CAD polish before launch.",
    "sourceType": "CAD screenshot, SketchUp view, hand sketch, PDF, PNG, SVG, or prototype photo"
  },
  {
    "id": "pa2",
    "name": "Side view",
    "status": "Draft Exists",
    "purpose": "Shows 48 in run height, elevated coop, sloped roof, skids, wheels, tow tongue",
    "requiredLabels": [
      "48 in run height",
      "96 in high side",
      "88 in low side",
      "4 ft coop depth",
      "10 ft total length"
    ],
    "viewAngle": "See drawing requirements",
    "requiredDimensions": [],
    "acceptanceCriteria": "Buildable profile; wheel placement and ground clearance clear.",
    "fileName": "proof_03_side_view",
    "commonMistakes": [
      "Using AI-generated proof instead of real drawing/photo",
      "Mismatch with 48 in lower run or nine-post spec"
    ],
    "notes": "Needs final CAD polish before launch.",
    "sourceType": "CAD screenshot, SketchUp view, hand sketch, PDF, PNG, SVG, or prototype photo"
  },
  {
    "id": "pa3",
    "name": "Exploded frame",
    "status": "Draft Exists",
    "purpose": "Shows build order and major frame assemblies separated",
    "requiredLabels": [
      "Skids",
      "base frame",
      "post lines",
      "coop floor frame",
      "wall frames",
      "rafters",
      "braces"
    ],
    "viewAngle": "See drawing requirements",
    "requiredDimensions": [],
    "acceptanceCriteria": "A builder can identify major assemblies without reading text.",
    "fileName": "proof_04_exploded_frame",
    "commonMistakes": [
      "Using AI-generated proof instead of real drawing/photo",
      "Mismatch with 48 in lower run or nine-post spec"
    ],
    "notes": "Needs final CAD polish before launch.",
    "sourceType": "CAD screenshot, SketchUp view, hand sketch, PDF, PNG, SVG, or prototype photo"
  },
  {
    "id": "pa4",
    "name": "Wheel/skid detail",
    "status": "Draft Exists",
    "purpose": "Shows axle or spindle hardware and tow tongue",
    "requiredLabels": [
      "20 in wheels",
      "axle",
      "collars",
      "brackets",
      "bolts",
      "skid",
      "tow ring",
      "safety chain"
    ],
    "viewAngle": "See drawing requirements",
    "requiredDimensions": [],
    "acceptanceCriteria": "Mounting method is clear enough for hardware purchase and installation.",
    "fileName": "proof_05_wheel_skid_tow_detail",
    "commonMistakes": [
      "Using AI-generated proof instead of real drawing/photo",
      "Mismatch with 48 in lower run or nine-post spec"
    ],
    "notes": "Hardware-specific dimensions still needed.",
    "sourceType": "CAD screenshot, SketchUp view, hand sketch, PDF, PNG, SVG, or prototype photo"
  },
  {
    "id": "pa5",
    "name": "Nest/roost layout",
    "status": "Draft Exists",
    "purpose": "Shows interior layer configuration",
    "requiredLabels": [
      "Three nest boxes",
      "roost bars",
      "pop door",
      "ramp",
      "cleanout doors",
      "ventilation"
    ],
    "viewAngle": "See drawing requirements",
    "requiredDimensions": [],
    "acceptanceCriteria": "Roost/nest locations do not conflict; cleanout access remains usable.",
    "fileName": "proof_06_nest_roost_layout",
    "commonMistakes": [
      "Using AI-generated proof instead of real drawing/photo",
      "Mismatch with 48 in lower run or nine-post spec"
    ],
    "notes": "Needs final CAD polish before launch.",
    "sourceType": "CAD screenshot, SketchUp view, hand sketch, PDF, PNG, SVG, or prototype photo"
  },
  {
    "id": "pa6",
    "name": "Prototype photos",
    "status": "Needed",
    "purpose": "Real build photos if claiming built/field-tested",
    "requiredLabels": [
      "Real build photos if claiming built/field-tested"
    ],
    "viewAngle": "Prototype photo set",
    "requiredDimensions": [],
    "acceptanceCriteria": "Real build photos if claiming built/field-tested",
    "fileName": "prototype_01_*",
    "commonMistakes": [
      "Using AI-generated proof instead of real drawing/photo",
      "Mismatch with 48 in lower run or nine-post spec"
    ],
    "notes": "Do not claim prototype-tested until created.",
    "sourceType": "CAD screenshot, SketchUp view, hand sketch, PDF, PNG, SVG, or prototype photo"
  },
];
