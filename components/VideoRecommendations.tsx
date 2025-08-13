import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import { Play, Clock } from 'lucide-react-native';

interface Video {
  id: string;
  title: string;
  channel: string;
  duration: string;
  thumbnail: string;
  url: string;
}

interface VideoRecommendationsProps {
  courseTitle: string;
}

export function VideoRecommendations({ courseTitle }: VideoRecommendationsProps) {
  // Simulated video recommendations based on course title
  const getVideoRecommendations = (title: string): Video[] => {
    const baseVideos = [
      {
        id: '1',
        title: `${title} - Complete Overview`,
        channel: 'Academic Excellence',
        duration: '45:32',
        thumbnail: 'https://images.pexels.com/photos/159775/library-education-learn-school-159775.jpeg',
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(title),
      },
      {
        id: '2',
        title: `Key Concepts in ${title}`,
        channel: 'University Lectures',
        duration: '32:18',
        thumbnail: 'https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg',
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(title + ' concepts'),
      },
      {
        id: '3',
        title: `${title} Study Guide`,
        channel: 'Study Smart',
        duration: '28:45',
        thumbnail: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg',
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(title + ' study guide'),
      },
    ];

    return baseVideos;
  };

  const videos = getVideoRecommendations(courseTitle);

  const handleVideoPress = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recommended Videos</Text>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {videos.map((video) => (
          <TouchableOpacity
            key={video.id}
            style={styles.videoCard}
            onPress={() => handleVideoPress(video.url)}
          >
            <View style={styles.thumbnail}>
              <Play size={24} color="#FFFFFF" />
            </View>
            
            <View style={styles.videoInfo}>
              <Text style={styles.videoTitle} numberOfLines={2}>
                {video.title}
              </Text>
              <Text style={styles.videoChannel}>{video.channel}</Text>
              
              <View style={styles.videoDuration}>
                <Clock size={12} color="#6B7280" />
                <Text style={styles.durationText}>{video.duration}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
    paddingHorizontal: 24,
  },
  videoCard: {
    width: 280,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginLeft: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  thumbnail: {
    height: 140,
    backgroundColor: '#2563EB',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoInfo: {
    padding: 16,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    lineHeight: 22,
  },
  videoChannel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  videoDuration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    fontSize: 12,
    color: '#6B7280',
  },
});