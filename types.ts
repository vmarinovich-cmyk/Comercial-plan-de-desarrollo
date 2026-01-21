
export interface Milestone {
  level: string;
  timeInPosition: string;
  education: string;
  objectives: string;
  performance: string;
}

export interface TrainingModule {
  category: 'Granos' | 'Logística' | 'Insumos';
  levels: {
    junior: string[];
    semiSr: string[];
    sr: string[];
  };
}

export interface CareerStep {
  position: string;
  from: string;
  to: string;
}

export interface SuccessStory {
  id: number;
  name: string;
  image: string;
  steps: CareerStep[];
}

export interface TimelineEvent {
  month: string;
  title: string;
  description: string;
}
