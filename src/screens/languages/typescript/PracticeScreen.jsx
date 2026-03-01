import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import { TypeScriptLanguageData } from './data';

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
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerTitle}>💪 Strengthen Your Skills</Text>
          <Text style={styles.infoBannerText}>
            Try to answer each question before checking the solution. Ready to challenge yourself?
          </Text>
        </View>

        {TypeScriptLanguageData.practice.chapters.map((chapter, chapterIndex) => (
          <View key={chapterIndex} style={styles.chapterSection}>
            <Text style={styles.chapterTitle}>{chapter.title}</Text>
            <Text style={styles.chapterDescription}>{chapter.description}</Text>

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
    fontWeight: '700',
    color: '#1F2937',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  infoBanner: {
    backgroundColor: '#FFF4E6',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  infoBannerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#B45309',
    marginBottom: 4,
  },
  infoBannerText: {
    fontSize: 13,
    color: '#92400E',
    lineHeight: 18,
  },
  chapterSection: {
    marginBottom: 16,
  },
  chapterTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  chapterDescription: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 12,
  },
  practiceCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  questionHeader: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  questionNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0052CC',
    minWidth: 32,
  },
  questionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  answerButton: {
    backgroundColor: '#DBEAFE',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  answerButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0052CC',
  },
  answerBox: {
    backgroundColor: '#F0F9FF',
    borderRadius: 6,
    padding: 12,
    marginTop: 12,
  },
  answerLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0369A1',
    marginBottom: 4,
  },
  answerText: {
    fontSize: 13,
    color: '#1F2937',
    lineHeight: 18,
    marginBottom: 8,
  },
  explanationLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#059669',
    marginBottom: 4,
  },
  explanationText: {
    fontSize: 13,
    color: '#1F2937',
    lineHeight: 18,
  },
  bottomSpacing: {
    height: 20,
  },
});

export default PracticeScreen;
