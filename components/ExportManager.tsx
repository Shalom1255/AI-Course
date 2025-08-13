import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Download, FileText, File } from 'lucide-react-native';

interface ExportManagerProps {
  courseTitle: string;
  courseContent: any;
}

export function ExportManager({ courseTitle, courseContent }: ExportManagerProps) {
  const handleExport = async (format: 'pdf' | 'docx') => {
    try {
      // Simulate export process
      Alert.alert(
        'Export Started',
        `Generating ${format.toUpperCase()} for "${courseTitle}". You'll be notified when it's ready for download.`,
        [{ text: 'OK' }]
      );

      // In a real implementation, this would:
      // 1. Format the content according to the export type
      // 2. Generate the file using libraries like jsPDF or docx
      // 3. Provide download link or save to device
      
    } catch (error) {
      Alert.alert('Export Failed', 'Please try again later.');
    }
  };

  const generateDocumentContent = () => {
    // This would format the course content for export
    return {
      title: courseTitle,
      sections: [
        'Course Overview',
        'Learning Objectives',
        'Module Breakdown',
        'Study Notes',
        'Conclusion',
      ],
    };
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Export Study Materials</Text>
      <Text style={styles.description}>
        Download your generated course materials for offline study
      </Text>

      <View style={styles.exportOptions}>
        <TouchableOpacity
          style={styles.exportButton}
          onPress={() => handleExport('pdf')}
        >
          <View style={styles.exportIcon}>
            <File size={24} color="#EF4444" />
          </View>
          <View style={styles.exportInfo}>
            <Text style={styles.exportTitle}>PDF Format</Text>
            <Text style={styles.exportSubtitle}>
              Perfect for reading and printing
            </Text>
          </View>
          <Download size={20} color="#6B7280" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.exportButton}
          onPress={() => handleExport('docx')}
        >
          <View style={styles.exportIcon}>
            <FileText size={24} color="#2563EB" />
          </View>
          <View style={styles.exportInfo}>
            <Text style={styles.exportTitle}>DOCX Format</Text>
            <Text style={styles.exportSubtitle}>
              Editable document for notes
            </Text>
          </View>
          <Download size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    margin: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
    lineHeight: 20,
  },
  exportOptions: {
    gap: 12,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  exportIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  exportInfo: {
    flex: 1,
  },
  exportTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  exportSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
});