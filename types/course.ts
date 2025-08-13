export interface Course {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  progress: number;
  isFavorite: boolean;
}

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  content: string;
  duration: string;
  order: number;
  topics: string[];
  isCompleted: boolean;
}

export interface StudyNote {
  id: string;
  moduleId: string;
  title: string;
  content: string;
  createdAt: string;
  tags: string[];
}

export interface VideoRecommendation {
  id: string;
  courseId: string;
  title: string;
  channel: string;
  duration: string;
  url: string;
  thumbnail: string;
  relevanceScore: number;
}

export interface LearningObjective {
  id: string;
  courseId: string;
  description: string;
  isAchieved: boolean;
  order: number;
}

export interface ExportHistory {
  id: string;
  courseId: string;
  format: 'pdf' | 'docx';
  fileName: string;
  downloadUrl: string;
  createdAt: string;
  fileSize: number;
}

export interface UserProgress {
  userId: string;
  courseId: string;
  moduleId: string;
  completedAt: string;
  timeSpent: number;
  score?: number;
}