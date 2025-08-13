import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BookOpen, Clock, Star, Trash2 } from 'lucide-react-native';

interface SavedCourse {
  id: string;
  title: string;
  dateCreated: string;
  progress: number;
  isFavorite: boolean;
  modules: number;
  estimatedTime: string;
}

export default function LibraryScreen() {
  const [savedCourses, setSavedCourses] = useState<SavedCourse[]>([
    {
      id: '1',
      title: 'Introduction to Psychology',
      dateCreated: '2025-01-20',
      progress: 75,
      isFavorite: true,
      modules: 12,
      estimatedTime: '8 weeks',
    },
    {
      id: '2',
      title: 'Calculus I',
      dateCreated: '2025-01-18',
      progress: 45,
      isFavorite: false,
      modules: 16,
      estimatedTime: '12 weeks',
    },
    {
      id: '3',
      title: 'Computer Science Fundamentals',
      dateCreated: '2025-01-15',
      progress: 90,
      isFavorite: true,
      modules: 10,
      estimatedTime: '6 weeks',
    },
  ]);

  const toggleFavorite = (courseId: string) => {
    setSavedCourses(courses =>
      courses.map(course =>
        course.id === courseId
          ? { ...course, isFavorite: !course.isFavorite }
          : course
      )
    );
  };

  const deleteCourse = (courseId: string) => {
    setSavedCourses(courses => courses.filter(course => course.id !== courseId));
  };

  const getProgressColor = (progress: number) => {
    if (progress < 30) return '#EF4444';
    if (progress < 70) return '#F59E0B';
    return '#10B981';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Course Library</Text>
        <Text style={styles.subtitle}>
          {savedCourses.length} course{savedCourses.length !== 1 ? 's' : ''} saved
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {savedCourses.length === 0 ? (
          <View style={styles.emptyState}>
            <BookOpen size={48} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No courses yet</Text>
            <Text style={styles.emptyDescription}>
              Generate your first course materials to get started
            </Text>
          </View>
        ) : (
          savedCourses.map((course) => (
            <View key={course.id} style={styles.courseCard}>
              <View style={styles.courseHeader}>
                <View style={styles.courseTitleContainer}>
                  <Text style={styles.courseTitle}>{course.title}</Text>
                  <Text style={styles.courseDate}>
                    Created {new Date(course.dateCreated).toLocaleDateString()}
                  </Text>
                </View>
                
                <View style={styles.courseActions}>
                  <TouchableOpacity
                    onPress={() => toggleFavorite(course.id)}
                    style={styles.actionButton}
                  >
                    <Star
                      size={20}
                      color={course.isFavorite ? '#F59E0B' : '#9CA3AF'}
                      fill={course.isFavorite ? '#F59E0B' : 'transparent'}
                    />
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    onPress={() => deleteCourse(course.id)}
                    style={styles.actionButton}
                  >
                    <Trash2 size={20} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.courseStats}>
                <View style={styles.statItem}>
                  <BookOpen size={16} color="#6B7280" />
                  <Text style={styles.statText}>{course.modules} modules</Text>
                </View>
                
                <View style={styles.statItem}>
                  <Clock size={16} color="#6B7280" />
                  <Text style={styles.statText}>{course.estimatedTime}</Text>
                </View>
              </View>

              <View style={styles.progressSection}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressLabel}>Progress</Text>
                  <Text style={[styles.progressPercentage, { color: getProgressColor(course.progress) }]}>
                    {course.progress}%
                  </Text>
                </View>
                
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${course.progress}%`,
                        backgroundColor: getProgressColor(course.progress),
                      },
                    ]}
                  />
                </View>
              </View>

              <TouchableOpacity style={styles.continueButton}>
                <Text style={styles.continueButtonText}>Continue Studying</Text>
              </TouchableOpacity>
            </View>
          ))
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
  header: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  courseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  courseTitleContainer: {
    flex: 1,
    marginRight: 16,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
    lineHeight: 24,
  },
  courseDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  courseActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 8,
  },
  courseStats: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 14,
    color: '#6B7280',
  },
  progressSection: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  progressPercentage: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  continueButton: {
    backgroundColor: '#EEF2FF',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  continueButtonText: {
    fontSize: 14,
    color: '#3730A3',
    fontWeight: '600',
  },
});