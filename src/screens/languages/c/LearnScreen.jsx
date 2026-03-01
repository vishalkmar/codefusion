import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  BackHandler,
} from 'react-native';
import { CLanguageData } from './data';
import TopicDetailScreen from './TopicDetailScreen';

const CLearnScreen = ({ onBack }) => {
  const [expandedChapter, setExpandedChapter] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);

  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (selectedTopic) {
        setSelectedTopic(null);
        return true;
      }
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack, selectedTopic]);

  const toggleChapter = (chapterId) => {
    setExpandedChapter(expandedChapter === chapterId ? null : chapterId);
  };

  // If a topic is selected, show the detail screen
  if (selectedTopic) {
    return (
      <TopicDetailScreen
        topic={selectedTopic}
        onBack={() => setSelectedTopic(null)}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Learn C</Text>
          <Text style={styles.subtitle}>Master C Programming Step by Step</Text>
        </View>

        {/* Chapters List */}
        <View style={styles.chaptersContainer}>
          {CLanguageData?.learn?.chapters && CLanguageData.learn.chapters.map((chapter) => {
            // Safety check - skip if chapter doesn't have required properties
            if (!chapter || !chapter.id || !chapter.title || !Array.isArray(chapter.topics)) {
              return null;
            }
            return (
              <View key={chapter.id} style={styles.chapterCard}>
              {/* Chapter Header */}
              <TouchableOpacity
                style={styles.chapterHeader}
                onPress={() => toggleChapter(chapter.id)}
              >
                <View style={styles.chapterInfo}>
                  <Text style={styles.chapterTitle}>{chapter.title}</Text>
                  <Text style={styles.chapterDesc}>{chapter.description}</Text>
                  <Text style={styles.programCount}>📚 {chapter.topics.length} Topics</Text>
                </View>
                <Text style={[styles.arrow, { transform: [{ rotate: expandedChapter === chapter.id ? '180deg' : '0deg' }] }]}>
                  ⌄
                </Text>
              </TouchableOpacity>

              {/* Topics List - Expandable */}
              {expandedChapter === chapter.id && (
                <View style={styles.topicsList}>
                  {chapter.topics && chapter.topics.map((topic, index) => {
                    // Safety check - skip if topic doesn't have required properties
                    if (!topic || !topic.id || !topic.title) {
                      return null;
                    }
                    return (
                      <TouchableOpacity
                        key={topic.id}
                        onPress={() => setSelectedTopic(topic)}
                        style={[
                          styles.topicItem,
                          index === chapter.topics.length - 1 && { borderBottomWidth: 0 },
                        ]}
                      >
                        <View style={styles.topicNumber}>
                          <Text style={styles.topicNumberText}>{index + 1}</Text>
                        </View>
                        <View style={styles.topicContent}>
                          <Text style={styles.topicTitle}>{topic.title}</Text>
                         
                        </View>
                        <Text style={styles.topicArrow}>›</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}
            </View>
            );
          })}
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 20,
  },
  header: {
    marginBottom: 24,
  },
  backButton: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0052CC',
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  chaptersContainer: {
    gap: 12,
  },
  chapterCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  chapterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#f8f9ff',
    borderBottomWidth: 1,
    borderBottomColor: '#e8e8e8',
  },
  chapterInfo: {
    flex: 1,
  },
  chapterTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  chapterDesc: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    marginBottom: 6,
  },
  programCount: {
    fontSize: 11,
    color: '#0052CC',
    fontWeight: '600',
  },
  arrow: {
    fontSize: 20,
    color: '#0052CC',
    marginLeft: 12,
  },
  topicsList: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#fafbff',
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  topicNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#0052CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  topicNumberText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },
  topicContent: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 3,
  },
  topicDescription: {
    fontSize: 11,
    color: '#999',
    fontWeight: '400',
  },
  topicArrow: {
    fontSize: 18,
    color: '#ccc',
    marginLeft: 8,
    marginTop: 2,
  },
  bottomSpacer: {
    height: 20,
  },
});

export default CLearnScreen;
