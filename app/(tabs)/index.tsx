import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { Search, BookOpen, Play, Download } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function DiscoverScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const router = useRouter();

  const popularCourses = [
    'Introduction to Psychology',
    'Calculus I',
    'Computer Science Fundamentals',
    'World History',
    'Organic Chemistry',
    'Financial Accounting',
  ];

  const handleGenerateCourse = async () => {
    if (!searchQuery.trim()) {
      Alert.alert('Please enter a course title');
      return;
    }

    setIsGenerating(true);
    
    try {
      // Add a small delay for better UX
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsGenerating(false);
      router.push({
        pathname: '/study',
        params: { courseTitle: searchQuery },
      });
    } catch (error) {
      setIsGenerating(false);
      Alert.alert('Error', 'Failed to generate course materials. Please check your internet connection and try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Course Companion</Text>
          <Text style={styles.subtitle}>
            Generate comprehensive study materials for any university course
          </Text>
        </View>

        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Search size={20} color="#6B7280" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Enter course title (e.g., Introduction to Psychology)"
              value={searchQuery}
              onChangeText={setSearchQuery}
              multiline
            />
          </View>
          
          <TouchableOpacity
            style={[styles.generateButton, isGenerating && styles.generatingButton]}
            onPress={handleGenerateCourse}
            disabled={isGenerating}
          >
            <BookOpen size={20} color="#FFFFFF" />
            <Text style={styles.generateButtonText}>
              {isGenerating ? 'Generating...' : 'Generate Course Materials'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>What You'll Get</Text>
          
          <View style={styles.featureGrid}>
            <View style={styles.featureCard}>
              <BookOpen size={24} color="#2563EB" />
              <Text style={styles.featureTitle}>Comprehensive Syllabus</Text>
              <Text style={styles.featureDescription}>
                Detailed course overview with learning objectives and outcomes
              </Text>
            </View>

            <View style={styles.featureCard}>
              <Play size={24} color="#10B981" />
              <Text style={styles.featureTitle}>Video Resources</Text>
              <Text style={styles.featureDescription}>
                Curated educational videos from top universities
              </Text>
            </View>

            <View style={styles.featureCard}>
              <Download size={24} color="#F59E0B" />
              <Text style={styles.featureTitle}>Export Materials</Text>
              <Text style={styles.featureDescription}>
                Download as PDF or DOCX for offline study
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.popularSection}>
          <Text style={styles.sectionTitle}>Popular Courses</Text>
          <View style={styles.courseChips}>
            {popularCourses.map((course, index) => (
              <TouchableOpacity
                key={index}
                style={styles.courseChip}
                onPress={() => setSearchQuery(course)}
              >
                <Text style={styles.courseChipText}>{course}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    padding: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  searchSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchIcon: {
    marginTop: 2,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
    minHeight: 44,
    textAlignVertical: 'top',
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 16,
    gap: 8,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  generatingButton: {
    backgroundColor: '#6B7280',
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  featuresSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  featureGrid: {
    gap: 16,
  },
  featureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 12,
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  popularSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  courseChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  courseChip: {
    backgroundColor: '#EEF2FF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  courseChipText: {
    fontSize: 14,
    color: '#3730A3',
    fontWeight: '500',
  },
});