export enum FeatureCategory {
  DETECTION = 'Detection',
  ANALYSIS = 'Analysis',
  TEXT = 'Text & OCR',
  PEOPLE = 'People & Faces',
  CREATIVE = 'Creative',
  TECHNICAL = 'Technical',
  INDUSTRY = 'Industry Specific',
  MEDICAL = 'Medical & Science',
  SAFETY = 'Safety & Security',
  FUN = 'Fun & Lifestyle',
  FASHION = 'Fashion & Style',
  FITNESS = 'Fitness & Health'
}

export interface VisionFeature {
  id: string;
  title: string;
  description: string;
  category: FeatureCategory;
  prompt: string;
  icon: string; // Lucide icon name representation
  outputMode: 'text' | 'json' | 'box_overlay' | 'pose_estimation';
}

export interface Keypoint {
  label: string;
  x: number; // Normalized 0-1
  y: number; // Normalized 0-1
  score?: number;
}

export interface BoundingBox {
  label: string;
  ymin: number;
  xmin: number;
  ymax: number;
  xmax: number;
  confidence?: number;
  color?: string; // For YOLO style UI
  keypoints?: Keypoint[]; // For pose estimation
}

export interface DetectionResult {
  box_2d?: number[]; // [ymin, xmin, ymax, xmax]
  label?: string;
  keypoints?: { label: string; point: number[] }[];
}

export interface AnalysisState {
  isLoading: boolean;
  result: string | null;
  boxes: BoundingBox[];
  error: string | null;
}