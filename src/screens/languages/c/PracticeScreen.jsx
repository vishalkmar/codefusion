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
import ProblemDetailScreen from './ProblemDetailScreen';

const CPracticeScreen = ({ onBack }) => {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [selectedProblem, setSelectedProblem] = useState(null);

  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (selectedProblem) {
        setSelectedProblem(null);
        return true;
      }
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack, selectedProblem]);

  const toggleCategory = (categoryId) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  // If a problem is selected, show the detail screen
  if (selectedProblem) {
    return (
      <ProblemDetailScreen
        problem={selectedProblem}
        onBack={() => setSelectedProblem(null)}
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
          <Text style={styles.title}>Practice C</Text>
          <Text style={styles.subtitle}>Code More. Create More.</Text>
        </View>

        {/* Categories List */}
        <View style={styles.categoriesContainer}>
          {CLanguageData?.practice?.chapters && CLanguageData.practice.chapters.map((chapter) => {
            // Safety check
            if (!chapter || !chapter.id || !chapter.title) {
              return null;
            }
            return (
              <View key={chapter.id} style={styles.categoryCard}>
                {/* Category Header */}
                <TouchableOpacity
                  style={styles.categoryHeader}
                  onPress={() => toggleCategory(chapter.id)}
                >
                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryTitle}>{chapter.title}</Text>
                    <Text style={styles.categoryDesc}>{chapter.description}</Text>
                    <Text style={styles.questionCount}>❓ {chapter.problems ? chapter.problems.length : 0} Problems</Text>
                  </View>
                  <Text style={[styles.arrow, { transform: [{ rotate: expandedCategory === chapter.id ? '180deg' : '0deg' }] }]}>
                    ⌄
                  </Text>
                </TouchableOpacity>

                {/* Problems List - Expandable */}
                {expandedCategory === chapter.id && (
                  <View style={styles.questionsList}>
                    {chapter.problems && chapter.problems.map((problem, index) => (
                      <TouchableOpacity
                        key={problem.id}
                        onPress={() => setSelectedProblem(problem)}
                        style={[
                          styles.questionItem,
                          index === chapter.problems.length - 1 && { borderBottomWidth: 0 },
                        ]}
                      >
                        <View style={styles.questionContent}>
                          <View style={styles.problemNumberBadge}>
                            <Text style={styles.problemNumber}>{index + 1}</Text>
                          </View>
                          <Text style={styles.questionTitle} numberOfLines={2}>{problem.title}</Text>
                        </View>
                        <Text style={styles.questionArrow}>›</Text>
                      </TouchableOpacity>
                    ))}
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
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  problemNumberBadge: {
    width: 28,
    height: 28,
    backgroundColor: '#E0E7FF',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  problemNumber: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0052CC',
  },
  questionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 6,
    flex: 1,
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
