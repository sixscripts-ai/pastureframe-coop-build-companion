import { BuildLogEntry } from '../types';

export const initialBuildLogs: BuildLogEntry[] = [
  {
    id: "log1",
    date: new Date().toISOString().split('T')[0],
    step: "Initial Review",
    note: "Reviewed the CAD plans. Need to verify the axle clearance.",
    issueFound: "None",
    decisionMade: "Proceed with material sourcing",
    followUpNeeded: true
  }
];
