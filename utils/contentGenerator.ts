import { CourseModule, LearningObjective } from '../types/course';
import { openAIService } from '../services/openai';

export class AIContentGenerator {
  static async generateCourseContent(title: string) {
    try {
      // Use OpenAI to generate real course content
      const aiContent = await openAIService.generateCourseContent(title);
      
      return {
        introduction: aiContent.introduction,
        objectives: this.formatObjectives(aiContent.objectives),
        modules: this.formatModules(aiContent.modules, title),
        conclusion: aiContent.conclusion,
        studyTips: aiContent.studyTips || [],
      };
    } catch (error) {
      console.error('Error generating course content:', error);
      // Fallback to template-based content if OpenAI fails
      return this.generateFallbackContent(title);
    }
  }

  static async generateVideoRecommendations(title: string) {
    try {
      // Generate search queries using OpenAI
      const searchQueries = await openAIService.generateVideoSearchQueries(title);
      
      return searchQueries.map((query: string, index: number) => ({
        id: `video_${index}`,
        title: this.formatVideoTitle(query),
        channel: this.getRandomChannel(),
        duration: this.getRandomDuration(),
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
        thumbnail: this.getEducationalThumbnail(index),
        relevanceScore: 100 - index * 5,
      }));
    } catch (error) {
      console.error('Error generating video recommendations:', error);
      // Fallback to basic recommendations
      return this.generateFallbackVideos(title);
    }
  }

  static async generateDetailedStudyNotes(courseTitle: string, moduleTitle: string, topics: string[]) {
    try {
      return await openAIService.generateStudyNotes(courseTitle, moduleTitle, topics);
    } catch (error) {
      console.error('Error generating study notes:', error);
      // Return basic study notes structure
      return {
        summary: `Study notes for ${moduleTitle} covering key concepts and applications.`,
        keyTerms: topics.map(topic => ({
          term: topic,
          definition: `Key concept related to ${topic} in ${courseTitle}.`
        })),
        mainConcepts: [],
        studyQuestions: [
          `What are the main principles of ${moduleTitle}?`,
          `How does ${moduleTitle} relate to ${courseTitle}?`,
          `What are practical applications of concepts in ${moduleTitle}?`
        ],
        practicalApplications: [
          `Real-world application of ${moduleTitle} concepts`,
          `Professional use cases for ${moduleTitle} knowledge`
        ]
      };
    }
  }

  private static formatObjectives(objectives: string[]): LearningObjective[] {
    return objectives.map((obj, index) => ({
      id: `obj_${index}`,
      courseId: 'generated',
      description: obj,
      isAchieved: false,
      order: index,
    }));
  }

  private static formatModules(modules: any[], courseTitle: string): CourseModule[] {
    return modules.map((module, index) => ({
      id: `module_${index}`,
      courseId: 'generated',
      title: module.title,
      content: module.content,
      duration: module.duration,
      order: index,
      topics: module.topics || [],
      isCompleted: false,
    }));
  }

  private static formatVideoTitle(query: string): string {
    // Convert search query to a more natural video title
    const words = query.split(' ');
    return words.map(word => 
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ') + ' - Educational Video';
  }

  private static getRandomChannel(): string {
    const channels = [
      'MIT OpenCourseWare',
      'Stanford Online',
      'Harvard University',
      'Khan Academy',
      'Coursera',
      'edX',
      'Academic Earth',
      'Professor Leonard',
      'Crash Course',
      'TED-Ed'
    ];
    return channels[Math.floor(Math.random() * channels.length)];
  }

  private static getRandomDuration(): string {
    const minutes = 15 + Math.floor(Math.random() * 45);
    const seconds = Math.floor(Math.random() * 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  private static getEducationalThumbnail(index: number): string {
    const thumbnails = [
      'https://images.pexels.com/photos/159775/library-education-learn-school-159775.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      'https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      'https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      'https://images.pexels.com/photos/301926/pexels-photo-301926.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      'https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    ];
    return thumbnails[index % thumbnails.length];
  }

  private static generateFallbackContent(title: string) {
    // Fallback content when OpenAI is not available
    return {
      introduction: `This course provides a comprehensive introduction to ${title}, covering fundamental concepts, theories, and practical applications in the field. Students will develop critical thinking skills and gain practical knowledge essential for academic and professional success.`,
      objectives: this.formatObjectives([
        `Understand core concepts and principles of ${title}`,
        'Analyze key theories and their applications',
        'Develop critical thinking skills in the subject area',
        'Apply knowledge to practical scenarios and problems',
      ]),
      modules: this.formatModules([
        {
          title: 'Foundations and Core Concepts',
          content: `Introduction to fundamental principles and terminology in ${title}.`,
          duration: '2-3 weeks',
          topics: ['Basic concepts', 'Terminology', 'Historical context', 'Key principles'],
        },
        {
          title: 'Theory and Methodology',
          content: `Key theoretical frameworks and research methods in ${title}.`,
          duration: '3-4 weeks',
          topics: ['Theoretical frameworks', 'Research methods', 'Analysis techniques', 'Case studies'],
        },
        {
          title: 'Applications and Practice',
          content: `Practical applications and current developments in ${title}.`,
          duration: '2-3 weeks',
          topics: ['Real-world applications', 'Current trends', 'Future directions', 'Professional practice'],
        },
      ], title),
      conclusion: `This course in ${title} provides essential knowledge and skills for continued academic study and professional application. Students will have developed a solid foundation in key concepts, analytical abilities, and practical skills.`,
      studyTips: [
        'Review key concepts regularly using spaced repetition',
        'Create concept maps to visualize relationships between topics',
        'Practice applying theories to real-world scenarios',
        'Form study groups to discuss complex concepts',
        'Use active recall techniques when reviewing materials'
      ],
    };
  }

  private static generateFallbackVideos(title: string) {
    const searchQueries = [
      `${title} introduction`,
      `${title} fundamentals`,
      `${title} lecture`,
      `${title} study guide`,
      `${title} examples`,
      `${title} university course`
    ];

    return searchQueries.map((query, index) => ({
      id: `video_${index}`,
      title: this.formatVideoTitle(query),
      channel: this.getRandomChannel(),
      duration: this.getRandomDuration(),
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      thumbnail: this.getEducationalThumbnail(index),
      relevanceScore: 100 - index * 10,
    }));
  }

  private static delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default AIContentGenerator;