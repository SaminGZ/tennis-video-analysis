export enum AnalysisStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}

export interface TrainingItem {
  week: number;
  focus: string;
  drills: string[];
  strengthWork: string[];
}

export interface AnalysisResult {
  rawText: string;
  diagnosis: string;
  comparison: string;
  trainingPlan: string;
}

export interface UploadState {
  file: File | null;
  previewUrl: string | null;
}
