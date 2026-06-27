import { StoryboardImage } from '../types';

export const storyboardData: StoryboardImage[] = [
  {
    id: "sb-1",
    imageNumber: 1,
    title: "Hero Image",
    objective: "Catch the eye and clearly state it's a digital plan.",
    layout: "Large finished coop CAD render or photo in the center. Bold text at top and bottom.",
    textOverlay: "10x10 Mobile Chicken Coop\nDIGITAL DIY PLANS",
    requiredSourceAsset: "pa7 (Finished prototype photo) or pa6 (Prototype build photos)",
    canvaPrompt: "Use PastureFrame green background or border. Large bold font for 'DIGITAL PLANS'.",
    aiPrompt: "A high-quality 3D render of a 10x10 ft mobile chicken coop tractor with an elevated 4x10 ft upper house on a green pasture.",
    complianceWarning: "Must explicitly say 'DIGITAL PLANS' in at least 20% of the image size."
  },
  {
    id: "sb-2",
    imageNumber: 2,
    title: "Dimension Overview",
    objective: "Clarify the size and shape.",
    layout: "Top and side dimensioned views with callouts.",
    textOverlay: "10x10 ft Footprint\n48 in Lower Run\n4x10 ft Elevated Coop",
    requiredSourceAsset: "pa1 (Dimensioned top view) & pa2 (Dimensioned side view)",
    canvaPrompt: "Split screen showing top and side views. Clean charcoal text on cream background.",
    aiPrompt: "N/A - Must use exact CAD/drawings.",
    complianceWarning: "Do not round dimensions. Keep exactly 10x10, 48 in, 4x10."
  },
  {
    id: "sb-3",
    imageNumber: 3,
    title: "Mobility Mechanism",
    objective: "Explain how it moves.",
    layout: "Zoomed-in detail of the skid, wheel, and tow tongue.",
    textOverlay: "Heavy-Duty Mobility\n4x6 Skids\nAxle-Mounted Pneumatic Wheels\nTow Tongue",
    requiredSourceAsset: "pa4 (Wheel/skid/tow tongue detail)",
    canvaPrompt: "Circular cutout or magnified view of the wheel assembly.",
    aiPrompt: "N/A - Must use exact CAD/drawings.",
    complianceWarning: "Do not show casters or small wagon wheels. Must be axle-mounted on 4x6 skids."
  },
  {
    id: "sb-4",
    imageNumber: 4,
    title: "Flock Capacity",
    objective: "Tell buyers how many birds it holds.",
    layout: "Interior layout view or split graphic showing layer vs broiler setup.",
    textOverlay: "10-12 Laying Hens\nOR 30-45 Broilers",
    requiredSourceAsset: "pa5 (Nest/roost layout)",
    canvaPrompt: "Use icons (egg for layers, meat bird for broilers) next to capacity numbers.",
    aiPrompt: "N/A",
    complianceWarning: "Do not overpromise capacity. Stick to 10-12 layers or 30-45 broilers."
  },
  {
    id: "sb-5",
    imageNumber: 5,
    title: "Elevated Upper Coop",
    objective: "Highlight the secure upper house.",
    layout: "Side or exploded view focusing on the upper 4x10 section.",
    textOverlay: "4x10 ft Elevated House\nPredator-Resistant Design",
    requiredSourceAsset: "pa3 (Exploded frame view) or side view",
    canvaPrompt: "Highlight the upper coop area, maybe fade the lower run slightly.",
    aiPrompt: "N/A",
    complianceWarning: "Use 'Predator-Resistant', never 'Predator-Proof'."
  },
  {
    id: "sb-6",
    imageNumber: 6,
    title: "Comprehensive Lists",
    objective: "Show that the plans are easy to follow and complete.",
    layout: "Blurred or partial preview of the materials and cut list pages.",
    textOverlay: "Complete Materials List\nDetailed Cut List\nNo Guesswork",
    requiredSourceAsset: "Manuscript pages or report export screenshot",
    canvaPrompt: "Layer a couple of document pages, add a slight blur or watermark.",
    aiPrompt: "N/A",
    complianceWarning: "Ensure 'DIGITAL PLANS' is visible in the corner."
  },
  {
    id: "sb-7",
    imageNumber: 7,
    title: "Step-by-Step Instructions",
    objective: "Reassure beginners that the build is guided.",
    layout: "3-step visual sequence (e.g., base -> frame -> roof).",
    textOverlay: "15-Step Build Guide\nClear Diagrams",
    requiredSourceAsset: "Multiple exploded or progress CAD views",
    canvaPrompt: "1-2-3 sequence layout with arrows.",
    aiPrompt: "N/A",
    complianceWarning: "Do not claim it is 'easy for anyone'."
  },
  {
    id: "sb-8",
    imageNumber: 8,
    title: "Standard Tools",
    objective: "Show that no specialized machinery is needed.",
    layout: "Grid of tool icons or photos (drill, saw, tape measure).",
    textOverlay: "DIY Friendly\nBasic Tools Required",
    requiredSourceAsset: "Standard tool icons",
    canvaPrompt: "Clean grid on a warm lumber tan background.",
    aiPrompt: "N/A",
    complianceWarning: "No misleading claims about build time."
  },
  {
    id: "sb-9",
    imageNumber: 9,
    title: "Digital Product Disclaimer",
    objective: "Prevent physical shipping expectations.",
    layout: "Very large text, alert icon, picture of a PDF file.",
    textOverlay: "STOP! DIGITAL DOWNLOAD ONLY\nNO PHYSICAL COOP WILL BE SHIPPED",
    requiredSourceAsset: "PDF icon or cover page screenshot",
    canvaPrompt: "Use rust accent color for the alert text. High contrast.",
    aiPrompt: "N/A",
    complianceWarning: "Absolutely critical. Must be unmistakable."
  },
  {
    id: "sb-10",
    imageNumber: 10,
    title: "Start Your Build Today",
    objective: "Encourage purchase.",
    layout: "Beautiful final shot or render, with a 'Buy Now' style overlay.",
    textOverlay: "Instant Access PDF\nStart Your Pasture Build Today",
    requiredSourceAsset: "Finished prototype photo or high-quality CAD",
    canvaPrompt: "Full bleed image with a dark overlay at the bottom for text.",
    aiPrompt: "Beautiful sunset over a pasture with a 10x10 mobile chicken coop.",
    complianceWarning: "Include 'DIGITAL PLANS' one last time."
  }
];
