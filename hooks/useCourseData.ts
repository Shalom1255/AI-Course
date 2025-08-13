import { useState, useEffect } from 'react';
import { Course, CourseModule, VideoRecommendation } from '../types/course';
import AIContentGenerator from '../utils/contentGenerator';

interface UseCourseDataReturn {
  course: Course | null;
  modules: CourseModule[];
  videos: VideoRecommendation[];
  isLoading: boolean;
  error: string | null;
  generateCourse: (title: string) => Promise<void>;
}

export function useCourseData(): UseCourseDataReturn {
  const [course, setCourse] = useState<Course | null>(null);
  const [modules, setModules] = useState<CourseModule[]>([]);
  const [videos, setVideos] = useState<VideoRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateCourse = async (title: string) => {
    try {
      setIsLoading(true);
      setError(null);

      // Generate course content using AI
      const content = await AIContentGenerator.generateCourseContent(title);
      const videoRecs = await AIContentGenerator.generateVideoRecommendations(title);

      // Create course object
      const newCourse: Course = {
        id: `course_${Date.now()}`,
        title,
        description: content.introduction,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        userId: 'current_user',
        progress: 0,
        isFavorite: false,
      };

      setCourse(newCourse);
      setModules(content.modules);
      setVideos(videoRecs.map((video, index) => ({
        id: video.id,
        courseId: newCourse.id,
        title: video.title,
        channel: video.channel,
        duration: video.duration,
        url: video.url,
        thumbnail: video.thumbnail,
        relevanceScore: 100 - index * 10,
      })));

    } catch (err) {
      setError('Failed to generate course content. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    course,
    modules,
    videos,
    isLoading,
    error,
    generateCourse,
  };
}