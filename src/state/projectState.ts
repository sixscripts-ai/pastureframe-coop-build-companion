import {
  Blocker,
  BuildLogEntry,
  BuildStep,
  CutListItem,
  MaterialItem,
  ProofAsset,
} from "../types";
import { initialBlockers } from "../data/blockers";
import { initialBuildLogs } from "../data/buildLog";
import { initialBuildSteps } from "../data/steps";
import { initialCutList } from "../data/cutList";
import { initialMaterials } from "../data/materials";
import { initialProofAssets } from "../data/proofAssets";

export interface ProjectState {
  buildSteps: BuildStep[];
  materials: MaterialItem[];
  cutList: CutListItem[];
  proofAssets: ProofAsset[];
  blockers: Blocker[];
  buildLogs: BuildLogEntry[];
}

export interface ReadinessSummary {
  completedSteps: number;
  totalSteps: number;
  stepsPercent: number;
  completedAssets: number;
  totalAssets: number;
  assetsPercent: number;
  neededBlockers: number;
  isReady: boolean;
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function createDefaultProjectState(): ProjectState {
  return {
    buildSteps: clone(initialBuildSteps),
    materials: clone(initialMaterials),
    cutList: clone(initialCutList),
    proofAssets: clone(initialProofAssets),
    blockers: clone(initialBlockers),
    buildLogs: clone(initialBuildLogs),
  };
}

export function mergeProjectState(input: unknown): ProjectState {
  const defaults = createDefaultProjectState();

  if (!input || typeof input !== "object") {
    return defaults;
  }

  const raw = input as Partial<ProjectState>;

  return {
    buildSteps: Array.isArray(raw.buildSteps) ? raw.buildSteps : defaults.buildSteps,
    materials: Array.isArray(raw.materials) ? raw.materials : defaults.materials,
    cutList: Array.isArray(raw.cutList) ? raw.cutList : defaults.cutList,
    proofAssets: Array.isArray(raw.proofAssets) ? raw.proofAssets : defaults.proofAssets,
    blockers: Array.isArray(raw.blockers) ? raw.blockers : defaults.blockers,
    buildLogs: Array.isArray(raw.buildLogs) ? raw.buildLogs : defaults.buildLogs,
  };
}

function percent(done: number, total: number) {
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

export function calculateReadiness(state: ProjectState): ReadinessSummary {
  const completedSteps = state.buildSteps.filter((step) => step.completed).length;
  const totalSteps = state.buildSteps.length;
  const completedAssets = state.proofAssets.filter((asset) => asset.status === "Final Exists").length;
  const totalAssets = state.proofAssets.length;
  const neededBlockers = state.blockers.filter((blocker) => blocker.status !== "Cleared").length;

  return {
    completedSteps,
    totalSteps,
    stepsPercent: percent(completedSteps, totalSteps),
    completedAssets,
    totalAssets,
    assetsPercent: percent(completedAssets, totalAssets),
    neededBlockers,
    isReady: neededBlockers === 0 && completedAssets === totalAssets && completedSteps === totalSteps,
  };
}
