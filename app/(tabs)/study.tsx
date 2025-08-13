import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { BookOpen, Play, Download, FileText, Target, CircleCheck as CheckCircle, Clock } from 'lucide-react-native';

interface CourseModule {
  id: string;
  title: string;
  duration: string;
  topics: string[];
}

interface VideoRecommendation {
  id: string;
  title: string;
  channel: string;
  duration: string;
  thumbnail: string;
  url: string;
}

export default function StudyScreen() {
  const { courseTitle } = useLocalSearchParams<{ courseTitle: string }>();
  const [activeTab, setActiveTab] = useState('overview');
  const [isGenerating, setIsGenerating] = useState(true);

  useEffect(() => {
    const generateContent = async () => {
      if (!courseTitle) {
        setIsGenerating(false);
        return;
      }

      try {
        // This will trigger the actual OpenAI API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsGenerating(false);
      } catch (error) {
        setIsGenerating(false);
        // Handle error appropriately
      }
    };

    generateContent();
  }, [courseTitle]);


  // Simulated AI-generated content
  const courseData = {
    title: courseTitle || 'Course Materials',
    description: 'A comprehensive introduction to the fundamental concepts and principles.',
    objectives: [
      'Understand core theoretical frameworks and concepts',
      'Apply knowledge to real-world scenarios and case studies',
      'Develop critical thinking and analytical skills',
      'Master essential terminology and methodologies',
    ],
    modules: [
      {
        id: '1',
        title: 'Foundations and Historical Context',
        duration: '2 weeks',
        topics: ['Basic concepts', 'Historical development', 'Key figures', 'Contemporary relevance'],
      },
      {
        id: '2',
        title: 'Core Theories and Principles',
        duration: '3 weeks',
        topics: ['Theoretical frameworks', 'Research methods', 'Data analysis', 'Case studies'],
      },
      {
        id: '3',
        title: 'Advanced Applications',
        duration: '2 weeks',
        topics: ['Practical applications', 'Problem solving', 'Critical analysis', 'Future directions'],
      },
    ] as CourseModule[],
    videos: [
      {
        id: '1',
        title: 'Introduction to Core Concepts',
        channel: 'Academic Lectures',
        duration: '45:32',
        thumbnail: 'https://images.pexels.com/photos/159775/library-education-learn-school-159775.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
      {
        id: '2',
        title: 'Advanced Theory Deep Dive',
        channel: 'University Online',
        duration: '62:18',
        thumbnail: 'https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
    ] as VideoRecommendation[],
  };

  const handleVideoPress = (url: string) => {
    Linking.openURL(url);
  };

  const handleExport = (format: 'pdf' | 'docx') => {
    // Simulate export functionality
    alert(`Exporting course materials as ${format.toUpperCase()}...`);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'modules', label: 'Modules', icon: FileText },
    { id: 'videos', label: 'Videos', icon: Play },
  ];

  if (isGenerating) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <BookOpen size={48} color="#2563EB" />
          <Text style={styles.loadingTitle}>Generating Course Materials</Text>
          <Text style={styles.loadingSubtitle}>
            Creating comprehensive study materials for {courseTitle}...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.courseTitle}>{courseData.title}</Text>
        
        <View style={styles.exportButtons}>
          <TouchableOpacity
            style={styles.exportButton}
            onPress={() => handleExport('pdf')}
          >
            <Download size={16} color="#FFFFFF" />
            <Text style={styles.exportButtonText}>PDF</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.exportButton}
            onPress={() => handleExport('docx')}
          >
            <Download size={16} color="#FFFFFF" />
            <Text style={styles.exportButtonText}>DOCX</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.activeTab]}
            onPress={() => setActiveTab(tab.id)}
          >
            <tab.icon
              size={18}
              color={activeTab === tab.id ? '#2563EB' : '#6B7280'}
            />
            <Text
              style={[
                styles.tabText,
                activeTab === tab.id && styles.activeTabText,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'overview' && (
          <View>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Course Description</Text>
              <Text style={styles.sectionContent}>{courseData.description}</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Learning Objectives</Text>
              {courseData.objectives.map((objective, index) => (
                <View key={index} style={styles.objectiveItem}>
                  <Target size={16} color="#10B981" />
                  <Text style={styles.objectiveText}>{objective}</Text>
                </View>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Course Summary</Text>
              <View style={styles.summaryGrid}>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryNumber}>{courseData.modules.length}</Text>
                  <Text style={styles.summaryLabel}>Modules</Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryNumber}>7</Text>
                  <Text style={styles.summaryLabel}>Weeks</Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryNumber}>{courseData.videos.length}</Text>
                  <Text style={styles.summaryLabel}>Videos</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'modules' && (
          <View>
            {courseData.modules.map((module, index) => (
              <View key={module.id} style={styles.moduleCard}>
                <View style={styles.moduleHeader}>
                  <View style={styles.moduleNumber}>
                    <Text style={styles.moduleNumberText}>{index + 1}</Text>
                  </View>
                  <View style={styles.moduleInfo}>
                    <Text style={styles.moduleTitle}>{module.title}</Text>
                    <View style={styles.moduleMeta}>
                      <Clock size={14} color="#6B7280" />
                      <Text style={styles.moduleMetaText}>{module.duration}</Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.topicsList}>
                  {module.topics.map((topic, topicIndex) => (
                    <View key={topicIndex} style={styles.topicItem}>
                      <CheckCircle size={14} color="#10B981" />
                      <Text style={styles.topicText}>{topic}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}

        {activeTab === 'videos' && (
          <View>
            {courseData.videos.map((video) => (
              <TouchableOpacity
                key={video.id}
                style={styles.videoCard}
                onPress={() => handleVideoPress(video.url)}
              >
                <View style={styles.videoThumbnail}>
                  <Play size={24} color="#FFFFFF" />
                </View>
                
                <View style={styles.videoInfo}>
                  <Text style={styles.videoTitle}>{video.title}</Text>
                  <Text style={styles.videoChannel}>{video.channel}</Text>
                  <Text style={styles.videoDuration}>{video.duration}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  loadingTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 16,
    marginBottom: 8,
  },
  loadingSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
    lineHeight: 32,
  },
  exportButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 6,
  },
  exportButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 6,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#2563EB',
  },
  tabText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#2563EB',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  sectionContent: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  objectiveItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 12,
  },
  objectiveText: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2563EB',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  moduleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  moduleHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  moduleNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  moduleNumberText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  moduleInfo: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
    lineHeight: 22,
  },
  moduleMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  moduleMetaText: {
    fontSize: 12,
    color: '#6B7280',
  },
  topicsList: {
    gap: 8,
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topicText: {
    fontSize: 14,
    color: '#374151',
  },
  videoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  videoThumbnail: {
    width: 80,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  videoInfo: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
    lineHeight: 22,
  },
  videoChannel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  videoDuration: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});