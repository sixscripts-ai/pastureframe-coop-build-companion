export interface CoopSpec {
  footprint: string;
  lowerRunHeight: string;
  upperCoop: string;
  mobility: string;
  postCount: string;
  hardwareCloth: string;
  layerCapacity: string;
  broilerCapacity: string;
  salesStatus: string;
  listingLanguage: string;
}

export interface BuildStep {
  id: number;
  title: string;
  completed: boolean;
  notes: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  category: string;
  quantity: string;
  spec: string;
  purchased: boolean;
  installed: boolean;
  notes: string;
}

export interface CutListItem {
  id: string;
  section: string;
  part: string;
  nominalMaterial: string;
  quantity: string | number;
  cutLength: string;
  cut: boolean;
  installed: boolean;
  fieldFitNote?: string;
  notes: string;
}

export type AssetStatus = 'Needed' | 'Draft Exists' | 'Final Exists' | 'Blocked';

export interface ProofAsset {
  id: string;
  name: string;
  status: AssetStatus;
  purpose: string;
  requiredLabels: string[];
  viewAngle: string;
  requiredDimensions: string[];
  acceptanceCriteria: string;
  fileName: string;
  commonMistakes: string[];
  notes: string;
  sourceType: string;
}

export type BlockerStatus = 'Needed' | 'In Progress' | 'Cleared' | 'Blocked';

export interface Blocker {
  id: string;
  description: string;
  status: BlockerStatus;
}

export interface BuildLogEntry {
  id: string;
  date: string;
  step: string;
  note: string;
  issueFound: string;
  decisionMade: string;
  followUpNeeded: boolean;
}

export interface StoryboardImage {
  id: string;
  imageNumber: number;
  title: string;
  objective: string;
  layout: string;
  textOverlay: string;
  requiredSourceAsset: string;
  canvaPrompt: string;
  aiPrompt: string;
  complianceWarning: string;
}

export interface CostItem {
  id: string;
  name: string;
  category: string;
  spec: string;
  originalQuantity: string;
  numericQuantity: number;
  unitPrice: number;
  notes: string;
}

export interface ManuscriptPage {
  id: string;
  pageNumber: number;
  title: string;
  mainCopy: string;
  checklistItems: string[];
  diagramNeeded: string;
  captionText: string;
  safetyNote?: string;
  fileName: string;
}

