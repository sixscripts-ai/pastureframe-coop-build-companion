import { ManuscriptPage } from '../types';

export const manuscriptData: ManuscriptPage[] = [
  {
    id: "page-1",
    pageNumber: 1,
    title: "Cover Page",
    mainCopy: "PastureFrame 10x10 Mobile Chicken Coop\nDIY Digital Plans for a 10 ft x 10 ft Tractor with 4 ft x 10 ft Elevated Coop.\n\nThank you for purchasing these digital DIY plans. Note: This is a digital download only; no physical coop is shipped.",
    checklistItems: [],
    diagramNeeded: "Finished prototype photo (Glamor shot) or high-quality CAD render of the completed coop.",
    captionText: "PastureFrame 10x10 Mobile Chicken Coop with Skids and Wheel Kit",
    safetyNote: "Please read all instructions and disclaimers before beginning construction.",
    fileName: "01_Cover_Page.pdf"
  },
  {
    id: "page-2",
    pageNumber: 2,
    title: "Introduction & Legal Disclaimer",
    mainCopy: "Welcome to your PastureFrame mobile coop build! This design features a 10 ft x 10 ft overall footprint, a 48-inch lower run height, and an elevated 4 ft x 10 ft upper coop. It is designed to house about 10-12 laying hens or 30-45 broilers.\n\nDisclaimer: These are DIY educational plans. This design is not engineered, stamped, or code-approved. Site conditions, material quality, and builder skill vary. Always verify local codes and conditions. You assume all responsibility for safety and construction.",
    checklistItems: [
      "Review the entire plan document.",
      "Check local zoning and HOA rules.",
      "Gather safety gear (glasses, gloves, ear protection)."
    ],
    diagramNeeded: "None",
    captionText: "",
    safetyNote: "These plans are for educational purposes. Use power tools safely and follow all manufacturer guidelines.",
    fileName: "02_Intro_Disclaimer.pdf"
  },
  {
    id: "page-3",
    pageNumber: 3,
    title: "Tools & Materials List",
    mainCopy: "Before you start cutting, ensure you have all materials on site. You will need 4x6 skids, 2x6 and 2x4 framing lumber, nine 4x4 posts, plywood/sheathing, corrugated roofing, and 1/2 inch 19-gauge galvanized hardware cloth. For mobility, you must source axle-mounted pneumatic wheels and a tow tongue.",
    checklistItems: [
      "Purchase all lumber and check for straightness.",
      "Acquire 1/2 in 19-ga hardware cloth.",
      "Source the wheel/axle system and tow tongue hardware."
    ],
    diagramNeeded: "Visual grid of required materials and tools (Hammer, drill, saw, level, etc.).",
    captionText: "Required Tools & Materials",
    fileName: "03_Materials_Tools.pdf"
  },
  {
    id: "page-4",
    pageNumber: 4,
    title: "Step 1: Base Skids & Lower Framing",
    mainCopy: "The foundation of the tractor is the mobile base. Cut the two 4x6 pressure-treated skids to length and angle the ends to prevent digging into the dirt when towed. Assemble the 2x6 perimeter joists around the skids to form the 10 ft x 10 ft footprint.",
    checklistItems: [
      "Cut two 4x6 skids to 120 inches.",
      "Angle-cut the ends of the skids.",
      "Attach 2x6 front and back joists (120 in).",
      "Attach 2x6 side joists."
    ],
    diagramNeeded: "Dimensioned top view of the 10x10 base with 4x6 skids and 2x6 joists.",
    captionText: "Base Framing - 10 ft x 10 ft Footprint",
    safetyNote: "Ensure the base is perfectly square before proceeding. Measure corner to corner.",
    fileName: "04_Step1_Base.pdf"
  },
  {
    id: "page-5",
    pageNumber: 5,
    title: "Step 2: Posts & Run Structure",
    mainCopy: "Install the nine 4x4 posts. The corner posts will go up to the roofline (96 in), while the mid posts support the lower run height at exactly 48 inches. This creates the structural cage for your mobile coop.",
    checklistItems: [
      "Cut and install four 96-inch corner 4x4 posts.",
      "Cut and install five 48-inch mid 4x4 posts.",
      "Secure posts to the base framing with heavy-duty exterior screws or lag bolts."
    ],
    diagramNeeded: "Exploded frame view highlighting the nine 4x4 posts on the base.",
    captionText: "Nine 4x4 Posts Installation",
    safetyNote: "Plumb and brace the posts temporarily so they do not fall during assembly.",
    fileName: "05_Step2_Posts.pdf"
  },
  {
    id: "page-6",
    pageNumber: 6,
    title: "Step 3: Upper Coop Framing",
    mainCopy: "With the 48-inch mid posts in place, build the 4 ft x 10 ft elevated floor platform. This will serve as the floor of the upper coop. Add the 2x4 wall framing for the enclosed upper house.",
    checklistItems: [
      "Install 2x4 floor joists for the 4x10 elevated floor.",
      "Install 3/4 inch exterior plywood for the coop floor.",
      "Frame the upper walls using 2x4 lumber."
    ],
    diagramNeeded: "Dimensioned side view showing the 48-inch lower run height and 4x10 elevated coop framing.",
    captionText: "Upper Coop Platform & Wall Framing",
    fileName: "06_Step3_UpperCoop.pdf"
  },
  {
    id: "page-7",
    pageNumber: 7,
    title: "Step 4: Roof, Siding, & Hardware Cloth",
    mainCopy: "Enclose the structure. Apply corrugated roofing panels to the rafters. Sheath the upper coop walls with exterior plywood, and wrap the lower run entirely in 1/2 inch 19-gauge galvanized hardware cloth.",
    checklistItems: [
      "Install rafters and corrugated roofing.",
      "Sheath upper coop walls.",
      "Staple hardware cloth to the lower run securely."
    ],
    diagramNeeded: "Callout view showing hardware cloth wrapping and roof panel overlap.",
    captionText: "Weatherproofing & Predator Resistance",
    safetyNote: "Wear heavy leather gloves when cutting and handling hardware cloth to prevent deep cuts.",
    fileName: "07_Step4_Enclosure.pdf"
  },
  {
    id: "page-8",
    pageNumber: 8,
    title: "Step 5: Mobility System & Nest Boxes",
    mainCopy: "Install the axle-mounted pneumatic wheels to the 4x6 skids. Attach the tow tongue securely to the front base. Inside the upper coop, add the roost bars and nest boxes (if housing layers).",
    checklistItems: [
      "Mount axle and pneumatic wheels to the skids.",
      "Install tow tongue hardware to the front skid/joist.",
      "Build and install nest boxes and roosting bars inside the coop."
    ],
    diagramNeeded: "Wheel/skid/tow tongue detail view. Nest/roost layout interior view.",
    captionText: "Mobility Mechanism & Interior Layout",
    safetyNote: "Never tow the coop with humans or animals inside. Verify tire pressure and hitch connection before moving.",
    fileName: "08_Step5_Mobility_Interior.pdf"
  }
];
