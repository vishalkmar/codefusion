import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, BackHandler } from 'react-native';
import { FundamentalsdbLanguageData } from './data';

const PracticeCard = ({ question, answer, explanation, index }) => {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.numberBadge}><Text style={styles.numberText}>{index + 1}</Text></View>
        <Text style={styles.difficulty}>Practice Question</Text>
      </View>
      <Text style={styles.question}>{question}</Text>
      {showAnswer && (
        <View style={styles.answerContainer}>
          <Text style={styles.answerLabel}>✓ Answer:</Text>
          <Text style={styles.answer}>{answer}</Text>
          {explanation && (
            <>
              <Text style={styles.explanationLabel}>💡 Explanation:</Text>
              <Text style={styles.explanation}>{explanation}</Text>
            </>
          )}
        </View>
      )}
      <TouchableOpacity style={[styles.button, showAnswer && styles.buttonActive]} onPress={() => setShowAnswer(!showAnswer)}>
        <Text style={styles.buttonText}>{showAnswer ? '✓ Answer Shown' : 'Show Answer'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const PracticeScreen = ({ onBack }) => {
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  const allQuestions = FundamentalsdbLanguageData.practice.chapters.flatMap(chapter => chapter.questions);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}><Text style={styles.backButtonText}>← Back</Text></TouchableOpacity>
        <View style={styles.headerContent}><Text style={styles.headerIcon}>🧪</Text><Text style={styles.headerTitle}>Practice Databases</Text></View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerTitle}>🎯 Practice Questions</Text>
          <Text style={styles.infoBannerText}>Test your understanding. Try to answer before revealing answers!</Text>
        </View>

        {allQuestions.map((q, index) => (
          <PracticeCard key={index} question={q.question} answer={q.answer} explanation={q.explanation} index={index} />
        ))}

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>📊 Your Learning Progress</Text>
          <Text style={styles.summaryText}>Total Questions: {allQuestions.length}</Text>
          <Text style={styles.summaryText}>Keep practicing to master Database Fundamentals!</Text>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  backButton: { padding: 8, marginLeft: -8 },
  backButtonText: { fontSize: 16, fontWeight: '700', color: '#0052CC' },
  headerContent: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerIcon: { fontSize: 28 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#1a1a1a' },
  scrollContent: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },
  infoBanner: { backgroundColor: '#E8F5E9', borderLeftWidth: 4, borderLeftColor: '#7ED321', borderRadius: 12, padding: 14, marginBottom: 20 },
  infoBannerTitle: { fontSize: 14, fontWeight: '700', color: '#7ED321', marginBottom: 6 },
  infoBannerText: { fontSize: 13, color: '#1a1a1a', lineHeight: 20 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#7ED321', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 3 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  numberBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#7ED321', justifyContent: 'center', alignItems: 'center' },
  numberText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  difficulty: { fontSize: 12, fontWeight: '600', color: '#666' },
  question: { fontSize: 14, fontWeight: '600', color: '#1a1a1a', lineHeight: 20, marginBottom: 12 },
  answerContainer: { backgroundColor: '#F1F8E9', borderRadius: 8, padding: 12, marginBottom: 12 },
  answerLabel: { fontSize: 12, fontWeight: '700', color: '#558B2F', marginBottom: 4 },
  answer: { fontSize: 13, color: '#1a1a1a', lineHeight: 19, marginBottom: 8 },
  explanationLabel: { fontSize: 12, fontWeight: '700', color: '#558B2F', marginTop: 8, marginBottom: 4 },
  explanation: { fontSize: 13, color: '#333', lineHeight: 19 },
  button: { backgroundColor: '#F0F0F0', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8, alignItems: 'center' },
  buttonActive: { backgroundColor: '#7ED321' },
  buttonText: { fontSize: 13, fontWeight: '700', color: '#666' },
  summaryCard: { backgroundColor: '#E8F5E9', borderRadius: 12, padding: 16, marginTop: 20 },
  summaryTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a', marginBottom: 8 },
  summaryText: { fontSize: 13, color: '#333', lineHeight: 20 },
  bottomSpacing: { height: 20 },
});

export default PracticeScreen;
