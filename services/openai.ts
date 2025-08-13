import OpenAI from 'openai';

class OpenAIService {
  private client: OpenAI;

  constructor() {
    const apiKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
    
    if (!apiKey) {
      throw new Error('OpenAI API key not found. Please add EXPO_PUBLIC_OPENAI_API_KEY to your .env file');
    }

    this.client = new OpenAI({
      apiKey: apiKey,
      dangerouslyAllowBrowser: true, // Required for client-side usage
    });
  }

  async generateCourseContent(courseTitle: string) {
    try {
      const prompt = `Create comprehensive university course materials for "${courseTitle}". 

Please provide a detailed response in the following JSON format:
{
  "introduction": "A comprehensive 2-3 paragraph introduction explaining the course, its importance, and what students will learn",
  "objectives": [
    "4-6 specific, measurable learning objectives using Bloom's taxonomy",
    "Each objective should be actionable and assessment-ready"
  ],
  "modules": [
    {
      "title": "Module name",
      "content": "Detailed description of what this module covers",
      "duration": "Estimated time (e.g., '2-3 weeks')",
      "topics": ["Key topic 1", "Key topic 2", "Key topic 3", "Key topic 4"]
    }
  ],
  "conclusion": "A paragraph summarizing the course value and outcomes",
  "studyTips": [
    "3-5 specific study strategies for this subject",
    "Include both general and subject-specific advice"
  ]
}

Make the content academically rigorous, appropriate for university level, and tailored to the specific subject matter.`;

      const completion = await this.client.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are an expert university curriculum designer and educational content creator. Generate comprehensive, academically sound course materials that are well-structured and appropriate for university-level study."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      });

      const content = completion.choices[0]?.message?.content;
      if (!content) {
        throw new Error('No content generated from OpenAI');
      }

      // Parse the JSON response
      const parsedContent = JSON.parse(content);
      return parsedContent;

    } catch (error) {
      console.error('OpenAI API Error:', error);
      throw new Error('Failed to generate course content. Please check your API key and try again.');
    }
  }

  async generateVideoSearchQueries(courseTitle: string) {
    try {
      const prompt = `Generate 6 specific YouTube search queries for finding high-quality educational videos about "${courseTitle}". 

The queries should target:
1. Course overview/introduction videos
2. Key concepts and fundamentals
3. Advanced topics and applications
4. Study guides and exam preparation
5. Practical examples and case studies
6. Professor lectures from universities

Return as a JSON array of strings: ["query1", "query2", "query3", "query4", "query5", "query6"]

Make queries specific enough to find relevant academic content but broad enough to return good results.`;

      const completion = await this.client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert at finding educational content online. Generate search queries that will find the most relevant and high-quality educational videos."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.5,
        max_tokens: 300,
      });

      const content = completion.choices[0]?.message?.content;
      if (!content) {
        throw new Error('No search queries generated');
      }

      return JSON.parse(content);

    } catch (error) {
      console.error('OpenAI Video Query Error:', error);
      // Fallback to basic queries if API fails
      return [
        `${courseTitle} introduction`,
        `${courseTitle} fundamentals`,
        `${courseTitle} lecture`,
        `${courseTitle} study guide`,
        `${courseTitle} examples`,
        `${courseTitle} university course`
      ];
    }
  }

  async generateStudyNotes(courseTitle: string, moduleTitle: string, topics: string[]) {
    try {
      const prompt = `Create detailed study notes for the module "${moduleTitle}" in the course "${courseTitle}".

Topics to cover: ${topics.join(', ')}

Please provide comprehensive study notes in the following JSON format:
{
  "summary": "Brief overview of the module",
  "keyTerms": [
    {
      "term": "Important term",
      "definition": "Clear, concise definition"
    }
  ],
  "mainConcepts": [
    {
      "concept": "Major concept name",
      "explanation": "Detailed explanation with examples",
      "importance": "Why this concept matters"
    }
  ],
  "studyQuestions": [
    "Practice question 1",
    "Practice question 2",
    "Practice question 3"
  ],
  "practicalApplications": [
    "Real-world application 1",
    "Real-world application 2"
  ]
}

Make the content detailed, academically appropriate, and useful for exam preparation.`;

      const completion = await this.client.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are an expert tutor creating study materials for university students. Generate comprehensive, well-organized study notes that help students understand and remember key concepts."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.6,
        max_tokens: 1500,
      });

      const content = completion.choices[0]?.message?.content;
      if (!content) {
        throw new Error('No study notes generated');
      }

      return JSON.parse(content);

    } catch (error) {
      console.error('OpenAI Study Notes Error:', error);
      throw new Error('Failed to generate study notes');
    }
  }
}

export const openAIService = new OpenAIService();
export default OpenAIService;