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

const CPracticeScreen = ({ onBack }) => {
  const [expandedCategory, setExpandedCategory] = useState(null);

  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  const toggleCategory = (categoryId) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Practice C</Text>
          <Text style={styles.subtitle}>Code More. Create More.</Text>
        </View>

        {/* Categories List */}
        <View style={styles.categoriesContainer}>
          {CLanguageData.practice.chapters.map((chapter) => (
            <View key={chapter.id} style={styles.categoryCard}>
              {/* Category Header */}
              <TouchableOpacity
                style={styles.categoryHeader}
                onPress={() => toggleCategory(chapter.id)}
              >
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryTitle}>{chapter.title}</Text>
                  <Text style={styles.categoryDesc}>{chapter.description}</Text>
                  <Text style={styles.questionCount}>❓ {chapter.questionCount} Questions</Text>
                </View>
                <Text style={[styles.arrow, { transform: [{ rotate: expandedCategory === chapter.id ? '180deg' : '0deg' }] }]}>
                  ⌄
                </Text>
              </TouchableOpacity>

              {/* Questions List - Expandable */}
              {expandedCategory === chapter.id && (
                <View style={styles.questionsList}>
                  {chapter.questions.map((question, index) => (
                    <TouchableOpacity
                      key={question.id}
                      style={[
                        styles.questionItem,
                        index === chapter.questions.length - 1 && { borderBottomWidth: 0 },
                      ]}
                    >
                      <View style={styles.questionContent}>
                        <Text style={styles.questionTitle}>{question.title}</Text>
                        <View style={styles.difficultyBadge}>
                          <Text style={[
                            styles.difficultyText,
                            {
                              color: question.difficulty === 'Easy'
                                ? '#10B981'
                                : question.difficulty === 'Medium'
                                ? '#F59E0B'
                                : '#EF4444',
                            },
                          ]}>
                            {question.difficulty}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.questionArrow}>›</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          ))}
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
  categoriesContainer: {
    gap: 12,
  },
  categoryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#f8f9ff',
    borderBottomWidth: 1,
    borderBottomColor: '#e8e8e8',
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  categoryDesc: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    marginBottom: 6,
  },
  questionCount: {
    fontSize: 11,
    color: '#0052CC',
    fontWeight: '600',
  },
  arrow: {
    fontSize: 20,
    color: '#0052CC',
    marginLeft: 12,
  },
  questionsList: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#fafbff',
  },
  questionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  questionContent: {
    flex: 1,
  },
  questionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  difficultyBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#f0f9ff',
    borderRadius: 4,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: '600',
  },
  questionArrow: {
    fontSize: 18,
    color: '#ccc',
    marginLeft: 12,
  },
  bottomSpacer: {
    height: 20,
  },
});

export default CPracticeScreen;
