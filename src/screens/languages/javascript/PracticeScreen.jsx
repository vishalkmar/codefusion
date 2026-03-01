import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  BackHandler,
  Animated,
} from 'react-native';
import { JavaScriptLanguageData } from './data';

const PracticeCard = ({ question, showAnswer, onToggle, index }) => {
  return (
    <View style={styles.practiceCard}>
      <View style={styles.questionHeader}>
        <Text style={styles.questionNumber}>Q{index + 1}</Text>
        <Text style={styles.questionText}>{question.question}</Text>
      </View>

      <TouchableOpacity
        style={styles.answerButton}
        onPress={() => onToggle(index)}
        activeOpacity={0.7}
      >
        <Text style={styles.answerButtonText}>
          {showAnswer ? '✓ Hide Answer' : 'Show Answer'}
        </Text>
      </TouchableOpacity>

      {showAnswer && (
        <View style={styles.answerBox}>
          <Text style={styles.answerLabel}>Answer:</Text>
          <Text style={styles.answerText}>{question.answer}</Text>
          <Text style={styles.explanationLabel}>Explanation:</Text>
          <Text style={styles.explanationText}>{question.explanation}</Text>
        </View>
      )}
    </View>
  );
};

const PracticeScreen = ({ onBack }) => {
  const [expandedQuestions, setExpandedQuestions] = useState({});

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  const handleToggle = (index) => {
    setExpandedQuestions((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>🔨</Text>
          <Text style={styles.headerTitle}>Practice Now</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerTitle}>💪 Strengthen Your Skills</Text>
          <Text style={styles.infoBannerText}>
            Try to answer each question before checking the solution. Ready to challenge yourself?
          </Text>
        </View>

        {/* Practice Chapters */}
        {JavaScriptLanguageData.practice.chapters.map((chapter, chapterIndex) => (
          <View key={chapterIndex} style={styles.chapterSection}>
            <Text style={styles.chapterTitle}>{chapter.title}</Text>
            <Text style={styles.chapterDescription}>{chapter.description}</Text>

            {/* Questions */}
            {chapter.questions.map((question, questionIndex) => (
              <PracticeCard
                key={questionIndex}
                question={question}
                showAnswer={expandedQuestions[`${chapterIndex}-${questionIndex}`]}
                onToggle={() => handleToggle(`${chapterIndex}-${questionIndex}`)}
                index={questionIndex + 1}
              />
            ))}
          </View>
        ))}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0052CC',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIcon: {
    fontSize: 28,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  infoBanner: {
    backgroundColor: '#F3E5F5',
    borderLeftWidth: 4,
    borderLeftColor: '#7ED321',
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
  },
  infoBannerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 6,
  },
  infoBannerText: {
    fontSize: 13,
    color: '#1a1a1a',
    lineHeight: 20,
  },
  chapterSection: {
    marginBottom: 28,
  },
  chapterTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  chapterDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 14,
    lineHeight: 18,
  },
  practiceCard: {
    marginBottom: 14,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    overflow: 'hidden',
  },
  questionHeader: {
    padding: 14,
    backgroundColor: '#F8F9FA',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  questionNumber: {
    fontSize: 12,
    fontWeight: '700',
    color: '#7ED321',
    marginBottom: 6,
  },
  questionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    lineHeight: 20,
  },
  answerButton: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginVertical: 8,
    marginHorizontal: 14,
    backgroundColor: '#7ED321',
    borderRadius: 8,
    alignItems: 'center',
  },
  answerButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
  },
  answerBox: {
    paddingHorizontal: 14,
    paddingBottom: 12,
    backgroundColor: '#F8F9FA',
  },
  answerLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#7ED321',
    marginBottom: 4,
  },
  answerText: {
    fontSize: 13,
    color: '#1a1a1a',
    marginBottom: 12,
    lineHeight: 20,
    fontFamily: 'Courier New',
  },
  explanationLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0052CC',
    marginBottom: 4,
  },
  explanationText: {
    fontSize: 13,
    color: '#333',
    lineHeight: 20,
    marginBottom: 12,
  },
  bottomSpacing: {
    height: 20,
  },
});

export default PracticeScreen;
